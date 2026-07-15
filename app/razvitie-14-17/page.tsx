import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#A78BFA'

const milestones = [
  {
    period: '14–15 лет',
    color: '#A78BFA',
    items: [
      'Формирует собственные взгляды — политические, моральные',
      'Абстрактное мышление на уровне взрослого',
      'Романтические отношения — серьёзные для него/неё',
      'Сравнивает себя с идеалами из соцсетей — риск тревоги',
      'Готов к реальной ответственности и доверию',
      'Думает о будущем: профессия, университет',
    ],
    tip: 'Переход из контролирующей роли в консультативную — ваша задача сейчас. Задавайте вопросы вместо советов. «Что думаешь сам?» лучше, чем «я тебе объясню».',
  },
  {
    period: '15–16 лет',
    color: '#8B6FD4',
    items: [
      'ОГЭ и первый серьёзный экзаменационный стресс',
      'Выбор профиля — начало профориентации',
      'Может работать неполный день, волонтёрить',
      'Глубокие дружеские и романтические связи',
      'Интересуется смыслом — философия, религия, экзистенция',
      'Рискует — экстремальные хобби, вождение, алкоголь',
    ],
    tip: 'Говорите о рисках прямо и без паники: алкоголь, вождение, секс. Информированный подросток делает более взвешенные решения, чем тот, кого оберегают от информации.',
  },
  {
    period: '16–17 лет',
    color: '#6B4FB0',
    items: [
      'ЕГЭ — подготовка определяет следующие годы жизни',
      'Почти взрослый: может принимать большинство решений сам',
      'Формирует идентичность, которая останется на десятилетия',
      'Готов к отъезду из дома — психологически',
      'Оценивает родителей трезво — без идеализации',
      'Строит первые долгосрочные планы',
    ],
    tip: 'Ваш ребёнок скоро уйдёт. Инвестируйте в отношения сейчас — они определят, будет ли он звонить вам из университета. Тепло и уважение сильнее правил и контроля.',
  },
]

const areas = [
  {
    title: 'Учёба и ЕГЭ',
    icon: '📝',
    color: '#A78BFA',
    desc: 'Подготовка к ЕГЭ — марафон, а не спринт. Начинать в 10–11 классе. Главное — не выгореть до экзамена.',
    activities: ['Индивидуальные репетиторы по ключевым предметам', 'Онлайн-платформы: Яндекс.Репетитор, Сириус', 'Режим — 8 часов сна важнее доп. часа занятий', 'Пробные ЕГЭ с 10 класса', 'Паузы и восстановление — не роскошь'],
  },
  {
    title: 'Профориентация',
    icon: '🎯',
    color: '#00C896',
    desc: 'Большинство людей не знают, чего хотят, в 17 лет — и это нормально. Задача: познакомить с реальным миром профессий, а не выбрать за ребёнка.',
    activities: ['Экскурсии на предприятия и в офисы', 'Стажировка или подработка по интересу', 'Профориентационные тесты (как дополнение, не основа)', 'Разговоры с профессионалами разных сфер', 'Пробные курсы в вузах для школьников'],
  },
  {
    title: 'Ментальное здоровье',
    icon: '🧠',
    color: '#FF6584',
    desc: 'Старший подростковый возраст — пик тревожных расстройств и депрессии. Раннее внимание меняет всё.',
    activities: ['Нормализуйте психолога — это ресурс, не слабость', 'Физическая активность ежедневно', 'Ограничение соцсетей вместе — не запрет', 'Сон в приоритете перед учёбой', 'Открытые разговоры о страхах без осуждения'],
  },
  {
    title: 'Финансовая грамотность',
    icon: '💰',
    color: '#FFD93D',
    desc: 'Базовые финансовые навыки должны появиться до 18 лет. Большинство молодых людей начинают взрослую жизнь без этих знаний.',
    activities: ['Карманные деньги с реальным бюджетом', 'Подработка — не для денег, для опыта', 'Открытый разговор о семейном бюджете', 'Что такое кредит, вклад, инвестиции', 'Планирование расходов на месяц'],
  },
  {
    title: 'Подготовка к самостоятельности',
    icon: '🏠',
    color: '#00B4D8',
    desc: 'Университет — первый тест на самостоятельность. Готовьте к нему заранее: бытовые навыки, планирование, ответственность.',
    activities: ['Готовит еду самостоятельно', 'Планирует неделю без напоминаний', 'Ездит по городу без сопровождения', 'Решает бытовые вопросы сам (врач, банк)', 'Пробная поездка без родителей'],
  },
]

