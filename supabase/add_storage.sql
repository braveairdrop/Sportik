-- Хранилище для изображений товаров и организаций
-- Запустить в Supabase -> SQL Editor

insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

drop policy if exists "Public read product images" on storage.objects;
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'products');

drop policy if exists "Auth upload product images" on storage.objects;
create policy "Auth upload product images"
  on storage.objects for insert
  with check (bucket_id = 'products' and auth.uid() is not null);

drop policy if exists "Owner delete product images" on storage.objects;
create policy "Owner delete product images"
  on storage.objects for delete
  using (bucket_id = 'products' and auth.uid() is not null);

drop policy if exists "Owner update product images" on storage.objects;
create policy "Owner update product images"
  on storage.objects for update
  using (bucket_id = 'products' and auth.uid() is not null);
