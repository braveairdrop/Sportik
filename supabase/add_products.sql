-- Товары спортивных магазинов
-- Запустить в Supabase -> SQL Editor

create table if not exists products (
  id          uuid primary key default gen_random_uuid(),
  org_id      uuid references organizations(id) on delete cascade not null,
  name        text not null,
  description text,
  category    text not null,
  price       numeric(10,2),
  currency    text not null default 'RUB',
  image_url   text,
  in_stock    boolean not null default true,
  created_at  timestamptz default now()
);

alter table products enable row level security;

drop policy if exists "public_read_products" on products;
create policy "public_read_products"
  on products for select using (true);

drop policy if exists "owner_manage_products" on products;
create policy "owner_manage_products"
  on products for all
  using  (auth.uid() = (select user_id from organizations where id = org_id))
  with check (auth.uid() = (select user_id from organizations where id = org_id));

grant select on products to anon, authenticated;

create index if not exists idx_products_org_id   on products(org_id);
create index if not exists idx_products_category on products(category);
create index if not exists idx_products_name     on products(name);

-- Тестовые данные для спортивного магазина
insert into products (org_id, name, description, category, price)
select o.id, 'Футбольные бутсы Adidas Predator', 'Профессиональные бутсы для игры на искусственном газоне, шип FG', 'Обувь', 7990
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Боксерские перчатки Everlast 14oz', 'Натуральная кожа, вес 14 унций, подходят для тренировок и спаррингов', 'Экипировка', 4500
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Гантели разборные 2-32 кг', 'Комплект разборных гантелей, сталь с резиновым покрытием', 'Тренажеры', 12500
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Скакалка скоростная Reebok', 'Алюминиевые ручки, трос из нержавеющей стали, длина регулируется', 'Аксессуары', 890
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Спортивный костюм Nike Dri-FIT', 'Влагоотводящая ткань, зауженный крой, карманы на молнии', 'Одежда', 5490
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Кроссовки для бега Asics Gel-Nimbus', 'Амортизация GEL, поддержка свода стопы, вес 310 г', 'Обувь', 11200
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Коврик для йоги 6 мм', 'Нескользящая поверхность, экологичный TPE материал, 183x61 см', 'Аксессуары', 1290
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Футбольный мяч FIFA Quality Pro', 'Термосварные панели, устойчивость формы при любой погоде', 'Инвентарь', 3800
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Шлем для велосипеда Scott ARX', 'Легкий поликарбонат, 17 вентиляционных отверстий, M/L', 'Защита', 4200
from organizations o where o.type = 'Спортивный магазин' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Баскетбольные кеды Under Armour Curry', 'Поддержка голеностопа, подошва Charged Cushioning', 'Обувь', 8900
from organizations o where o.type = 'Спортивный магазин' limit 1;

-- Тестовые данные для магазина спортивного питания
insert into products (org_id, name, description, category, price)
select o.id, 'Протеин Optimum Nutrition Gold Standard 2 кг', '100% сывороточный белок, 24 г белка на порцию, вкус шоколад', 'Протеин', 6490
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Креатин моногидрат 500 г', 'Микронизированный креатин, без добавок, растворяется без осадка', 'Добавки', 1290
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'BCAA 2:1:1 аминокислоты 400 г', 'Лейцин, изолейцин, валин в соотношении 2:1:1, вкус арбуз', 'Аминокислоты', 2190
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Мультивитамины для спортсменов 90 капсул', 'Комплекс витаминов A, B, C, D, E, цинк, магний, железо', 'Витамины', 890
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Предтренировочный комплекс C4 Original', 'Кофеин 150 мг, бета-аланин, нитраты, взрывная энергия', 'Предтреник', 2800
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Казеиновый протеин на ночь 900 г', 'Медленное усвоение, 25 г белка, вкус ваниль', 'Протеин', 3990
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Омега-3 рыбий жир 120 капсул', 'EPA 180 мг + DHA 120 мг на капсулу, молекулярная дистилляция', 'Витамины', 750
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Гейнер Mass Gainer 3 кг', '1250 ккал на порцию, 50 г белка, 250 г углеводов', 'Гейнер', 4200
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'L-Карнитин жидкий 500 мл', '3000 мг L-Карнитина на порцию, вкус лимон, без сахара', 'Жиросжигатели', 1490
from organizations o where o.type = 'Магазин спортивного питания' limit 1;

insert into products (org_id, name, description, category, price)
select o.id, 'Шейкер спортивный 700 мл BlenderBottle', 'Шарик-смеситель, герметичная крышка, шкала в мл и oz', 'Аксессуары', 490
from organizations o where o.type = 'Магазин спортивного питания' limit 1;
