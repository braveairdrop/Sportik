-- Маркетплейс: объявления о продаже от любых пользователей
CREATE TABLE IF NOT EXISTS marketplace_listings (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title            text NOT NULL,
  description      text,
  category         text NOT NULL,
  condition        text NOT NULL DEFAULT 'used',
  -- new | like_new | good | fair
  price            numeric(10,2),
  price_negotiable boolean DEFAULT false,
  currency         text DEFAULT 'RUB',
  city             text,
  country          text DEFAULT 'Россия',
  phone            text,
  telegram         text,
  image_url        text,
  is_active        boolean DEFAULT true,
  views            int DEFAULT 0,
  created_at       timestamptz DEFAULT now(),
  updated_at       timestamptz DEFAULT now()
);

ALTER TABLE marketplace_listings ENABLE ROW LEVEL SECURITY;

-- Все могут читать активные объявления
CREATE POLICY "public_read_market"
  ON marketplace_listings FOR SELECT
  USING (is_active = true);

-- Владелец управляет своими объявлениями
CREATE POLICY "owner_all_market"
  ON marketplace_listings FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

GRANT SELECT ON marketplace_listings TO anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_market_user_id  ON marketplace_listings(user_id);
CREATE INDEX IF NOT EXISTS idx_market_category ON marketplace_listings(category);
CREATE INDEX IF NOT EXISTS idx_market_city     ON marketplace_listings(city);
CREATE INDEX IF NOT EXISTS idx_market_active   ON marketplace_listings(is_active, created_at DESC);
