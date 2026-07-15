-- Тестовые организации для KidsPlanet
-- Запустить в Supabase → SQL Editor

DO $$
DECLARE
  uid uuid;
  org_id uuid;
BEGIN
  -- Берём первого пользователя из auth.users (твой аккаунт)
  SELECT id INTO uid FROM auth.users ORDER BY created_at LIMIT 1;

  -- 1. ДЮСШ «Олимп» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'ДЮСШ «Олимп»', 'Спортивная секция',
    'Детско-юношеская спортивная школа с 30-летней историей. Более 500 воспитанников ежегодно. Чемпионы города и области.',
    'Москва', 'Россия', 'ул. Ленинградская, 14', 55.7965, 37.5370, '+7 (495) 123-45-67', 'olimp-sport.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Футбол', 'Спорт', 'Тренировки 3 раза в неделю, участие в городских соревнованиях', 5, 17, '2500 ₽/мес'),
    (org_id, uid, 'Баскетбол', 'Спорт', 'Командные тренировки, летние сборы', 8, 17, '2800 ₽/мес');

  -- 2. Центр «Умка» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Центр раннего развития «Умка»', 'Образовательный центр',
    'Развитие детей от 1 года. Монтессори-среда, логопеды, психологи. Подготовка к школе.',
    'Москва', 'Россия', 'пр. Мира, 87', 55.8012, 37.6389, '+7 (495) 234-56-78', 'umka-center.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Подготовка к школе', 'Обучение', 'Чтение, письмо, математика, логика', 5, 7, '3500 ₽/мес'),
    (org_id, uid, 'Логопед', 'Логопедия', 'Индивидуальные занятия с логопедом-дефектологом', 3, 10, '1800 ₽/занятие'),
    (org_id, uid, 'Английский для малышей', 'Иностранные языки', 'Игровой формат, носители языка', 3, 7, '4000 ₽/мес');

  -- 3. Студия «Ритм» — Санкт-Петербург
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Студия танца «Ритм»', 'Творческая студия',
    'Профессиональная танцевальная студия. Хип-хоп, балет, контемпорари, народные танцы. Участники всероссийских конкурсов.',
    'Санкт-Петербург', 'Россия', 'Невский пр., 45', 59.9311, 30.3609, '+7 (812) 345-67-89', 'ritm-dance.spb.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Хип-хоп', 'Танцы', 'Современный уличный танец для детей и подростков', 6, 17, '3000 ₽/мес'),
    (org_id, uid, 'Балет', 'Танцы', 'Классическая хореография, постановочная деятельность', 4, 14, '3500 ₽/мес');

  -- 4. Секция карате «Дракон» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Секция карате «Дракон»', 'Спортивная секция',
    'Школа карате Шотокан. Мастера спорта среди тренерского состава. Система поясов, регулярные соревнования.',
    'Москва', 'Россия', 'ул. Садовая, 22', 55.7421, 37.6204, '+7 (916) 456-78-90', NULL)
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Карате', 'Спорт', 'Базовая техника, ката, спарринги в защитном снаряжении', 5, 17, '2200 ₽/мес'),
    (org_id, uid, 'Самооборона', 'Спорт', 'Практические навыки для подростков', 12, 17, '2500 ₽/мес');

  -- 5. Плавательная школа «Дельфин» — Санкт-Петербург
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Плавательная школа «Дельфин»', 'Спортивная секция',
    '25-метровый бассейн с детскими дорожками. Обучение с нуля, все стили. Занятия в группах и индивидуально.',
    'Санкт-Петербург', 'Россия', 'ул. Морская, 8', 59.9245, 30.3190, '+7 (812) 567-89-01', 'dolphin-pool.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Плавание', 'Спорт', 'Обучение с нуля, кроль, брасс, баттерфляй', 3, 16, '3200 ₽/мес'),
    (org_id, uid, 'Грудничковое плавание', 'Спорт', 'Занятия с малышами от 3 месяцев с родителями', 0, 2, '2800 ₽/мес');

  -- 6. Клуб «Галактика» — Новосибирск
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Детский клуб «Галактика»', 'Детский клуб',
    'Многофункциональный детский центр. Более 15 направлений. Дневной лагерь, праздники, мастер-классы.',
    'Новосибирск', 'Россия', 'ул. Красный проспект, 101', 54.9884, 82.9147, '+7 (383) 678-90-12', 'galaktika-nsk.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Рисование', 'Творчество', 'Живопись, графика, лепка из глины', 4, 14, '2000 ₽/мес'),
    (org_id, uid, 'Шахматы', 'Обучение', 'От азов до участия в турнирах', 5, 15, '2000 ₽/мес'),
    (org_id, uid, 'Робототехника', 'Программирование', 'LEGO Mindstorms, программирование роботов', 8, 14, '3500 ₽/мес');

  -- 7. Музыкальная школа «До-Ре-Ми» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Музыкальная школа «До-Ре-Ми»', 'Творческая студия',
    'Частная музыкальная школа с преподавателями консерватории. Фортепиано, гитара, скрипка, вокал. Концерты дважды в год.',
    'Москва', 'Россия', 'Арбат, 18', 55.7514, 37.5936, '+7 (495) 789-01-23', 'doremi-music.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Фортепиано', 'Музыка', 'Классическая постановка рук, репертуар от простого к сложному', 5, 17, '4500 ₽/мес'),
    (org_id, uid, 'Гитара', 'Музыка', 'Акустическая и классическая гитара', 7, 17, '4000 ₽/мес'),
    (org_id, uid, 'Вокал', 'Музыка', 'Академический и эстрадный вокал', 6, 17, '4500 ₽/мес');

  -- 8. Хоккейная академия «Сокол» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Хоккейная академия «Сокол»', 'Спортивная секция',
    'Профессиональная хоккейная академия. Собственный лёд, профессиональное снаряжение. Выпускники играют в МХЛ и КХЛ.',
    'Москва', 'Россия', 'Ленинградское ш., 36', 55.8234, 37.4891, '+7 (495) 890-12-34', 'sokol-hockey.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Хоккей', 'Спорт', 'Обучение катанию и владению клюшкой с нуля', 4, 14, '8000 ₽/мес'),
    (org_id, uid, 'Фигурное катание', 'Спорт', 'Одиночное катание, элементы, постановки', 4, 14, '5500 ₽/мес');

  -- 9. Лингвистический центр «Полиглот» — Казань
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Лингвистический центр «Полиглот»', 'Образовательный центр',
    'Английский, немецкий, китайский. Носители языка в составе преподавателей. Подготовка к ЕГЭ и международным экзаменам.',
    'Казань', 'Россия', 'ул. Баумана, 55', 55.7887, 49.1221, '+7 (843) 901-23-45', 'polyglot-kazan.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Английский язык', 'Иностранные языки', 'Коммуникативная методика, все уровни от Starter до Advanced', 5, 17, '3500 ₽/мес'),
    (org_id, uid, 'Китайский язык', 'Иностранные языки', 'Мандаринский диалект, иероглифы, разговорная практика', 8, 17, '4000 ₽/мес');

  -- 10. Гимнастическая школа «Грация» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Гимнастическая школа «Грация»', 'Спортивная секция',
    'Художественная и спортивная гимнастика. Тренеры — мастера спорта. Чемпионки России среди воспитанниц.',
    'Москва', 'Россия', 'ул. Профсоюзная, 67', 55.6789, 37.5234, '+7 (499) 012-34-56', 'grazia-gym.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Художественная гимнастика', 'Спорт', 'Работа с предметами: лента, мяч, обруч. Соревновательная программа', 4, 14, '4500 ₽/мес'),
    (org_id, uid, 'Акробатика', 'Спорт', 'Кувырки, стойки, мосты, колесо. Группы по уровням', 4, 12, '3500 ₽/мес');

  -- 11. Теннисный клуб «Ace» — Санкт-Петербург
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Теннисный клуб «Ace»', 'Спортивная секция',
    '6 крытых кортов с качественным покрытием. Тренеры с международными лицензиями. Участники юниорских турниров ITF.',
    'Санкт-Петербург', 'Россия', 'Каменноостровский пр., 29', 59.9621, 30.3125, '+7 (812) 123-45-67', 'ace-tennis.spb.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Теннис', 'Спорт', 'Мини-теннис для малышей, полный теннис для старших', 4, 17, '5000 ₽/мес'),
    (org_id, uid, 'Теннис — индивидуально', 'Спорт', 'Персональные тренировки с тренером', 6, 17, '2500 ₽/занятие');

  -- 12. Арт-лаборатория — Екатеринбург
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Творческий центр «Арт-Лаборатория»', 'Творческая студия',
    'Современное искусство для детей. Живопись, скульптура, цифровое искусство, комиксы. Выставки работ воспитанников.',
    'Екатеринбург', 'Россия', 'ул. Вайнера, 11', 56.8389, 60.6057, '+7 (343) 234-56-78', 'artlab-ekb.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Живопись', 'Творчество', 'Акварель, масло, акрил. От базовых навыков до авторского стиля', 5, 17, '2800 ₽/мес'),
    (org_id, uid, 'Цифровое искусство', 'Творчество', 'Рисование на планшете, Adobe Illustrator, Procreate', 10, 17, '3500 ₽/мес'),
    (org_id, uid, 'Лепка из глины', 'Творчество', 'Ручная лепка, гончарный круг', 4, 14, '3000 ₽/мес');

  -- 13. Junior Dev — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Школа программирования Junior Dev', 'Образовательный центр',
    'Программирование для детей и подростков. Scratch, Python, создание игр и сайтов. Онлайн и офлайн форматы.',
    'Москва', 'Россия', 'ул. Тверская, 18', 55.7651, 37.6050, '+7 (499) 345-67-89', 'juniordev.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Scratch — игры и анимация', 'Программирование', 'Визуальное программирование, создание собственных игр', 7, 12, '3000 ₽/мес'),
    (org_id, uid, 'Python для подростков', 'Программирование', 'Основы программирования, проекты, алгоритмы', 12, 17, '4000 ₽/мес');

  -- 14. Йога-центр «Лотос» — Санкт-Петербург
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Детский йога-центр «Лотос»', 'Детский клуб',
    'Детская йога, медитация и дыхательные практики. Снижает тревожность, улучшает концентрацию и сон.',
    'Санкт-Петербург', 'Россия', 'ул. Рубинштейна, 7', 59.9264, 30.3447, '+7 (812) 456-78-90', 'lotos-yoga.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Детская йога', 'Спорт', 'Асаны, дыхание, релаксация в игровой форме', 4, 12, '2500 ₽/мес'),
    (org_id, uid, 'Йога для подростков', 'Спорт', 'Работа со стрессом, гибкость, осознанность', 13, 17, '2800 ₽/мес');

  -- 15. Велошкола «Спидстер» — Москва
  INSERT INTO organizations (user_id, name, type, description, city, country, address, lat, lng, phone, website)
  VALUES (uid, 'Велошкола «Спидстер»', 'Спортивная секция',
    'Обучение езде на велосипеде, BMX, горный велосипед. Крытый велодром. Участие в городских соревнованиях.',
    'Москва', 'Россия', 'Олимпийский пр., 16', 55.7812, 37.6127, '+7 (495) 567-89-01', 'speedster-bike.ru')
  RETURNING id INTO org_id;
  INSERT INTO services (org_id, user_id, title, category, description, age_from, age_to, price)
  VALUES
    (org_id, uid, 'Велоспорт — начинающие', 'Спорт', 'Обучение езде, баланс, безопасность на дороге', 3, 9, '2000 ₽/мес'),
    (org_id, uid, 'BMX', 'Спорт', 'Трюки, рампа, парк. Обязательна защита', 8, 17, '3000 ₽/мес');

  RAISE NOTICE 'Успешно добавлено 15 организаций!';
END;
$$;
