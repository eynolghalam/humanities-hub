CREATE TABLE public.user_reading_positions (
  user_id uuid PRIMARY KEY,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  scroll_ratio real NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_reading_positions TO authenticated;
GRANT ALL ON public.user_reading_positions TO service_role;
ALTER TABLE public.user_reading_positions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own reading position select" ON public.user_reading_positions FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Own reading position insert" ON public.user_reading_positions FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own reading position update" ON public.user_reading_positions FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own reading position delete" ON public.user_reading_positions FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

ALTER TABLE public.questions ADD COLUMN attachments jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.question_replies ADD COLUMN attachments jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE OR REPLACE FUNCTION public.can_access_question(_question_id text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.questions q
    WHERE q.id::text = _question_id
      AND (q.user_id = auth.uid()
        OR public.has_role(auth.uid(),'teacher') OR public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'owner'))
  )
$$;
REVOKE EXECUTE ON FUNCTION public.can_access_question(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_access_question(text) TO authenticated, service_role;

CREATE POLICY "QA attachments read" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'qa-attachments' AND public.can_access_question((storage.foldername(name))[1]));
CREATE POLICY "QA attachments upload" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'qa-attachments' AND owner = auth.uid() AND public.can_access_question((storage.foldername(name))[1]));
CREATE POLICY "QA attachments delete own" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'qa-attachments' AND owner = auth.uid());