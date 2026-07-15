import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#00C896'

const whoFits = [
  {
    icon: '⚡',
    title: 'Активные и непоседливые',
    desc: 'Дети с высоким уровнем энергии, которым сложно сидеть на месте — футбол даёт выход этой энергии в полезное русло. Постоянное движение, смена скоростей и рывки идеально подходят таким детям.',
    age: 'от 5 лет',
    color: '#FF6B35',
  },
  {
    icon: '👥',
    title: 'Любители общения',
    desc: 'Экстраверты, которые хотят быть в команде. Футбол — один из самых социальных видов спорта: постоянная коммуникация, дружба, командный дух. Дети быстро заводят друзей на поле.',
    age: 'от 6 лет',
    color: '#00B4D8',
  },
  {
    icon: '🎯',
    title: 'Дети с желанием развиваться',
    desc: 'Футбол — спорт с бесконечным прогрессом. Для детей, которым важно видеть результат и работать над собой: техника, скорость, тактика — здесь всегда есть к чему стремиться.',
    age: 'от 7 лет',
    color: '#A78BFA',
  },
  {
    icon: '🌱',
    title: 'Неловкие и нескоординированные',
    desc: 'Парадокс: именно таким детям часто очень помогает футбол. Работа с мячом кардинально улучшает координацию, ориентацию в пространстве и моторику. За 1–2 года ребёнок меняется кардинально.',
    age: 'от 5 лет',
    color: '#00C896',
  },
  {
    icon: '💪',
    title: 'Физически активные дети',
    desc: 'Если ребёнок уже любит бегать, прыгать и не устаёт быстро — футбол станет идеальной средой. Нагрузка масштабируется: от лёгких тренировок до профессиональной подготовки.',
    age: 'от 6 лет',
    color: '#FFD93D',
  },
  {
    icon: '🧠',
    title: 'Стратегически мыслящие',
    desc: 'Дети, которые любят думать и анализировать — в футболе огромный тактический пласт. Позиционная игра, чтение эпизодов, принятие решений под давлением делают футбол игрой для умных.',
    age: 'от 9 лет',
    color: '#E040FB',
  },
]

const proscons = {
  pros: [
    { title: 'Здоровье сердца и лёгких', desc: 'Аэробная нагрузка в футболе — одна из лучших для сердечно-сосудистой системы ребёнка. 60–90 минут игры = 8–12 км пробега.' },
    { title: 'Развитие координации', desc: 'Работа с мячом обеими ногами, удары, дриблинг — всё это развивает моторику и пространственное мышление быстрее, чем большинство других видов спорта.' },
    { title: 'Командная работа', desc: 'Ребёнок учится взаимодействовать, доверять партнёрам, брать ответственность — навыки, которые пригодятся в жизни и работе.' },
    { title: 'Характер и стрессоустойчивость', desc: 'Проигрыши, давление, ошибки на поле — футбол учит справляться с неудачами и не опускать руки. Это важнее голов.' },
    { title: 'Доступность', desc: 'Нужен мяч и открытое пространство. Нет дорогого инвентаря, специального покрытия или дорогих клубов — можно заниматься везде.' },
    { title: 'Социализация', desc: 'Команда — это среда, где дети учатся дружить, общаться с разными людьми, работать в коллективе. Особенно важно для стеснительных.' },
  ],
  cons: [
    { title: 'Риск травм', desc: 'Столкновения, скрутки, быстрые развороты — голеностоп и колени в зоне риска. Риск снижается при правильной разминке и хорошей обуви.' },
    { title: 'Зависимость от команды', desc: 'Нельзя тренироваться полноценно в одиночку. Если нет партнёров или секции рядом — сложнее прогрессировать.' },
    { title: 'Эмоциональная нагрузка', desc: 'Дети с хрупкой психикой могут тяжело переживать проигрыши или ошибки на поле. Важна поддержка тренера и родителей.' },
    { title: 'Зависимость от погоды', desc: 'Тренировки на улице зимой или в дождь — вопрос для многих регионов. Нужен зал или крытое поле, что есть не везде.' },
    { title: 'Конкурентная среда', desc: 'В серьёзных секциях — жёсткий отбор. Ребёнок может не попасть в основу, что демотивирует. Важно выбирать секцию по уровню.' },
    { title: 'Риск ранней специализации', desc: 'Некоторые тренеры требуют «только футбол» с 7–8 лет. Это доказанно вредно. Нужен тренер с современным взглядом на детский спорт.' },
  ],
}

