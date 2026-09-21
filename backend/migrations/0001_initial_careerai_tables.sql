-- ==============================================================================
-- CareerAI — PostgreSQL Migration: 0001_initial_careerai_tables.sql
-- Compatible with Supabase PostgreSQL & SQLAlchemy 2.x ORM Models
-- ==============================================================================
-- Core Entities:
-- 1. users
-- 2. profiles
-- 3. skills
-- 4. resumes
-- 5. predictions
-- 6. projects
-- 7. applications
-- 8. interviews
-- 9. learning_progress
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 0. Reusable Trigger Function for updated_at Timestamps
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------------------------
-- 1. users Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_users_id ON users (id);
CREATE UNIQUE INDEX IF NOT EXISTS ix_users_email ON users (email);

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 2. profiles Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    degree VARCHAR(100),
    branch VARCHAR(255),
    academic_year VARCHAR(50),
    cgpa DOUBLE PRECISION,
    career_target VARCHAR(100),
    profile_photo_url VARCHAR(500),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_profiles_id ON profiles (id);
CREATE UNIQUE INDEX IF NOT EXISTS ix_profiles_user_id ON profiles (user_id);

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON profiles;
CREATE TRIGGER trg_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 3. skills Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS skills (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    proficiency_level VARCHAR(50),
    CONSTRAINT fk_skills_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_skills_id ON skills (id);
CREATE INDEX IF NOT EXISTS ix_skills_user_id ON skills (user_id);
CREATE INDEX IF NOT EXISTS ix_skills_skill_name ON skills (skill_name);

-- ------------------------------------------------------------------------------
-- 4. resumes Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resumes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    ats_score DOUBLE PRECISION,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_resumes_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_resumes_id ON resumes (id);
CREATE INDEX IF NOT EXISTS ix_resumes_user_id ON resumes (user_id);

-- ------------------------------------------------------------------------------
-- 5. predictions Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS predictions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    prediction_value DOUBLE PRECISION NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_predictions_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_predictions_id ON predictions (id);
CREATE INDEX IF NOT EXISTS ix_predictions_user_id ON predictions (user_id);

-- ------------------------------------------------------------------------------
-- 6. projects Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    technology VARCHAR(255),
    status VARCHAR(50) NOT NULL DEFAULT 'In Progress',
    CONSTRAINT fk_projects_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_projects_id ON projects (id);
CREATE INDEX IF NOT EXISTS ix_projects_user_id ON projects (user_id);

-- ------------------------------------------------------------------------------
-- 7. applications Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Applied',
    applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_applications_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_applications_id ON applications (id);
CREATE INDEX IF NOT EXISTS ix_applications_user_id ON applications (user_id);
CREATE INDEX IF NOT EXISTS ix_applications_company ON applications (company);

-- ------------------------------------------------------------------------------
-- 8. interviews Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS interviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    interview_type VARCHAR(100),
    score DOUBLE PRECISION,
    interview_date TIMESTAMPTZ,
    CONSTRAINT fk_interviews_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_interviews_id ON interviews (id);
CREATE INDEX IF NOT EXISTS ix_interviews_user_id ON interviews (user_id);

-- ------------------------------------------------------------------------------
-- 9. learning_progress Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS learning_progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    topic VARCHAR(255) NOT NULL,
    progress_percentage DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_learning_progress_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_learning_progress_id ON learning_progress (id);
CREATE INDEX IF NOT EXISTS ix_learning_progress_user_id ON learning_progress (user_id);

DROP TRIGGER IF EXISTS trg_learning_progress_updated_at ON learning_progress;
CREATE TRIGGER trg_learning_progress_updated_at
    BEFORE UPDATE ON learning_progress
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 10. Safe Row Level Security (RLS) Configuration
-- ------------------------------------------------------------------------------
-- Enabling RLS secures all tables in Supabase PostgREST APIs by default.
-- The FastAPI backend connects via PostgreSQL connection pooler as the database
-- superuser/service role, which safely bypasses RLS for application queries.
-- No permissive public anon policies ('true') are created to prevent data exposure.

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;

-- Explicitly allow service role and backend pooler connections full administrative access
DO $$
BEGIN
    -- users policy for service role / postgres superuser
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'service_role_all_users'
    ) THEN
        CREATE POLICY service_role_all_users ON users
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- profiles policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'service_role_all_profiles'
    ) THEN
        CREATE POLICY service_role_all_profiles ON profiles
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- skills policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'skills' AND policyname = 'service_role_all_skills'
    ) THEN
        CREATE POLICY service_role_all_skills ON skills
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- resumes policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'resumes' AND policyname = 'service_role_all_resumes'
    ) THEN
        CREATE POLICY service_role_all_resumes ON resumes
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- predictions policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'predictions' AND policyname = 'service_role_all_predictions'
    ) THEN
        CREATE POLICY service_role_all_predictions ON predictions
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- projects policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'projects' AND policyname = 'service_role_all_projects'
    ) THEN
        CREATE POLICY service_role_all_projects ON projects
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- applications policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'applications' AND policyname = 'service_role_all_applications'
    ) THEN
        CREATE POLICY service_role_all_applications ON applications
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- interviews policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'interviews' AND policyname = 'service_role_all_interviews'
    ) THEN
        CREATE POLICY service_role_all_interviews ON interviews
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;

    -- learning_progress policy for service role
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'learning_progress' AND policyname = 'service_role_all_learning_progress'
    ) THEN
        CREATE POLICY service_role_all_learning_progress ON learning_progress
            FOR ALL
            TO service_role, postgres
            USING (true)
            WITH CHECK (true);
    END IF;
END $$;

COMMIT;
