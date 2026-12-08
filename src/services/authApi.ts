/**
 * Client authentication and administration service for CareerAI.
 * Interacts with backend FastAPI /api/auth and /api/admin endpoints.
 */
import { AuthUser, AdminUserItem, PlatformStats, AuditLogRecord } from '../types';

const TOKEN_KEY = 'careerai_jwt_token_v1';
const USER_KEY = 'careerai_auth_user_v1';
const ACCOUNTS_KEY = 'careerai_registered_accounts_v1';

export interface StoredStudentAccount {
  id: number;
  name: string;
  email: string;
  password: string;
  targetRole: string;
  degree?: string;
  branch?: string;
  academicYear?: string;
  cgpa?: number;
  role: 'student' | 'admin';
  createdAt: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  confirm_password?: string;
  full_name?: string;
  degree?: string;
  branch?: string;
  academic_year?: string;
  cgpa?: number;
  target_role?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  is_verified: boolean;
  role: 'student' | 'admin';
  requires_verification: boolean;
  user: {
    id: number;
    email: string;
    is_verified?: boolean;
    role?: 'student' | 'admin';
    is_active?: boolean;
    verified_at?: string | null;
    created_at?: string;
  };
  profile?: {
    full_name?: string;
    degree?: string;
    branch?: string;
    academic_year?: string;
    cgpa?: number;
    targetRole?: string;
    target_role?: string;
  };
}

export const getStoredToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setStoredToken = (token: string): void => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // storage not available
  }
};

export const clearStoredAuth = (): void => {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // storage not available
  }
};

export const getStoredUser = (): AuthUser | null => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user: AuthUser): void => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // storage not available
  }
};

export const getRegisteredAccounts = (): StoredStudentAccount[] => {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveRegisteredAccounts = (accounts: StoredStudentAccount[]): void => {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    throw new Error('Unable to save account to browser storage. Please ensure localStorage is enabled.');
  }
};

export const findRegisteredAccountByEmail = (email: string): StoredStudentAccount | undefined => {
  const normalized = email.trim().toLowerCase();
  return getRegisteredAccounts().find((acc) => acc.email.trim().toLowerCase() === normalized);
};

function buildAuthResponse(account: StoredStudentAccount, token: string): AuthResponse {
  return {
    access_token: token,
    token_type: 'bearer',
    is_verified: true,
    role: account.role || 'student',
    requires_verification: false,
    user: {
      id: account.id,
      email: account.email,
      is_verified: true,
      role: account.role || 'student',
      is_active: true,
      verified_at: account.createdAt,
      created_at: account.createdAt,
    },
    profile: {
      full_name: account.name,
      degree: account.degree || 'B.Tech',
      branch: account.branch || 'Computer Science Engineering (CSE) – Core',
      academic_year: account.academicYear || '2024–2028',
      cgpa: account.cgpa ?? 8.2,
      targetRole: account.targetRole || 'AI/ML Engineer',
      target_role: account.targetRole || 'AI/ML Engineer',
    },
  };
}

/**
 * Register a new student account in browser localStorage and sign in immediately
 */
export async function signupUser(payload: SignupPayload): Promise<AuthResponse> {
  const email = payload.email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  if (!payload.password || payload.password.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  if (payload.confirm_password !== undefined && payload.password !== payload.confirm_password) {
    throw new Error('Passwords do not match. Please re-enter.');
  }

  const existing = findRegisteredAccountByEmail(email);
  if (existing) {
    throw new Error(`An account with email '${email}' already exists. Please sign in instead.`);
  }

  const accounts = getRegisteredAccounts();
  const nextId = accounts.reduce((max, acc) => Math.max(max, acc.id), 100) + 1;
  const now = new Date().toISOString();
  const fallbackName = email
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const newAccount: StoredStudentAccount = {
    id: nextId,
    name: payload.full_name?.trim() || fallbackName,
    email,
    password: payload.password,
    targetRole: payload.target_role || 'AI/ML Engineer',
    degree: payload.degree || 'B.Tech',
    branch: payload.branch || 'Computer Science Engineering (CSE) – Core',
    academicYear: payload.academic_year || '2024–2028',
    cgpa: payload.cgpa ?? 8.2,
    role: 'student',
    createdAt: now,
  };

  saveRegisteredAccounts([...accounts, newAccount]);

  const token = `local_session_${newAccount.id}_${Date.now()}`;
  const authUser: AuthUser = {
    id: newAccount.id,
    email: newAccount.email,
    name: newAccount.name,
    role: newAccount.role,
    isVerified: true,
    isActive: true,
    createdAt: newAccount.createdAt,
  };

  setStoredToken(token);
  setStoredUser(authUser);

  return buildAuthResponse(newAccount, token);
}

/**
 * Login existing student with email and password from browser localStorage
 */
export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const email = payload.email.trim().toLowerCase();
  if (!email || !payload.password) {
    throw new Error('Please enter both email and password.');
  }

  const account = findRegisteredAccountByEmail(email);
  if (!account) {
    throw new Error('No account found with this email. Please create an account first.');
  }

  if (account.password !== payload.password) {
    throw new Error('Incorrect password. Please check your password and try again.');
  }

  const token = `local_session_${account.id}_${Date.now()}`;
  const authUser: AuthUser = {
    id: account.id,
    email: account.email,
    name: account.name,
    role: account.role || 'student',
    isVerified: true,
    isActive: true,
    createdAt: account.createdAt,
  };

  setStoredToken(token);
  setStoredUser(authUser);

  return buildAuthResponse(account, token);
}