const homeExercises = [
  {
    level: 'Уровень 1 — Новичок',
    levelShort: 'Новичок',
    sublabel: 'Первые шаги. Нет опыта с мячом',
    color: '#00C896',
    exercises: [
      {
        name: 'Удары ногой о стену',
        duration: '10 мин',
        desc: 'Встань в 2–3 метрах от стены. Ударяй внутренней стороной стопы и жди мяч обратно. Цель — не дать мячу укатиться. Начни с 20 ударов за раз.',
        tip: 'Смотри на мяч, а не на стену.',
      },
      {
        name: 'Ведение по прямой',
        duration: '10 мин',
        desc: 'Веди мяч вперёд по прямой линии (коридор, двор), чередуя правую и левую ногу. Мяч держи близко — не дальше полуметра от ноги.',
        tip: 'Не смотри постоянно вниз — взгляд вперёд.',
      },
      {
        name: 'Остановка мяча подошвой',
        duration: '5 мин',
        desc: 'Подбрось мяч руками вверх и поймай его подошвой при приземлении — «наступи» на мяч мягко, не давя. Повтори 20–30 раз.',
        tip: 'Наступать нужно на середину мяча, слегка под углом.',
      },
      {
        name: 'Жонглирование с нуля',
        duration: '10 мин',
        desc: 'Возьми мяч в руки, брось на ногу и поймай руками — это одно жонглирование. Постепенно убирай руки: 1 удар → поймал, 2 удара → поймал. Цель — 5 подряд.',
        tip: 'Не спеши — точность важнее скорости.',
      },
    ],
  },
  {
    level: 'Уровень 2 — Базовый',
    levelShort: 'Базовый',
    sublabel: '1–6 месяцев практики',
    color: '#00B4D8',
    exercises: [
      {
        name: 'Жонглирование',
        duration: '15 мин',
        desc: 'Жонглируй без рук. Чередуй правую и левую ногу. Цель — 20 ударов подряд. Потом добавляй колено и голову. Через 2–3 месяца — 50 подряд.',
        tip: 'Каждый день по 10 минут лучше, чем раз в неделю по часу.',
      },
      {
        name: 'Дриблинг вокруг предметов',
        duration: '15 мин',
        desc: 'Расставь бутылки (или камни) на расстоянии 1 м друг от друга. Веди мяч змейкой, максимально близко к препятствиям. Повтори 10 раз туда-обратно.',
        tip: 'Следи за темпом — медленно и точно лучше, чем быстро и небрежно.',
      },
      {
        name: 'Удар по цели у стены',
        duration: '15 мин',
        desc: 'Начерти на стене квадрат 50×50 см на высоте 50 см. Бей с 5 метров внутренней стороной стопы. 10 ударов с места, потом с 8 метров.',
        tip: 'Опорная нога должна стоять рядом с мячом, не позади него.',
      },
      {
        name: 'Скакалка — базовый',
        duration: '3×2 мин',
        desc: 'Прыжки на двух ногах 2 минуты без остановки. Отдых 1 минута. Три подхода. Развивает ритмичность, взрывную силу и работу ног — всё нужное в футболе.',
        tip: 'Прыгай на носках, а не на пятке.',
      },
    ],
  },
  {
    level: 'Уровень 3 — Средний',
    levelShort: 'Средний',
    sublabel: '6–18 месяцев практики',
    color: '#A78BFA',
    exercises: [
      {
        name: 'Чеканка у стены — первое касание',
        duration: '20 мин',
        desc: 'Удари о стену, отскочивший мяч останови с одного касания (не ловить, именно остановить) и сразу бей снова. Цель — 30 касаний ритмично без потери мяча.',
        tip: 'Принимай мяч расслабленной ногой — «мягкое» касание.',
      },
      {
        name: 'Удар в движении',
        duration: '20 мин',
        desc: 'Разгонись с 5 метров, не останавливаясь нанеси удар по цели. Ключ: опорная нога ставится рядом с мячом в момент удара. 15–20 ударов за серию.',
        tip: 'Корпус над мячом — иначе мяч уйдёт вверх.',
      },
      {
        name: 'Ведение слабой ногой',
        duration: '15 мин',
        desc: 'Вся тренировка только нерабочей ногой. Ведение по прямой, дриблинг вокруг предметов, удары о стену. Поначалу неловко — это нормально.',
        tip: '30% тренировочного времени топ-игроки посвящают слабой ноге.',
      },
      {
        name: 'Спринты — взрывная скорость',
        duration: '8×15 м',
        desc: 'Максимальный разгон на 15 метров, полный отдых 45 секунд. 8 повторений. Именно короткие взрывные отрезки — суть футбольной скорости, а не бег на длинные дистанции.',
        tip: 'Старт из разных позиций: стоя, сидя, лёжа.',
      },
    ],
  },
  {
    level: 'Уровень 4 — Продвинутый',
    levelShort: 'Продвинутый',
    sublabel: '1.5+ года практики',
    color: '#FF6B35',
    exercises: [
      {
        name: 'Квадрат под давлением',
        duration: '15 мин',
        desc: 'Обозначь квадрат 2×2 м. Делай максимум касаний мяча внутри квадрата не выходя за границы — имитация игры в плотной опеке. Цель: 100 касаний за 60 секунд.',
        tip: 'Используй все части стопы: носок, пятку, внешнюю, внутреннюю сторону.',
      },
      {
        name: 'Серия ударов разными частями стопы',
        duration: '20 мин',
        desc: 'По 10 ударов: внутренней стороной, подъёмом, внешней стороной, пяткой (откидка). Чередуй обе ноги. По мере прогресса — увеличивай дистанцию.',
        tip: 'Снимай себя на видео и анализируй технику.',
      },
      {
        name: 'Координационная лестница',
        duration: '5 серий',
        desc: 'Начерти мелом 10 квадратов 50×50 см. Паттерны: 2 ноги в ячейку, одна нога, боковой шаг, скрестный шаг. Каждый паттерн — 3 прохода максимально быстро.',
        tip: 'Работа рук помогает скорости — как у бегунов.',
      },
      {
        name: 'Планка + боковая планка',
        duration: '3×45 сек',
        desc: 'Планка 45 сек → боковая планка левая 30 сек → боковая планка правая 30 сек → отдых 1 мин. Три круга. Кор — основа устойчивости в единоборствах и профилактика травм.',
        tip: 'Не прогибай поясницу — тело прямое как доска.',
      },
    ],
  },
]

