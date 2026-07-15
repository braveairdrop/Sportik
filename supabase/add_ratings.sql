-- Отзывы и рейтинги организаций (оценка + текст, один отзыв на пользователя)
-- Запустить в Supabase → SQL Editor

create table if not exists reviews (
  id         uuid primary key default gen_random_uuid(),
  org_id     uuid references organizations(id) on delete cascade not null,
  user_id    uuid references auth.users(id) on delete cascade not null,
  score      smallint not null check (score >= 1 and score <= 5),
  text       text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(org_id, user_id)
);

alter table reviews enable row level security;

-- Все (включая незалогиненных) могут читать отзывы
drop policy if exists "public_read_reviews" on reviews;
create policy "public_read_reviews"
  on reviews for select using (true);

-- Только авторизованные могут писать свои отзывы
drop policy if exists "auth_insert_review" on reviews;
create policy "auth_insert_review"
  on reviews for insert with check (auth.uid() = user_id);

drop policy if exists "auth_update_own_review" on reviews;
create policy "auth_update_own_review"
  on reviews for update using (auth.uid() = user_id);

drop policy if exists "auth_delete_own_review" on reviews;
create policy "auth_delete_own_review"
  on reviews for delete using (auth.uid() = user_id);

-- Явный доступ на чтение для анонимных и авторизованных пользователей
grant select on reviews to anon, authenticated;

create index if not exists idx_reviews_org_id  on reviews(org_id);
create index if not exists idx_reviews_user_id on reviews(user_id);
