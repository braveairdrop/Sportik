-- Таблица обратной связи
-- Запустить в Supabase → SQL Editor

create table if not exists feedback (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete set null,
  name       text,
  email      text,
  subject    text default 'Другое',
  message    text not null,
  is_read    boolean default false,
  created_at timestamptz default now()
);

alter table feedback enable row level security;

-- Любой (в том числе без авторизации) может отправить
create policy "public_insert_feedback"
  on feedback for insert with check (true);

-- Пользователь видит только свои сообщения
create policy "own_read_feedback"
  on feedback for select using (auth.uid() = user_id);
