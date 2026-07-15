import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#00B4D8'

const milestones = [
  {
    period: '6–7 лет',
    color: '#00B4D8',
    items: [
      'Читает простые тексты, пишет печатными буквами',
      'Считает до 100, складывает и вычитает в пределах 20',
      'Понимает правила и следует им в играх',
      'Различает реальность и вымысел',
      'Имеет лучших друзей, важно их мнение',
      'Теряет первые молочные зубы',
    ],
    tip: 'Первый класс — стресс для большинства детей. Не нагружайте дополнительными кружками первые 2–3 месяца. Дайте адаптироваться к школьному ритму.',
  },
  {
    period: '7–8 лет',
    color: '#0090B0',
    items: [
      'Читает бегло, с выражением и пониманием',
      'Умножение и деление — начало',
      'Может организовать себя: собрать портфель, сделать уроки',
      'Понимает причинно-следственные связи на уровне рассказа',
      'Активно сравнивает себя с другими детьми',
      'Интересуется коллекционированием, правилами и рекордами',
    ],
    tip: 'Помогайте с уроками вопросами, а не ответами. «Что ты уже знаешь про это?» сильнее, чем объяснение с нуля — развивает самостоятельное мышление.',
  },
  {
    period: '8–10 лет',
    color: '#006888',
    items: [
      'Читает для удовольствия, любит серии книг',
      'Решает задачи в несколько действий',
      'Планирует наперёд — понимает последствия',
      'Может работать в группе, распределять роли',
      'Дружба становится глубже, появляются «тайны»',
      'Спорит аргументами, а не криком',
    ],
    tip: 'Возраст правил и справедливости. «Это нечестно!» — нормально. Объясняйте правила и причины запретов. Дети этого возраста нуждаются в логике, не в авторитете.',
  },
]

const areas = [
  {
    title: 'Учёба и мышление',
    icon: '🧠',
    color: '#00B4D8',
    desc: 'Главный навык этого периода — учиться учиться. Как работать с текстом, как запоминать, как справляться с трудным заданием.',
    activities: ['Чтение книг по интересам ребёнка', 'Логические задачи и головоломки', 'Ментальные карты для подготовки к урокам', 'Шахматы или стратегические игры', 'Дебаты и обсуждение прочитанного'],
  },
  {
    title: 'Спорт и движение',
    icon: '⚽',
    color: '#FF6B35',
    desc: 'Лучший возраст для командных видов спорта. Ребёнок способен понять тактику, принять роль и работать на общий результат.',
    activities: ['Командные виды: футбол, баскетбол, волейбол', 'Плавание — базовый жизненный навык', 'Единоборства — дисциплина и уверенность', 'Велосипед и самокат в парке', 'Туристические походы с семьёй'],
  },
  {
    title: 'Творчество',
    icon: '🎨',
    color: '#E040FB',
    desc: 'Дети этого возраста критичны к себе — «не получается». Важно сохранить радость от творчества, не превращая его в урок.',
    activities: ['Рисование — без оценок, для удовольствия', 'Лего и конструирование', 'Музыкальный инструмент (6–8 лет — идеально начинать)', 'Театральная студия или кружок', 'Программирование для детей (Scratch)'],
  },
  {
    title: 'Самостоятельность',
    icon: '🎒',
    color: '#00C896',
    desc: 'К 10 годам ребёнок должен уметь позаботиться о себе в бытовых вещах. Это строит уверенность сильнее любой похвалы.',
    activities: ['Собирает портфель сам', 'Отвечает за домашние обязанности', 'Разогревает еду, делает простые блюда', 'Планирует своё время с подсказкой', 'Карманные деньги и первый бюджет'],
  },
  {
    title: 'Эмоции и отношения',
    icon: '🤝',
    color: '#A78BFA',
    desc: 'Дружба в этом возрасте — серьёзное дело. Конфликты с одноклассниками могут влиять на учёбу и настроение сильнее, чем оценки.',
    activities: ['Обсуждайте школьные события за ужином', 'Не обесценивайте детские конфликты', 'Учите просить о помощи и говорить «нет»', 'Книги о дружбе и школьной жизни', 'Совместный досуг с друзьями дома'],
  },
]

const redFlags = [
  { age: 'К 7 годам', signs: 'Не читает слоги, не считает до 20, отказывается идти в школу' },
  { age: 'К 8 годам', signs: 'Не может сосредоточиться на уроке, очень медленное письмо' },
  { age: 'К 9–10 годам', signs: 'Нет друзей, замкнутость, резкие перепады настроения' },
]

const books = [
  { title: 'Дети и деньги', author: 'Карл Е. Пилемер', tag: 'Финансы' },
  { title: 'Мой ребёнок — интроверт', author: 'Марти Лейни', tag: 'Темперамент' },
  { title: 'Выученная оптимизм', author: 'Мартин Селигман', tag: 'Психология' },
  { title: 'Осознанное воспитание', author: 'Шефали Тсабари', tag: 'Отношения' },
]

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl font-black" style={{ color: accent }}>6–10</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Возраст</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Младшая школа</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Школьные годы — время, когда ребёнок учится учиться. Здесь формируются привычки, отношение к знаниям и умение дружить. Родительская поддержка важна, но свобода — не менее важна.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что умеет ребёнок</h2>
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
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что и как развивать</h2>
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
          <h2 className="font-bold text-white text-xl mb-2">Когда обратиться к специалисту</h2>
          <p className="text-white/40 text-sm mb-6">Дислексия, СДВГ и тревожность хорошо поддаются коррекции в этом возрасте при ранней диагностике.</p>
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
