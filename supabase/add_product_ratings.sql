-- Рейтинги товаров
-- Запустить в Supabase → SQL Editor

create table if not exists product_ratings (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade not null,
  user_id    uuid references auth.users(id) on delete cascade not null,
  score      smallint not null check (score between 1 and 5),
  comment    text,
  created_at timestamptz default now(),
  unique (product_id, user_id)
);

alter table product_ratings enable row level security;

drop policy if exists "public_read_product_ratings" on product_ratings;
create policy "public_read_product_ratings"
  on product_ratings for select using (true);

drop policy if exists "auth_write_product_ratings" on product_ratings;
create policy "auth_write_product_ratings"
  on product_ratings for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select on product_ratings to anon, authenticated;
grant insert, update, delete on product_ratings to authenticated;

create index if not exists idx_product_ratings_product_id on product_ratings(product_id);
create index if not exists idx_product_ratings_user_id    on product_ratings(user_id);
