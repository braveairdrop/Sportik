-- Таблица организаций / специалистов
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  type text not null,
  description text,
  city text not null,
  country text not null default 'Россия',
  address text,
  lat double precision,
  lng double precision,
  phone text,
  email text,
  website text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Таблица услуг / занятий
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  category text not null,
  description text,
  age_from int,
  age_to int,
  price text,
  phone text,
  email text,
  website text,
  created_at timestamptz default now()
);

-- Row Level Security
alter table organizations enable row level security;
alter table services enable row level security;

-- Все могут читать (публичная база)
create policy "public_read_organizations"
  on organizations for select using (true);

create policy "public_read_services"
  on services for select using (true);

-- Только владелец может управлять своими данными
create policy "owner_all_organizations"
  on organizations for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "owner_all_services"
  on services for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Индексы для поиска
create index if not exists idx_organizations_city on organizations(city);
create index if not exists idx_organizations_user_id on organizations(user_id);
create index if not exists idx_services_org_id on services(org_id);
create index if not exists idx_services_category on services(category);
create index if not exists idx_services_user_id on services(user_id);


