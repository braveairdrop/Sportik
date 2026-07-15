-- Добавляем поле аудитории к организациям
-- Запустить в Supabase → SQL Editor

alter table organizations
  add column if not exists audience text not null default 'Для всех';

create index if not exists idx_organizations_type     on organizations(type);
create index if not exists idx_organizations_audience on organizations(audience);
