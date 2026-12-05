CREATE INDEX user_reading_positions_lesson_id_idx ON public.user_reading_positions(lesson_id);
ALTER TABLE public.user_reading_positions ADD CONSTRAINT user_reading_positions_ratio_check CHECK(scroll_ratio >= 0 AND scroll_ratio <= 1) NOT VALID;
ALTER TABLE public.user_reading_positions VALIDATE CONSTRAINT user_reading_positions_ratio_check;