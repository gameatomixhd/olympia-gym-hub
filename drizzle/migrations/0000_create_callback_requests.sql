CREATE TABLE public.callback_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX callback_requests_created_at_idx ON public.callback_requests (created_at DESC);

GRANT ALL ON public.callback_requests TO service_role;

ALTER TABLE public.callback_requests ENABLE ROW LEVEL SECURITY;