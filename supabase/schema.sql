-- Create the user_progress table
CREATE TABLE public.user_progress (
  username text PRIMARY KEY,
  name text,
  avatar text,
  move_date date,
  start_date date,
  total_xp integer DEFAULT 0,
  streak integer DEFAULT 0,
  last_active timestamp with time zone,
  daily_goal integer DEFAULT 10,
  daily_progress integer DEFAULT 0,
  badges jsonb DEFAULT '[]'::jsonb,
  progress jsonb DEFAULT '{"a1": {"completed": [], "quizScores": {}}, "a2": {"completed": [], "quizScores": {}}, "b1": {"completed": [], "quizScores": {}}, "b2": {"completed": [], "quizScores": {}}}'::jsonb,
  writing jsonb DEFAULT '{}'::jsonb,
  unlocked_levels jsonb DEFAULT '["a1"]'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Note: We are keeping RLS disabled or adding a permissive policy 
-- for development since we use a local custom auth state for now.
-- DO NOT DO THIS IN PRODUCTION IF YOU'RE USING SUPABASE PUBLICLY.
-- Better to just enable RLS but add an Anon-allow policy temporarily:

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous read/write access for user_progress" ON public.user_progress
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);
