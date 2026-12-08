"""In-memory rate limiting for authentication and verification endpoints.

Protects against credential stuffing, brute force, and email flooding attacks.
"""
import time
from collections import defaultdict, deque
from typing import Tuple, Dict
from fastapi import HTTPException, status

# Maps (key, action) -> deque of timestamp floats
_rate_limit_store: Dict[Tuple[str, str], deque] = defaultdict(deque)


def check_rate_limit(
    key: str,
    action: str,
    max_requests: int,
    window_seconds: int,
) -> Tuple[bool, int]:
    """Checks whether an action is allowed for the given key within window_seconds.

    Returns:
        (is_allowed: bool, retry_after_seconds: int)
    """
    now = time.time()
    store_key = (key.lower().strip(), action.lower().strip())
    dq = _rate_limit_store[store_key]

    # Evict timestamps outside sliding window
    cutoff = now - window_seconds
    while dq and dq[0] < cutoff:
        dq.popleft()

    if len(dq) >= max_requests:
        oldest = dq[0]
        retry_after = max(1, int(oldest + window_seconds - now))
        return False, retry_after

    dq.append(now)
    return True, 0


def enforce_rate_limit(
    key: str,
    action: str,
    max_requests: int,
    window_seconds: int,
) -> None:
    """Raises HTTP 429 Too Many Requests if the rate limit is exceeded."""
    allowed, retry_after = check_rate_limit(key, action, max_requests, window_seconds)
    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Too many attempts for {action}. Please try again in {retry_after} seconds.",
            headers={"Retry-After": str(retry_after)},
        )


def reset_rate_limits() -> None:
    """Clears all rate limit history (used primarily during automated test execution)."""
    _rate_limit_store.clear()
