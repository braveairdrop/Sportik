-- Спортивные мероприятия
-- Запустить в Supabase → SQL Editor

create table if not exists events (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  description  text,
  city         text not null,
  address      text,
  event_date   timestamptz not null,
  event_end    timestamptz,
  sport_type   text,
  organizer    text,
  url          text,
  created_at   timestamptz default now()
);

alter table events enable row level security;

drop policy if exists "public_read_events" on events;
create policy "public_read_events"
  on events for select using (true);

grant select on events to anon, authenticated;

create index if not exists idx_events_city      on events(city);
create index if not exists idx_events_date      on events(event_date);

-- Тестовые данные
insert into events (title, description, city, address, event_date, event_end, sport_type, organizer) values
  ('Городской полумарафон', 'Забег 21 км по центру города, открытая регистрация', 'Москва', 'Лужники, старт у главного входа', now() + interval '5 days', now() + interval '5 days' + interval '4 hours', 'Бег', 'RunMoscow'),
  ('Турнир по боксу «Золотая перчатка»', 'Открытый любительский турнир, категории 60–90 кг', 'Москва', 'СК Олимпийский, ул. Олимпийский пр., 16', now() + interval '8 days', now() + interval '9 days', 'Бокс', 'FightClub Pro'),
  ('Велозабег «Критериум»', 'Шоссейная гонка по замкнутому кольцу 40 км', 'Москва', 'Парк Горького, главный вход', now() + interval '12 days', now() + interval '12 days' + interval '3 hours', 'Велоспорт', 'VeloMsk'),
  ('Чемпионат по плаванию', 'Соревнования на дистанциях 50, 100, 200 м вольным стилем', 'Санкт-Петербург', 'Дворец водного спорта, Литейный пр., 62', now() + interval '3 days', now() + interval '3 days' + interval '6 hours', 'Плавание', 'AquaSport SPb'),
  ('Открытый турнир по дзюдо', 'Соревнования для взрослых спортсменов всех весовых категорий', 'Санкт-Петербург', 'СКА, Литейный пр., 52', now() + interval '10 days', now() + interval '10 days' + interval '8 hours', 'Дзюдо', 'JudoFed SPb'),
  ('Футбольный турнир 5×5', 'Уличный турнир, команды по 5 человек, без вратаря', 'Казань', 'Стадион Рубин, ул. Чистопольская, 2', now() + interval '6 days', now() + interval '6 days' + interval '5 hours', 'Футбол', 'KazanFootball'),
  ('CrossFit открытый чемпионат', 'Командные и индивидуальные зачёты, 3 уровня сложности', 'Екатеринбург', 'CrossFit Ural, ул. Малышева, 71', now() + interval '14 days', now() + interval '14 days' + interval '7 hours', 'Фитнес', 'UralCross'),
  ('Волейбольный чемпионат города', 'Мужской и женский разряды, лига А и Б', 'Новосибирск', 'СК Заря, ул. Кирова, 28', now() + interval '7 days', now() + interval '8 days', 'Волейбол', 'VolleyNsk');
