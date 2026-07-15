import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#E040FB'

const milestones = [
  {
    period: '3–4 года',
    color: '#E040FB',
    items: [
      'Говорит развёрнутыми предложениями, рассказывает истории',
      'Знает имя, фамилию, возраст, пол',
      'Считает до 10, знает основные цвета и формы',
      'Одевается и раздевается самостоятельно',
      'Рисует человечков с головой, туловищем, руками',
      'Играет в ролевые игры с другими детьми',
    ],
    tip: 'Кризис трёх лет продолжается. Дайте ребёнку больше контроля над мелкими решениями — что надеть, что поесть на завтрак. Это снижает протест и строит самостоятельность.',
  },
  {
    period: '4–5 лет',
    color: '#C030D0',
    items: [
      'Считает до 20, начинает складывать простые числа',
      'Различает правую и левую руку (с ошибками)',
      'Пишет печатные буквы, своё имя',
      'Понимает понятия «вчера», «сегодня», «завтра»',
      'Прыгает на одной ноге, ловит мяч двумя руками',
      'Задаёт вопросы «почему» и «как» непрерывно',
    ],
    tip: 'Возраст «почему». Отвечайте честно, даже если не знаете — говорите «давай узнаем вместе». Это учит искать информацию, а не бояться незнания.',
  },
  {
    period: '5–6 лет',
    color: '#A020B8',
    items: [
      'Готов к школе: сидит сосредоточенно 20–30 минут',
      'Читает простые слова или слоги (при обучении)',
      'Понимает правила игр и следует им',
      'Имеет лучшего друга, дружит избирательно',
      'Контролирует эмоции лучше — реже истерики',
      'Пишет буквы, рисует детализированные рисунки',
    ],
    tip: 'Не торопите со школой раньше 7 лет, если ребёнок эмоционально не готов. Академические навыки можно догнать за месяц, а незрелость нервной системы — нет.',
  },
]

const areas = [
  {
    title: 'Речь и общение',
    icon: '💬',
    color: '#E040FB',
    desc: 'К 5 годам ребёнок должен говорить так, чтобы его понимали все — не только родители. Речь становится инструментом мышления.',
    activities: ['Читайте вслух каждый день — книги чуть сложнее уровня', 'Пересказывайте мультфильмы и истории', 'Учите стихи — тренирует память и ритм', 'Играйте в словесные игры: ассоциации, рифмы', 'Посещение театра и кукольных спектаклей'],
  },
  {
    title: 'Математическое мышление',
    icon: '🔢',
    color: '#00B4D8',
    desc: 'В этом возрасте математика — не цифры, а логика и порядок. Счёт в быту эффективнее любых карточек.',
    activities: ['Считайте ступеньки, машины, ложки', 'Игры с сортировкой и классификацией', 'Настольные игры с кубиком и ходами', 'Готовка вместе — отмеряйте, делите', 'Пазлы от 30 до 100 деталей'],
  },
  {
    title: 'Моторика и тело',
    icon: '🤸',
    color: '#FF6B35',
    desc: 'Дошкольный возраст — золотое время для развития координации. Всё, что освоено до 6 лет, останется на всю жизнь.',
    activities: ['Велосипед без педалей → с педалями', 'Плавание — лучший навык для здоровья', 'Ритмика или танцы — любой формат', 'Лазалки, верёвочные парки, горки', 'Лепка, аппликация, ножницы'],
  },
  {
    title: 'Эмоции и социализация',
    icon: '❤️',
    color: '#FF6584',
    desc: 'Умение дружить, делиться, решать конфликты — всё это закладывается именно сейчас через игру с ровесниками.',
    activities: ['Не решайте конфликты за ребёнка — помогайте найти решение', 'Называйте эмоции: «ты злишься потому что...»', 'Книги про дружбу и чувства', 'Совместные игры с правилами', 'Разрешайте проигрывать без утешений'],
  },
  {
    title: 'Подготовка к школе',
    icon: '📚',
    color: '#00C896',
    desc: 'Готовность к школе — это не умение читать, а способность слушать, сидеть и взаимодействовать в группе.',
    activities: ['Занятия в малых группах (кружки)', 'Настольные игры с правилами', 'Рисование и штриховка — рука к письму', 'Режим дня — привычка вставать и ложиться', 'Чтение — хотя бы 10 минут в день'],
  },
]

const redFlags = [
  { age: 'К 3 годам', signs: 'Речь непонятна чужим, нет ролевых игр, не играет с детьми' },
  { age: 'К 4 годам', signs: 'Заикание, не задаёт вопросы, не знает своё имя и возраст' },
  { age: 'К 5 годам', signs: 'Не держит карандаш, не слушает инструкции из 3 шагов' },
  { age: 'К 6 годам', signs: 'Не может сосредоточиться 10 минут, агрессия в играх с детьми' },
]

const books = [
  { title: 'Не упустите своих детей', author: 'Гордон Ньюфелд', tag: 'Привязанность' },
  { title: 'Игра', author: 'Стюарт Браун', tag: 'Важность игры' },
  { title: 'Позитивная дисциплина', author: 'Джейн Нельсен', tag: 'Поведение' },
  { title: 'Как разговаривать с маленькими детьми', author: 'Фабер, Мазлиш', tag: 'Коммуникация' },
]

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl font-black" style={{ color: accent }}>3–6</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Возраст</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Дошкольный период</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Время бурной фантазии, бесконечных «почему» и формирования характера. Дошкольный возраст закладывает умение учиться, дружить и справляться с трудностями.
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
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none" style={{ background: m.color }} />
                        {item}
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
          <p className="text-white/40 text-sm mb-6">Ранняя диагностика — ранняя помощь. Лучше проверить и убедиться, что всё в норме.</p>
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