/**
 * Restore active student session from browser localStorage
 */
export async function fetchCurrentUser(): Promise<AuthResponse | null> {
  const token = getStoredToken();
  const user = getStoredUser();
  if (!token || !user) return null;

  const account = findRegisteredAccountByEmail(user.email);
  if (account) {
    return buildAuthResponse(account, token);
  }

  return {
    access_token: token,
    token_type: 'bearer',
    is_verified: true,
    role: user.role || 'student',
    requires_verification: false,
    user: {
      id: user.id,
      email: user.email,
      is_verified: true,
      role: user.role || 'student',
      is_active: true,
      created_at: user.createdAt,
    },
    profile: {
      full_name: user.name,
    },
  };
}

/**
 * Initiate local password recovery for a registered account
 */
export async function forgotPassword(email: string): Promise<{ status: string; message: string; reset_token?: string }> {
  const normalized = email.trim().toLowerCase();
  const account = findRegisteredAccountByEmail(normalized);
  if (!account) {
    throw new Error('No registered account found for this email address.');
  }
  return {
    status: 'ok',
    message: 'Account verified. Please set your new password below.',
    reset_token: normalized,
  };
}

/**
 * Update password for a registered localStorage account
 */
export async function resetPassword(payload: {
  token: string;
  password: string;
  confirm_password?: string;
}): Promise<{ status: string; message: string }> {
  if (!payload.password || payload.password.length < 8) {
    throw new Error('New password must be at least 8 characters long.');
  }
  if (payload.confirm_password !== undefined && payload.password !== payload.confirm_password) {
    throw new Error('Passwords do not match.');
  }

  const targetEmail = payload.token.trim().toLowerCase();
  const accounts = getRegisteredAccounts();
  const idx = accounts.findIndex((acc) => acc.email.trim().toLowerCase() === targetEmail);
  if (idx === -1) {
    throw new Error('Account not found. Please request password reset again.');
  }

  accounts[idx] = {
    ...accounts[idx],
    password: payload.password,
  };
  saveRegisteredAccounts(accounts);

  return {
    status: 'ok',
    message: 'Password updated successfully. You can now sign in.',
  };
}

/**
 * Terminate active student session
 */
export async function logoutUser(): Promise<void> {
  clearStoredAuth();
}

// --- Administrator API Methods ---

function getAuthHeaders(): HeadersInit {
  const token = getStoredToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function fetchPlatformStats(): Promise<PlatformStats> {
  const response = await fetch('/api/admin/stats', {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.detail || 'Failed to fetch platform stats');
  }
  return response.json();
}

export async function fetchAdminUsers(params: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  is_verified?: boolean;
  is_active?: boolean;
}): Promise<{ users: AdminUserItem[]; total: number; page: number; limit: number; total_pages: number }> {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.search) query.set('search', params.search);
  if (params.role) query.set('role', params.role);
  if (params.is_verified !== undefined) query.set('is_verified', String(params.is_verified));
  if (params.is_active !== undefined) query.set('is_active', String(params.is_active));

  const response = await fetch(`/api/admin/users?${query.toString()}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.detail || 'Failed to fetch users');
  }
  return response.json();
}

export async function suspendUser(userId: number, reason: string): Promise<{ status: string; message: string }> {
  const response = await fetch(`/api/admin/users/${userId}/suspend`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ reason }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || 'Failed to suspend user');
  return data;
}

export async function reactivateUser(userId: number): Promise<{ status: string; message: string }> {
  const response = await fetch(`/api/admin/users/${userId}/reactivate`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || 'Failed to reactivate user');
  return data;
}

export async function verifyUserManual(userId: number): Promise<{ status: string; message: string }> {
  const response = await fetch(`/api/admin/users/${userId}/verify`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || 'Failed to verify user');
  return data;
}

export async function updateUserRole(userId: number, role: 'student' | 'admin'): Promise<{ status: string; message: string }> {
  const response = await fetch(`/api/admin/users/${userId}/role`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ role }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.detail || 'Failed to update user role');
  return data;
}

export async function fetchAuditLogs(params?: {
  page?: number;
  limit?: number;
  action?: string;
}): Promise<{ logs: AuditLogRecord[]; total: number; page: number; limit: number }> {
  const query = new URLSearchParams();
  if (params?.page) query.set('page', String(params.page));
  if (params?.limit) query.set('limit', String(params.limit));
  if (params?.action) query.set('action', params.action);

  const response = await fetch(`/api/admin/audit-logs?${query.toString()}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.detail || 'Failed to fetch audit logs');
  }
  return response.json();
}
