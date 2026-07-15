-- Расширенные публичные профили пользователей
CREATE TABLE IF NOT EXISTS user_profiles (
  id            uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name  text,
  bio           text,
  city          text,
  country       text DEFAULT 'Россия',
  phone         text,
  website       text,
  activity_type text,   -- тренер, клуб, организатор, спортсмен, родитель, зритель
  sport_types   text,   -- виды спорта через запятую
  instagram     text,
  telegram      text,
  vk            text,
  is_public     boolean DEFAULT true,
  created_at    timestamptz DEFAULT now(),
  updated_at    timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Все видят публичные профили
CREATE POLICY "public_read_profiles"
  ON user_profiles FOR SELECT
  USING (is_public = true);

-- Владелец управляет своим профилем
CREATE POLICY "owner_all_profiles"
  ON user_profiles FOR ALL
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
