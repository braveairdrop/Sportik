CREATE TABLE IF NOT EXISTS online_trainings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  sport_type text NOT NULL,
  level text NOT NULL DEFAULT 'any',        -- any | beginner | intermediate | advanced
  format text NOT NULL DEFAULT 'individual', -- individual | group
  duration int,                              -- минуты
  max_participants int,
  price numeric(10,2),
  price_negotiable boolean DEFAULT false,
  currency text DEFAULT 'USD',
  schedule text,                             -- свободный текст: "пн/ср/пт 19:00"
  platform text,                             -- Zoom, Google Meet, Telegram и т.д.
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE online_trainings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone_select_active" ON online_trainings
  FOR SELECT USING (is_active = true);

CREATE POLICY "owner_all" ON online_trainings
  FOR ALL USING (auth.uid() = user_id);
