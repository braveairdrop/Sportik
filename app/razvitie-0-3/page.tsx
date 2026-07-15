import Link from 'next/link'
import Logo from '@/components/Logo'

const accent = '#FF6B35'

const milestones = [
  {
    period: '0–3 месяца',
    color: '#FF6B35',
    items: [
      'Фиксирует взгляд на лице, следит за движущимся предметом',
      'Улыбается в ответ на улыбку взрослого (социальная улыбка)',
      'Реагирует на звук — вздрагивает, поворачивает голову',
      'Удерживает голову лёжа на животе (к 3 мес.)',
      'Издаёт первые гласные звуки — гулит',
      'Узнаёт голос и запах мамы',
    ],
    tip: 'Разговаривайте с малышом постоянно, даже во время пеленания. Мозг впитывает речь задолго до того, как ребёнок скажет первое слово.',
  },
  {
    period: '3–6 месяцев',
    color: '#FF8C42',
    items: [
      'Переворачивается со спины на живот',
      'Тянется к игрушкам и захватывает их',
      'Смеётся вслух, визжит от радости',
      'Узнаёт знакомых людей, сторонится чужих',
      'Начинает лепетать — повторяет слоги',
      'Сидит с поддержкой, держит спину',
    ],
    tip: 'Давайте разные по фактуре предметы — мягкие, гладкие, шершавые. Тактильный опыт строит нейронные связи быстрее любых занятий.',
  },
  {
    period: '6–12 месяцев',
    color: '#E040FB',
    items: [
      'Сидит самостоятельно, встаёт у опоры',
      'Ползает (у каждого по-своему — это нормально)',
      'Делает первые шаги (у большинства к 12 мес.)',
      'Понимает слова «нет», «дай», своё имя',
      'Указывает пальцем на интересные объекты',
      'Говорит «мама», «папа», «баба» осмысленно',
    ],
    tip: 'Читайте книги с картинками каждый день. Называйте всё, что видите. К году ребёнок понимает намного больше, чем говорит.',
  },
  {
    period: '1–2 года',
    color: '#00B4D8',
    items: [
      'Ходит уверенно, начинает бегать',
      'Словарный запас 20–50 слов к 2 годам',
      'Понимает двухэтапные инструкции («возьми чашку и дай мне»)',
      'Интересуется другими детьми, но играет рядом — не вместе',
      'Складывает башню из 4–6 кубиков',
      'Показывает части тела, знает «своё»',
    ],
    tip: 'Кризис первого года — ребёнок «отделяется» и начинает протестовать. Это норма. Дайте выбор из двух вариантов — это снижает напряжение.',
  },
  {
    period: '2–3 года',
    color: '#A78BFA',
    items: [
      'Говорит фразами 2–4 слова, активный словарный запас 200–300 слов',
      'Задаёт вопросы: «что это?», «где?», «почему?»',
      'Начинает ролевые игры — кормит куклу, лечит мишку',
      'Умеет ждать очереди и делиться (с трудом, но уже может)',
      'Рисует круги, каракули, начинает рисовать человечков',
      'Одевается сам с минимальной помощью',
    ],
    tip: 'Кризис трёх лет («я сам!»). Не делайте за ребёнка то, что он может сам — пусть медленно, пусть криво. Самостоятельность важнее скорости.',
  },
]

const areas = [
  {
    title: 'Крупная моторика',
    icon: '🤸',
    color: '#FF6B35',
    desc: 'Ползание, ходьба, бег, прыжки. Чем больше свободного движения — тем лучше. Не торопите с ходунками и прыгунками: они замедляют естественное развитие.',
    activities: ['Игры на полу на животе (с 0 мес.)', 'Ходьба по неровным поверхностям', 'Лазание на горку и с горки', 'Игры с мячом', 'Бег по траве и песку'],
  },
  {
    title: 'Мелкая моторика',
    icon: '✋',
    color: '#E040FB',
    desc: 'Развитие пальцев напрямую связано с развитием речи. Мозговые центры, отвечающие за руки и за речь, расположены рядом.',
    activities: ['Пальчиковые игры и потешки', 'Лепка из теста или пластилина', 'Рисование пальцами', 'Сортировка мелких предметов', 'Застёжки, липучки, кнопки'],
  },
  {
    title: 'Речь и язык',
    icon: '💬',
    color: '#00B4D8',
    desc: 'До 3 лет мозг усваивает язык с феноменальной скоростью. Это самое важное время для речевого развития.',
    activities: ['Чтение вслух каждый день', 'Пение простых песен', 'Называние всего вокруг', 'Игры с звукоподражанием', 'Диалоги — задавайте вопросы и ждите ответа'],
  },
  {
    title: 'Когнитивное',
    icon: '🧠',
    color: '#00C896',
    desc: 'Причинно-следственные связи, категории, цвета, счёт — всё это закладывается через игру и повседневную жизнь, не через карточки.',
    activities: ['Сортировщики и вкладыши', 'Игры «что внутри?»', 'Счёт предметов в быту', 'Простые пазлы', 'Опыты с водой, сыпучим, тестом'],
  },
  {
    title: 'Социально-эмоциональное',
    icon: '❤️',
    color: '#A78BFA',
    desc: 'Умение распознавать эмоции, доверие к миру, привязанность к близким — фундамент психического здоровья на всю жизнь.',
    activities: ['Называйте эмоции вслух («ты расстроен»)', 'Книги про чувства', 'Игры с другими детьми', 'Постоянный ответ на плач и запросы', 'Обнимайте и хвалите конкретно'],
  },
]

