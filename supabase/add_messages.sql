CREATE TABLE IF NOT EXISTS messages (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id    uuid REFERENCES marketplace_listings(id) ON DELETE CASCADE NOT NULL,
  listing_title text,
  from_user_id  uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  to_user_id    uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  body          text NOT NULL,
  read          boolean DEFAULT false,
  created_at    timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Участники переписки видят свои сообщения
CREATE POLICY "participants_select" ON messages
  FOR SELECT USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

-- Авторизованный пользователь может отправить сообщение
CREATE POLICY "sender_insert" ON messages
  FOR INSERT WITH CHECK (auth.uid() = from_user_id);

-- Получатель может пометить как прочитанное
CREATE POLICY "recipient_update_read" ON messages
  FOR UPDATE USING (auth.uid() = to_user_id);

CREATE INDEX IF NOT EXISTS messages_listing_idx ON messages(listing_id);
CREATE INDEX IF NOT EXISTS messages_to_user_idx ON messages(to_user_id);
CREATE INDEX IF NOT EXISTS messages_from_user_idx ON messages(from_user_id);
