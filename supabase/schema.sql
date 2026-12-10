-- Kaushal Setu — External PostgreSQL Schema & Row-Level Security (Supabase)
-- Paste and run this script once inside your Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.student_workspaces (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  student_id_label text NOT NULL CHECK (char_length(student_id_label) BETWEEN 2 AND 120),
  profile jsonb NOT NULL DEFAULT '{}'::jsonb,
  user_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  assessment_attempts jsonb NOT NULL DEFAULT '[]'::jsonb,
  business_scenarios jsonb NOT NULL DEFAULT '[]'::jsonb,
  roadmap_state jsonb NOT NULL DEFAULT '{}'::jsonb,
  custom_items jsonb NOT NULL DEFAULT '{}'::jsonb,
  arena_state jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.leaderboard_entries (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 1 AND 80),
  school_name text NOT NULL CHECK (char_length(school_name) BETWEEN 1 AND 140),
  academic_grade text NOT NULL CHECK (char_length(academic_grade) BETWEEN 1 AND 60),
  total_xp integer NOT NULL DEFAULT 0 CHECK (total_xp >= 0 AND total_xp <= 500000),
  level integer NOT NULL DEFAULT 1 CHECK (level >= 1 AND level <= 200),
  rank_title text NOT NULL DEFAULT 'Explorer' CHECK (char_length(rank_title) BETWEEN 1 AND 40),
  streak_days integer NOT NULL DEFAULT 1 CHECK (streak_days >= 0 AND streak_days <= 3650),
  verified_skills_count integer NOT NULL DEFAULT 0 CHECK (verified_skills_count >= 0 AND verified_skills_count <= 100),
  trophies_count integer NOT NULL DEFAULT 0 CHECK (trophies_count >= 0 AND trophies_count <= 50),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leaderboard_entries_total_xp
  ON public.leaderboard_entries (total_xp DESC, streak_days DESC);

-- Automatic updated_at trigger
CREATE OR REPLACE FUNCTION public.ks_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_student_workspaces_updated_at ON public.student_workspaces;
CREATE TRIGGER trg_student_workspaces_updated_at
  BEFORE UPDATE ON public.student_workspaces
  FOR EACH ROW
  EXECUTE FUNCTION public.ks_touch_updated_at();

DROP TRIGGER IF EXISTS trg_leaderboard_entries_updated_at ON public.leaderboard_entries;
CREATE TRIGGER trg_leaderboard_entries_updated_at
  BEFORE UPDATE ON public.leaderboard_entries
  FOR EACH ROW
  EXECUTE FUNCTION public.ks_touch_updated_at();

-- Enable Row-Level Security
ALTER TABLE public.student_workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard_entries ENABLE ROW LEVEL SECURITY;

-- Private workspace policies (Owner only)
DROP POLICY IF EXISTS "Workspace owner read" ON public.student_workspaces;
CREATE POLICY "Workspace owner read"
  ON public.student_workspaces
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Workspace owner insert" ON public.student_workspaces;
CREATE POLICY "Workspace owner insert"
  ON public.student_workspaces
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Workspace owner update" ON public.student_workspaces;
CREATE POLICY "Workspace owner update"
  ON public.student_workspaces
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Workspace owner delete" ON public.student_workspaces;
CREATE POLICY "Workspace owner delete"
  ON public.student_workspaces
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Public non-PII leaderboard policies (Public read, Owner write)
DROP POLICY IF EXISTS "Leaderboard public read" ON public.leaderboard_entries;
CREATE POLICY "Leaderboard public read"
  ON public.leaderboard_entries
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Leaderboard owner insert" ON public.leaderboard_entries;
CREATE POLICY "Leaderboard owner insert"
  ON public.leaderboard_entries
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Leaderboard owner update" ON public.leaderboard_entries;
CREATE POLICY "Leaderboard owner update"
  ON public.leaderboard_entries
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Leaderboard owner delete" ON public.leaderboard_entries;
CREATE POLICY "Leaderboard owner delete"
  ON public.leaderboard_entries
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
