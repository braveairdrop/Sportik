-- Добавляем поля источника мероприятия
ALTER TABLE events
  ADD COLUMN IF NOT EXISTS source_name text,
  ADD COLUMN IF NOT EXISTS source_url  text;
