-- Избранные организации пользователей
-- Запустить в Supabase -> SQL Editor

create table if not exists favorites (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete cascade not null,
  org_id     uuid references organizations(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique (user_id, org_id)
);

alter table favorites enable row level security;

drop policy if exists "user_own_favorites" on favorites;
create policy "user_own_favorites"
  on favorites for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, delete on favorites to authenticated;

create index if not exists idx_favorites_user_id on favorites(user_id);
create index if not exists idx_favorites_org_id  on favorites(org_id);
