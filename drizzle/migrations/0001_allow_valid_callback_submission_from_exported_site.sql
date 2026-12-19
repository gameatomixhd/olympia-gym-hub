GRANT INSERT (id, name, phone, email) ON public.callback_requests TO anon, authenticated;
CREATE POLICY "Visitors submit callback requests" ON public.callback_requests FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(phone) <= 30
  AND phone ~ '^[+0-9[:space:]().-]+$'
  AND char_length(regexp_replace(phone, '[^0-9]', '', 'g')) BETWEEN 8 AND 15
  AND char_length(email) <= 255
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
);