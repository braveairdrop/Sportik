import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#00C896'

const milestones = [
  {
    period: '10–11 лет',
    color: '#00C896',
    items: [
      'Мыслит абстрактно — понимает метафоры и гипотезы',
      'Способен к самоанализу: «почему я так себя веду»',
      'Дружба становится исключительно важной',
      'Начинает пубертат (у девочек раньше)',
      'Сравнивает себя с идеалами — первые комплексы',
      'Может планировать проект на несколько дней',
    ],
    tip: 'Мнение сверстников становится важнее мнения родителей — это нормально. Не воюйте за авторитет, сохраняйте контакт. Ребёнок должен хотеть к вам прийти, когда плохо.',
  },
  {
    period: '11–12 лет',
    color: '#00A07A',
    items: [
      'Выраженные интересы и увлечения формируются',
      'Способен учиться самостоятельно по видео и книгам',
      'Первые отношения — романтические чувства',
      'Острее чувствует несправедливость',
      'Может брать ответственность за часть домашних дел',
      'Интернет становится основным источником информации',
    ],
    tip: 'Установите медиаграмотность, а не запреты. Обсуждайте то, что ребёнок смотрит — не осуждая. Доверие важнее контроля в этом возрасте.',
  },
  {
    period: '12–14 лет',
    color: '#007860',
    items: [
      'Активный пубертат — перепады настроения, усталость',
      'Формируется идентичность: кто я, к какой группе принадлежу',
      'Риск-поведение — хочет пробовать новое, в том числе запретное',
      'Способен к глубокому обсуждению этики и морали',
      'Начинает осознавать будущее и карьеру',
      'Нуждается в личном пространстве и уважении границ',
    ],
    tip: 'Подростки не отдаляются — они взрослеют. Сохраняйте ритуалы: ужин вместе, поездки, совместные интересы. Мелкие регулярные контакты важнее редких «серьёзных разговоров».',
  },
]

const areas = [
  {
    title: 'Учёба и мотивация',
    icon: '📖',
    color: '#00C896',
    desc: 'Внешняя мотивация («получишь пятёрку — куплю телефон») разрушает внутреннюю. Задача — помочь найти смысл в учёбе.',
    activities: ['Связывайте предметы с реальными интересами', 'Курсы по интересным темам онлайн', 'Олимпиады — не ради победы, ради вызова', 'Помогите найти область, где ребёнок лучший', 'Не спасайте от плохих оценок — пусть почувствует последствия'],
  },
  {
    title: 'Спорт и здоровье',
    icon: '💪',
    color: '#FF6B35',
    desc: 'Физическая активность снижает тревогу и депрессию в подростковом возрасте лучше любых таблеток. Это медицинский факт.',
    activities: ['Командный спорт — социализация + физнагрузка', 'Тренажёрный зал с 13–14 лет (с тренером)', 'Бег, велосипед, плавание — по желанию', 'Туризм и активный отдых с семьёй', 'Следите за сном — 9–10 часов критично важны'],
  },
  {
    title: 'Цифровой мир',
    icon: '📱',
    color: '#00B4D8',
    desc: 'Запреты не работают. Медиаграмотность, правила и разговоры о том, что происходит онлайн — работают.',
    activities: ['Обсуждайте ролевые модели в соцсетях', 'Объясните алгоритмы и манипуляции', 'Совместный просмотр YouTube и обсуждение', 'Правила гаджетов — не часов, а ситуаций', 'Программирование как творчество'],
  },
  {
    title: 'Эмоциональный интеллект',
    icon: '🧩',
    color: '#A78BFA',
    desc: 'Мозг подростка буквально перестраивается. Эмоциональные бури — не каприз, а нейробиология. Помогайте называть и регулировать.',
    activities: ['Не обесценивайте чувства («это ерунда»)', 'Учите дыхательным техникам в спокойный момент', 'Дневник или заметки — слова вместо взрывов', 'Психолог — нормально и круто', 'Фильмы и книги с обсуждением персонажей'],
  },
  {
    title: 'Первые шаги к взрослости',
    icon: '🚀',
    color: '#FFD93D',
    desc: 'Ответственность за малые дела сейчас формирует уверенного взрослого через 10 лет. Давайте больше, чем кажется нормальным.',
    activities: ['Подработка или волонтёрство', 'Самостоятельное планирование дня', 'Открытый разговор о деньгах и бюджете', 'Путешествие с другом без родителей', 'Выбор кружков и занятий полностью на ребёнке'],
  },
]

const redFlags = [
  { age: '10–12 лет', signs: 'Резкое падение успеваемости, полное отчуждение от семьи' },
  { age: '12–14 лет', signs: 'Самоповреждения, разговоры о бессмысленности жизни, отказ от еды' },
  { age: 'Любой возраст', signs: 'Смена компании на старших детей с риск-поведением, пропажи из дома' },
]

const books = [
  { title: 'Переходный возраст', author: 'Лоуренс Стейнберг', tag: 'Нейронаука' },
  { title: 'Выжить в семье подростка', author: 'Карен Дж. Бос', tag: 'Для родителей' },
  { title: 'Дети и экраны', author: 'Ари Браун', tag: 'Цифровой мир' },
  { title: 'Самооценка у подростков', author: 'Натаниэль Бранден', tag: 'Психология' },
]

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl font-black" style={{ color: accent }}>10–14</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Возраст</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Подростковый период</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Пубертат — один из самых сложных периодов для всей семьи. Мозг подростка буквально перестраивается. Понять этот процесс значит перестать воевать и начать помогать.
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
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что и как поддерживать</h2>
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
          <p className="text-white/40 text-sm mb-6">При этих признаках — не ждите, обратитесь к психологу или подростковому психиатру.</p>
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
