import Link from 'next/link'
import Logo from '@/components/Logo'

const sports = [
  {
    title: 'Футбол',
    href: '/sport/futbol',
    icon: '⚽',
    color: '#00C896',
    desc: 'Методика, упражнения дома, современный подход к детскому футболу',
    tags: ['5–17 лет', 'Командный', 'Техника'],
  },
  {
    title: 'Гимнастика',
    href: '/sport/gimnastika',
    icon: '🤸',
    color: '#E040FB',
    desc: 'Растяжка, координация, основы акробатики',
    tags: ['3–14 лет', 'Гибкость'],
  },
  {
    title: 'Плавание',
    href: '/sport/plavanie',
    icon: '🏊',
    color: '#00B4D8',
    desc: 'Базовые навыки, стили, безопасность на воде',
    tags: ['2–16 лет', 'Здоровье'],
  },
  {
    title: 'Танцы',
    href: '/sport/tantsy',
    icon: '💃',
    color: '#FF6584',
    desc: 'Ритм, координация, разные направления по возрасту',
    tags: ['3–17 лет', 'Творчество'],
  },
  {
    title: 'Боевые искусства',
    href: '/sport/edinoborstva',
    icon: '🥋',
    color: '#FF6B35',
    desc: 'Дисциплина, самооборона, концентрация',
    tags: ['5–17 лет', 'Дисциплина'],
  },
  {
    title: 'Лёгкая атлетика',
    href: '/sport/atletika',
    icon: '🏃',
    color: '#FFD93D',
    desc: 'Бег, прыжки, метание — базовая физподготовка',
    tags: ['6–17 лет', 'Физподготовка'],
  },
  {
    title: 'Хоккей',
    href: '/sport/hokkei',
    icon: '🏒',
    color: '#00B4D8',
    desc: 'Командный дух, катание на коньках и выносливость с раннего возраста',
    tags: ['4–17 лет', 'Командный', 'Лёд'],
  },
  {
    title: 'Теннис',
    href: '/sport/tennis',
    icon: '🎾',
    color: '#A3E635',
    desc: 'Координация, реакция и тактическое мышление — с ракеткой в руке',
    tags: ['4–17 лет', 'Координация'],
  },
  {
    title: 'Велоспорт',
    href: '/sport/velosport',
    icon: '🚴',
    color: '#F97316',
    desc: 'Баланс, выносливость и свобода движения — от первого велосипеда до трека',
    tags: ['3–17 лет', 'Выносливость'],
  },
]

export default function SportPage() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Главная</Link>
        <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-2">Раздел</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">Спорт для детей</h1>
        <p className="text-white/40 text-lg max-w-xl leading-relaxed">
          Выбор вида спорта, методики тренировок и советы для родителей — по возрасту и темпераменту ребёнка.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sports.map(s => s.href ? (
            <Link
              key={s.title}
              href={s.href}
              className="rounded-2xl border p-6 hover:border-opacity-60 hover:scale-[1.01] transition-all group relative overflow-hidden"
              style={{ borderColor: s.color + '30', background: s.color + '08' }}
            >
              <div className="text-4xl mb-3">{s.icon}</div>
              <h2 className="text-xl font-black text-white mb-2">{s.title}</h2>
              <p className="text-white/45 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ background: s.color + '20', color: s.color }}>
                    {t}
                  </span>
                ))}
              </div>
              <span className="absolute bottom-5 right-5 text-xs font-bold tracking-widest uppercase transition-colors" style={{ color: s.color + '80' }}>
                Читать →
              </span>
            </Link>
          ) : (
            <div
              key={s.title}
              className="rounded-2xl border p-6 opacity-40"
              style={{ borderColor: s.color + '20', background: s.color + '05' }}
            >
              <div className="text-4xl mb-3">{s.icon}</div>
              <h2 className="text-xl font-black text-white mb-2">{s.title}</h2>
              <p className="text-white/35 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ background: s.color + '15', color: s.color + 'AA' }}>
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-xs text-white/20 mt-3">Скоро</p>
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