const methodology = [
  {
    phase: 'Фаза 1: Фундамент',
    age: '5–8 лет',
    color: '#00C896',
    focus: 'Игра, координация, любовь к мячу',
    principles: [
      'Никакой специализации — только многообразие движений',
      'Тренировка через игру: эстафеты, салки с мячом, мини-игры',
      'Акцент на контроль мяча — ведение, удары, остановки',
      'Максимум 2 тренировки в неделю, по 45–60 минут',
      'Результат матча не важен — важен процесс и удовольствие',
      'Родители не должны кричать с трибуны — это доказано снижает мотивацию',
    ],
    tip: 'Исследования ФИФА: дети, начавшие специализацию до 10 лет, чаще бросают спорт к 15 годам. Дайте ребёнку наиграться.',
  },
  {
    phase: 'Фаза 2: Развитие техники',
    age: '9–12 лет',
    color: '#00A07A',
    focus: 'Технический фундамент, тактическое мышление',
    principles: [
      'Техника передачи: внешней и внутренней стороной стопы',
      'Работа с обеими ногами — 30% тренировки доминирующая рука',
      'SSG (Small-Sided Games) — игры 3×3, 4×4 вместо 11×11',
      'Позиционная осознанность: понимание «почему я здесь стою»',
      'Введение базовой тактики: прессинг, перекрытие зон',
      '3 тренировки в неделю + 1 игра, по 75–90 минут',
    ],
    tip: 'Метод SSG (малые форматы) — главный тренд детского футбола в Германии, Испании, Нидерландах. Ребёнок касается мяча в 5–7 раз чаще, чем в формате 11×11.',
  },
  {
    phase: 'Фаза 3: Специализация',
    age: '13–16 лет',
    color: '#007860',
    focus: 'Физическая мощь, тактическая зрелость, позиция',
    principles: [
      'Определение амплуа — но гибко, не жёстко',
      'Силовая подготовка с 13–14 лет (безопасно при правильной технике)',
      'Работа на скорость принятия решений под давлением',
      'Видеоанализ своих игр — 15–20 минут разбора в неделю',
      'Периодизация: циклы нагрузки и восстановления',
      '4–5 тренировок в неделю, профессиональное планирование',
    ],
    tip: 'Лучшие академии (Ajax, Barcelona, Benfica) до 14 лет запрещают тренерам говорить детям, на какую позицию им играть. Универсальность важнее специализации.',
  },
]