const redFlags = [
  { age: 'К 3 месяцам', signs: 'Не смотрит на лица, не реагирует на звук, не улыбается' },
  { age: 'К 6 месяцам', signs: 'Не смеётся, не тянется к игрушкам, не гулит' },
  { age: 'К 12 месяцам', signs: 'Не ползает, не стоит с опорой, нет «мама/папа», не указывает пальцем' },
  { age: 'К 18 месяцам', signs: 'Менее 10 слов, не показывает на картинки, нет совместного внимания' },
  { age: 'К 2 годам', signs: 'Нет фраз из 2 слов, регресс в навыках, избегает контакта взглядом' },
  { age: 'К 3 годам', signs: 'Речь непонятна даже близким, не играет с детьми, повторяет слова эхом' },
]

const books = [
  { title: 'Ребёнок и уход за ним', author: 'Бенджамин Спок', tag: 'Классика' },
  { title: 'Тайный язык новорождённых', author: 'Харви Карп', tag: 'Для 0–1' },
  { title: 'Whole-Brain Child', author: 'Д. Сигел, Т. Брайсон', tag: 'Нейронаука' },
  { title: 'Как говорить с детьми', author: 'Фабер, Мазлиш', tag: 'Коммуникация' },
  { title: 'Тихое воспитание', author: 'Мэри Шиди Курчинка', tag: 'Темперамент' },
]

export default function EarlyDevelopmentPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">
          ← Главная
        </Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl font-black" style={{ color: accent }}>0–3</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Возраст</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Раннее развитие</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Первые три года жизни — самый интенсивный период развития мозга. За это время формируется около 80% нейронных связей, которые определят способности и характер ребёнка на десятилетия вперёд.
        </p>
      </section>

      {/* Этапы развития */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что умеет ребёнок</h2>
        <div className="space-y-4">
          {milestones.map((m) => (
            <div key={m.period} className="rounded-2xl border p-6 sm:p-8"
              style={{ borderColor: m.color + '25', background: m.color + '08' }}>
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
                  <div className="rounded-xl px-4 py-3 text-sm text-white/60 leading-relaxed"
                    style={{ background: m.color + '12', borderLeft: `3px solid ${m.color}50` }}>
                    <span className="font-semibold" style={{ color: m.color }}>Совет: </span>{m.tip}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Области развития */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Что и как развивать</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.map((a) => (
            <div key={a.title} className="rounded-2xl border p-6"
              style={{ borderColor: a.color + '25', background: a.color + '08' }}>
              <div className="text-3xl mb-3">{a.icon}</div>
              <h3 className="font-bold text-white text-lg mb-2">{a.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed mb-4">{a.desc}</p>
              <ul className="space-y-1.5">
                {a.activities.map((act, i) => (
                  <li key={i} className="text-xs text-white/55 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full flex-none" style={{ background: a.color + '80' }} />
                    {act}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Когда к специалисту */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: 'rgba(255,80,80,0.2)', background: 'rgba(255,60,60,0.05)' }}>
          <h2 className="font-bold text-white text-xl mb-2">Когда обратиться к специалисту</h2>
          <p className="text-white/40 text-sm mb-6">Это не повод для паники — это повод проконсультироваться с неврологом или логопедом. Чем раньше, тем лучше.</p>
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

      {/* Книги */}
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