const redFlags = [
  { age: '14–15 лет', signs: 'Полный отказ от общения, академический коллапс, признаки депрессии' },
  { age: '15–16 лет', signs: 'Алкоголь или вещества, опасные компании, уходы из дома' },
  { age: '16–17 лет', signs: 'Суицидальные мысли (любые упоминания), полная изоляция, отказ от еды' },
]

const books = [
  { title: 'Подростки. Полное руководство', author: 'Майкл Рейера', tag: 'Для родителей' },
  { title: 'Тревога у подростков', author: 'Линн Лайонс', tag: 'Психология' },
  { title: 'Гибкое сознание', author: 'Кэрол Двек', tag: 'Мышление роста' },
  { title: 'Начни с почему', author: 'Саймон Синек', tag: 'Мотивация' },
  { title: 'Как быть взрослым', author: 'Дэвид Рикхо', tag: 'Зрелость' },
]

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl font-black" style={{ color: accent }}>14–17</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Возраст</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Старший подростковый</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Последние годы перед взрослостью. Ребёнок уже почти не нуждается в управлении — он нуждается в партнёрстве. Ваша роль меняется с воспитателя на наставника и друга.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что происходит с ребёнком</h2>
        <div className="space-y-4">
          {milestones.map((m) => (
            <div key={m.period} className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: m.color + '25', background: m.color + '08' }}>
              <div className="flex flex-col sm:flex-row sm:gap-10">
                <div className="mb-4 sm:mb-0 sm:w-36 flex-none">
                  <span className="text-xl font-black" style={{ color: m.color }}>{m.period}</span>
                </div>
                <div className="flex-1">
                  <ul className="space-y-2 mb-5">
                    {m.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none" style={{ background: m.color }} />{item}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl px-4 py-3 text-sm text-white/60 leading-relaxed" style={{ background: m.color + '12', borderLeft: `3px solid ${m.color}50` }}>
                    <span className="font-semibold" style={{ color: m.color }}>Совет: </span>{m.tip}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что поддерживать</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.map((a) => (
            <div key={a.title} className="rounded-2xl border p-6" style={{ borderColor: a.color + '25', background: a.color + '08' }}>
              <div className="text-3xl mb-3">{a.icon}</div>
              <h3 className="font-bold text-white text-lg mb-2">{a.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed mb-4">{a.desc}</p>
              <ul className="space-y-1.5">
                {a.activities.map((act, i) => (
                  <li key={i} className="text-xs text-white/55 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full flex-none" style={{ background: a.color + '80' }} />{act}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: 'rgba(255,80,80,0.2)', background: 'rgba(255,60,60,0.05)' }}>
          <h2 className="font-bold text-white text-xl mb-2">Тревожные сигналы</h2>
          <p className="text-white/40 text-sm mb-6">Не ждите — при этих признаках нужна профессиональная помощь немедленно.</p>
          <div className="space-y-3">
            {redFlags.map((r) => (
              <div key={r.age} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                <span className="text-xs font-bold tracking-wide text-red-400 sm:w-36 flex-none">{r.age}</span>
                <span className="text-sm text-white/55">{r.signs}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что почитать родителям</h2>
        <div className="flex flex-wrap gap-3">
          {books.map((b) => (
            <div key={b.title} className="rounded-xl border border-white/8 bg-white/4 px-4 py-3">
              <p className="text-xs font-bold text-white/25 tracking-widest uppercase mb-1">{b.tag}</p>
              <p className="text-sm font-semibold text-white/80">{b.title}</p>
              <p className="text-xs text-white/35 mt-0.5">{b.author}</p>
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
