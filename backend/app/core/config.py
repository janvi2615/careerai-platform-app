import re
from typing import List, Union, Optional
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Application Configuration
    PROJECT_NAME: str = "CareerAI Backend"
    API_V1_STR: str = "/api"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    # CORS Configuration
    BACKEND_CORS_ORIGINS: Union[List[str], str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8080",
    ]

    @field_validator("BACKEND_CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",") if i.strip()]
        elif isinstance(v, (list, str)):
            return v
        raise ValueError(v)

    # Supabase / PostgreSQL Database Configuration
    # Supports full session pooler URI, direct connection URI, or discrete params
    DATABASE_URL: Optional[str] = None

    POSTGRES_SERVER: Optional[str] = None
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: Optional[str] = None
    POSTGRES_PASSWORD: Optional[str] = None
    POSTGRES_DB: Optional[str] = None

    @property
    def has_placeholder_database_url(self) -> bool:
        """Checks whether DATABASE_URL contains template placeholders rather than real host credentials."""
        if not self.DATABASE_URL or not self.DATABASE_URL.strip():
            return False
        val = self.DATABASE_URL.strip()
        placeholders = [
            "YOUR_PASSWORD",
            "[YOUR-PASSWORD]",
            "YOUR_SUPABASE_POOLER_HOST",
            "PROJECT_REF",
            "@HOST:",
            "@host:",
            "@HOST/",
            "@host/",
        ]
        return any(p in val for p in placeholders)

    @property
    def is_database_configured(self) -> bool:
        """Determines if real database connection credentials are provided in the environment."""
        if self.DATABASE_URL and self.DATABASE_URL.strip():
            return not self.has_placeholder_database_url
        if self.POSTGRES_SERVER and self.POSTGRES_USER and self.POSTGRES_PASSWORD and self.POSTGRES_DB:
            return True
        return False

    @property
    def sqlalchemy_database_uri(self) -> str:
        """Constructs and normalizes the SQLAlchemy database connection URI.
        
        Seamlessly handles Supabase Session Pooler URIs:
        - postgresql+psycopg://... (psycopg v3)
        - postgresql+psycopg2://... (psycopg2)
        - postgresql://... / postgres://... (normalizes to SQLAlchemy format)
        """
        if self.DATABASE_URL and self.DATABASE_URL.strip():
            url = self.DATABASE_URL.strip().strip("'\"")
            # Normalize legacy 'postgres://' scheme
            if url.startswith("postgres://"):
                url = url.replace("postgres://", "postgresql+psycopg://", 1)
            elif url.startswith("postgresql://") and not (
                url.startswith("postgresql+psycopg://") or url.startswith("postgresql+psycopg2://")
            ):
                # Standardize to postgresql+psycopg:// (psycopg 3 driver)
                url = url.replace("postgresql://", "postgresql+psycopg://", 1)
            return url

        server = self.POSTGRES_SERVER or "localhost"
        user = self.POSTGRES_USER or "postgres"
        password = self.POSTGRES_PASSWORD or ""
        db = self.POSTGRES_DB or "postgres"
        return f"postgresql+psycopg://{user}:{password}@{server}:{self.POSTGRES_PORT}/{db}"

    @property
    def masked_database_uri(self) -> str:
        """Returns a safe, credential-masked URI for logs and diagnostics."""
        uri = self.sqlalchemy_database_uri
        if not uri:
            return ""
        # Mask password in URI scheme: //username:password@host
        return re.sub(r"://([^:]+):([^@]+)@", r"://\1:*****@", uri)

    @property
    def is_supabase(self) -> bool:
        """Checks whether the configured database URI targets Supabase."""
        uri = (self.DATABASE_URL or self.POSTGRES_SERVER or "").lower()
        return "supabase.com" in uri or "supabase.co" in uri or "pooler.supabase" in uri

    model_config = SettingsConfigDict(
        env_file=(".env", "backend/.env"),
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()
