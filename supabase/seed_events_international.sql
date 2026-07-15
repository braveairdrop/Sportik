-- Примеры международных спортивных мероприятий с источниками
-- Запустить в Supabase Dashboard → SQL Editor

INSERT INTO events (title, description, city, address, event_date, event_end, sport_type, organizer, url, source_name, source_url)
VALUES

-- Нидерланды
(
  'Amsterdam Marathon 2026',
  'Ежегодный марафон через исторический центр Амстердама. Дистанции: 42 км, 21 км, 8 км.',
  'Amsterdam',
  'Museumplein, Amsterdam',
  '2026-10-18 09:00:00+02',
  '2026-10-18 15:00:00+02',
  'Бег',
  'TCS Amsterdam Marathon',
  'https://www.tcsamsterdammarathon.nl',
  'tcsamsterdammarathon.nl',
  'https://www.tcsamsterdammarathon.nl/en/information/about-the-marathon/'
),
(
  'Rotterdam Triathlon 2026',
  'Международный триатлон в порту Роттердама. Плавание, велосипед, бег.',
  'Rotterdam',
  'Erasmusbrug, Rotterdam',
  '2026-08-22 07:30:00+02',
  '2026-08-22 17:00:00+02',
  'Плавание',
  'Rotterdam Triathlon Events',
  'https://www.triatlonrotterdam.nl',
  'triatlonrotterdam.nl',
  'https://www.triatlonrotterdam.nl/en'
),
(
  'Eindhoven Marathon 2026',
  'Крупнейший осенний марафон в Нидерландах. Более 15 000 участников.',
  'Eindhoven',
  'Stadhuisplein, Eindhoven',
  '2026-10-11 09:30:00+02',
  '2026-10-11 15:00:00+02',
  'Бег',
  'Eindhoven Marathon',
  'https://www.eindhovenmarathon.nl',
  'eindhovenmarathon.nl',
  'https://www.eindhovenmarathon.nl/en/'
),

-- Германия
(
  'Berlin Marathon 2026',
  'Один из крупнейших марафонов в мире. Сертифицирован AIMS и IAAF.',
  'Berlin',
  'Straße des 17. Juni, Berlin',
  '2026-09-27 09:15:00+02',
  '2026-09-27 17:00:00+02',
  'Бег',
  'SCC Events',
  'https://www.bmw-berlin-marathon.com',
  'bmw-berlin-marathon.com',
  'https://www.bmw-berlin-marathon.com/en/'
),

-- Великобритания
(
  'London Triathlon 2026',
  'Крупнейший городской триатлон в мире. Олимпийская и спринт дистанции.',
  'London',
  'Excel London, Royal Victoria Dock',
  '2026-08-01 07:00:00+01',
  '2026-08-02 18:00:00+01',
  'Плавание',
  'Human Race Events',
  'https://www.humanrace.co.uk',
  'humanrace.co.uk',
  'https://www.humanrace.co.uk/events/triathlon/london-triathlon'
),

-- Россия
(
  'Московский марафон 2026',
  'Главный марафон России через центр Москвы. Дистанции 42 км и 10 км.',
  'Москва',
  'Лужники, Москва',
  '2026-09-20 09:00:00+03',
  '2026-09-20 15:00:00+03',
  'Бег',
  'Московский марафон',
  'https://moscowmarathon.org',
  'moscowmarathon.org',
  'https://moscowmarathon.org'
),
(
  'Кубок России по боксу 2026',
  'Всероссийские соревнования по боксу среди мужчин и женщин.',
  'Санкт-Петербург',
  'СКК Петербургский',
  '2026-11-05 10:00:00+03',
  '2026-11-08 20:00:00+03',
  'Бокс',
  'Федерация бокса России',
  'https://www.boxingrussia.ru',
  'boxingrussia.ru',
  'https://www.boxingrussia.ru/competitions'
);