const updates = [
  {
    title: 'Модель LTAD (Long-Term Athlete Development)',
    source: 'FIFA / UEFA методология 2023–2025',
    color: '#00C896',
    content: 'Международный стандарт подготовки: не форсировать результат, строить атлета поэтапно. Ключевой принцип — "train to train" (9–12 лет) предшествует "train to compete" (13–16 лет). Академии Real Madrid, Barcelona, Ajax полностью перешли на эту модель.',
  },
  {
    title: 'Отказ от ранней специализации',
    source: 'Исследование Journal of Sports Sciences, 2024',
    color: '#00B4D8',
    content: '73% профессиональных футболистов топ-лиг занимались 2–3 видами спорта до 12 лет. Ранняя специализация увеличивает риск эмоционального выгорания в 2.4 раза и повышает травматизм на 32% в подростковом возрасте.',
  },
  {
    title: 'Small-Sided Games как основной инструмент',
    source: 'UEFA Grassroots Development Report 2024',
    color: '#A78BFA',
    content: 'В форматах 3×3 и 4×4 ребёнок касается мяча в 5–7 раз чаще, чем в 11×11. Нидерланды и Германия с 2018 года запретили формат 11×11 для детей до 11 лет. Результат: рост техничности игроков поколения 2010–2015 гг.',
  },
  {
    title: 'Ментальная подготовка с 10 лет',
    source: 'FC Barcelona Academy Methodology 2024',
    color: '#FF6B35',
    content: 'La Masia (академия Барселоны) вводит работу со спортивным психологом с 10-летнего возраста. Фокус: устойчивость к неудачам, командная коммуникация, управление стрессом перед игрой. Не мотивация криком — а навыки саморегуляции.',
  },
  {
    title: 'Сон и восстановление важнее тренировок',
    source: 'British Journal of Sports Medicine, 2024',
    color: '#FFD93D',
    content: 'Дети 9–13 лет, спящие менее 9 часов, показывают на 21% хуже результаты в координационных тестах и в 3 раза чаще получают травмы. Перегрузка тренировками без восстановления — главная ошибка детских тренеров и родителей.',
  },
]

const ageGuide = [
  { age: '5–7 лет', sessions: '1–2×неделю', duration: '45 мин', focus: 'Игра с мячом, базовые движения, радость', noNo: 'Никаких серьёзных матчей' },
  { age: '8–10 лет', sessions: '2–3×неделю', duration: '60–75 мин', focus: 'Техника, SSG-форматы, первая тактика', noNo: 'Никаких ранних позиций' },
  { age: '11–12 лет', sessions: '3×неделю', duration: '75–90 мин', focus: 'Скорость, комбинации, принятие решений', noNo: 'Без перегрузок' },
  { age: '13–15 лет', sessions: '4×неделю', duration: '90 мин', focus: 'Физика, тактика, специализация', noNo: 'Без силовых до 13 лет' },
  { age: '16–17 лет', sessions: '4–5×неделю', duration: '90–105 мин', focus: 'Профессиональный режим', noNo: 'Важен психолог' },
]

const levelColors: Record<string, string> = {
  'Новичок': '#00C896',
  'Базовый': '#00B4D8',
  'Средний': '#A78BFA',
  'Продвинутый': '#FF6B35',
}

