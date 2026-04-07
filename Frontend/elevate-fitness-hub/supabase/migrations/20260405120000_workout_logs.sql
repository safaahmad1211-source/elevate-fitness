-- Workout completion logs (per member)
CREATE TABLE public.workout_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  workout_plan_id UUID REFERENCES public.workout_plans(id) ON DELETE SET NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_workout_logs_member_completed ON public.workout_logs (member_id, completed_at DESC);

ALTER TABLE public.workout_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members view own workout logs" ON public.workout_logs FOR SELECT USING (auth.uid() = member_id);
CREATE POLICY "Members insert own workout logs" ON public.workout_logs FOR INSERT WITH CHECK (auth.uid() = member_id);