export default function FutbolPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/sport" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">⚽</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Детский спорт</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Футбол для детей</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Кому подходит, плюсы и минусы, домашние упражнения по уровням и современная методика — без выгорания и травм.
        </p>
      </section>

      {/* Фото-баннер */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="relative rounded-2xl overflow-hidden" style={{ height: 340 }}>
          <img
            src="https://images.pexels.com/photos/8813572/pexels-photo-8813572.jpeg?auto=compress&cs=tinysrgb&w=1400&h=700&fit=crop&q=80"
            alt="Ребёнок с мячом"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
          <div className="relative z-10 p-8 h-full flex flex-col justify-end max-w-md">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#00C896' }}>Детский футбол</p>
            <h2 className="text-2xl font-black text-white leading-tight mb-2">Спорт, который меняет характер</h2>
            <p className="text-white/50 text-sm leading-relaxed">От первого касания мяча до уверенной игры в команде — шаг за шагом.</p>
          </div>
        </div>
      </section>

      {/* Кому подходит */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Кому подходит футбол</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {whoFits.map(w => (
            <div key={w.title} className="rounded-2xl border p-5" style={{ borderColor: w.color + '25', background: w.color + '07' }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{w.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-sm leading-tight">{w.title}</h3>
                  <span className="text-[10px] font-bold" style={{ color: w.color }}>{w.age}</span>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Плюсы и минусы */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Плюсы и минусы</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Плюсы */}
          <div className="rounded-2xl border border-emerald-500/20 p-6" style={{ background: 'rgba(0,200,150,0.05)' }}>
            <p className="text-xs font-bold tracking-wider uppercase mb-4" style={{ color: '#00C896' }}>✓ Преимущества</p>
            <div className="space-y-4">
              {proscons.pros.map(p => (
                <div key={p.title} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-none" style={{ background: '#00C896' }} />
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{p.title}</p>
                    <p className="text-xs text-white/45 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Минусы */}
          <div className="rounded-2xl border border-red-500/20 p-6" style={{ background: 'rgba(255,60,60,0.04)' }}>
            <p className="text-xs font-bold tracking-wider uppercase mb-4 text-red-400/70">✗ Недостатки</p>
            <div className="space-y-4">
              {proscons.cons.map(c => (
                <div key={c.title} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-none bg-red-500/50" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{c.title}</p>
                    <p className="text-xs text-white/45 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Упражнения дома — по уровням */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-2">Упражнения дома — от новичка до продвинутого</h2>
        <p className="text-white/30 text-sm mb-6">Нужен только мяч. Стена, коридор, двор — всё подходит.</p>
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { src: 'https://images.pexels.com/photos/36871438/pexels-photo-36871438.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&q=75', alt: 'Дети играют в футбол' },
            { src: 'https://images.pexels.com/photos/26283685/pexels-photo-26283685.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&q=75', alt: 'Дети на футбольном поле' },
            { src: 'https://images.pexels.com/photos/8941618/pexels-photo-8941618.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&q=75', alt: 'Юные футболисты' },
          ].map(img => (
            <div key={img.src} className="rounded-xl overflow-hidden" style={{ height: 140 }}>
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="space-y-8">
          {homeExercises.map(lvl => (
            <div key={lvl.level}>
              <div className="flex items-center gap-4 mb-4">
                <div className="px-4 py-1.5 rounded-full text-xs font-black" style={{ background: lvl.color + '20', color: lvl.color }}>
                  {lvl.levelShort}
                </div>
                <div>
                  <h3 className="font-black text-white text-base">{lvl.level}</h3>
                  <p className="text-xs text-white/30">{lvl.sublabel}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lvl.exercises.map(ex => (
                  <div key={ex.name} className="rounded-xl border p-5" style={{ borderColor: lvl.color + '20', background: lvl.color + '06' }}>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h4 className="font-bold text-white text-sm">{ex.name}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md flex-none" style={{ background: lvl.color + '20', color: lvl.color }}>
                        {ex.duration}
                      </span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed mb-3">{ex.desc}</p>
                    <div className="flex items-start gap-2 pt-2 border-t border-white/5">
                      <span className="text-[10px] font-bold" style={{ color: lvl.color }}>💡</span>
                      <p className="text-[10px] text-white/35 leading-relaxed">{ex.tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Программа на неделю */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl border border-white/8 p-6 sm:p-8">
          <h2 className="font-bold text-white text-xl mb-2">Программа домашних тренировок на неделю</h2>
          <p className="text-white/35 text-sm mb-6">Для детей 8–13 лет, без клубных тренировок или в дополнение к ним</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { day: 'Понедельник', focus: 'Техника', exercises: 'Жонглирование 10 мин → чеканка у стены 15 мин → дриблинг конусы 10 мин' },
              { day: 'Вторник', focus: 'Физика', exercises: 'Скакалка 3×3 мин → спринты 6×15 м → планка 3×30 сек' },
              { day: 'Среда', focus: 'Отдых', exercises: 'Лёгкая растяжка 15 мин — восстановление важнее занятий' },
              { day: 'Четверг', focus: 'Удары', exercises: 'Удар в цель на стене 20 мин → приём мяча разными частями 15 мин' },
              { day: 'Пятница', focus: 'Координация', exercises: 'Лестница 4 подхода → жонглирование с усложнением 15 мин' },
              { day: 'Суббота', focus: 'Игра', exercises: 'Дворовой футбол или игра с друзьями — свободная, без задач' },
              { day: 'Воскресенье', focus: 'Отдых', exercises: 'Полный отдых или прогулка — мышцы растут в паузах' },
            ].map(d => (
              <div key={d.day} className="flex gap-4">
                <div className="w-28 flex-none">
                  <p className="font-bold text-white text-sm">{d.day}</p>
                  <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: accent }}>{d.focus}</span>
                </div>
                <p className="text-xs text-white/45 leading-relaxed">{d.exercises}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Видео */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-2">Видео для обучения</h2>
        <p className="text-white/30 text-sm mb-6">Разбор техники от лучших тренеров. Смотреть вместе с ребёнком перед тренировкой.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Жонглирование — с нуля', desc: 'Пошаговый разбор для абсолютных новичков — с 0 до первых 10 касаний', id: 'qFVREk1qEKQ', label: 'Новичок' },
            { title: 'Дриблинг — дети и новички', desc: 'Техника ведения мяча: упражнения для детей с объяснением каждого шага', id: 'Kmx0lwCl0L8', label: 'Базовый' },
            { title: 'Тренировки для детей', desc: 'Дриблинг, пасы, удары — полноценная детская тренировка u6–u12', id: '3DAWLIHC5Uo', label: 'Для тренеров' },
          ].map(v => (
            <div key={v.id} className="rounded-2xl overflow-hidden border border-white/8" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ background: 'rgba(0,200,150,0.15)', color: '#00C896' }}>{v.label}</span>
                </div>
                <h3 className="font-bold text-white text-sm mb-1">{v.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Методика */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Современная методика тренировок</h2>
        <div className="space-y-4">
          {methodology.map(m => (
            <div key={m.phase} className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: m.color + '25', background: m.color + '07' }}>
              <div className="flex flex-col sm:flex-row sm:gap-10">
                <div className="sm:w-52 flex-none mb-5 sm:mb-0">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold mb-2" style={{ background: m.color + '20', color: m.color }}>
                    {m.age}
                  </span>
                  <h3 className="font-black text-white text-lg leading-tight mb-1">{m.phase}</h3>
                  <p className="text-xs text-white/40 italic">{m.focus}</p>
                </div>
                <div className="flex-1">
                  <ul className="space-y-2 mb-5">
                    {m.principles.map((p, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none" style={{ background: m.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl px-4 py-3 text-sm text-white/60 leading-relaxed" style={{ background: m.color + '12', borderLeft: `3px solid ${m.color}50` }}>
                    <span className="font-semibold" style={{ color: m.color }}>Факт: </span>{m.tip}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Дозировка по возрасту */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Нагрузка по возрасту</h2>
        <div className="rounded-2xl border border-white/8 overflow-hidden">
          <div className="grid grid-cols-5 gap-0 px-4 py-2 bg-white/3 text-xs text-white/25 uppercase tracking-wider font-bold">
            <span>Возраст</span><span>Занятий</span><span>Длит.</span><span>Фокус</span><span>Запрещено</span>
          </div>
          {ageGuide.map((g, i) => (
            <div
              key={g.age}
              className={`grid grid-cols-5 gap-0 px-4 py-4 text-sm ${i % 2 === 0 ? 'bg-white/2' : ''}`}
              style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
            >
              <span className="font-bold" style={{ color: accent }}>{g.age}</span>
              <span className="text-white/70">{g.sessions}</span>
              <span className="text-white/70">{g.duration}</span>
              <span className="text-white/50 text-xs leading-tight">{g.focus}</span>
              <span className="text-red-400/70 text-xs leading-tight">{g.noNo}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Последние данные */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Актуальные данные и исследования</h2>
        <div className="space-y-3">
          {updates.map(u => (
            <div key={u.title} className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: u.color + '25', background: u.color + '07' }}>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <div className="sm:w-64 flex-none mb-3 sm:mb-0">
                  <h3 className="font-bold text-white text-base leading-tight mb-1">{u.title}</h3>
                  <p className="text-xs text-white/25">{u.source}</p>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{u.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-10 flex flex-col items-center gap-3">
        <Logo size="md" href="/" />
        <p className="text-white/20 text-xs tracking-[0.3em] uppercase">Платформа для умных родителей</p>
      </footer>
    </div>
  )
}
