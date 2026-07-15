'use client'

import { useState } from 'react'
import Link from 'next/link'

const TABS = ['Новичкам', 'Опытным'] as const
type Tab = typeof TABS[number]

const beginner = {
  intro: 'Взрослый любительский футбол — это не детский кружок и не профессиональный клуб. Это мини-футбол в спортзале, 7×7 на улице или полноценный 11×11 на выходных. Порог входа низкий: нужны бутсы, форма и желание.',
  steps: [
    { title: 'Первый месяц — техника без мяча', desc: 'Прежде всего — общефизическая база: бег, смена направления, прыжки. Без этого мяч бесполезен. Занимайтесь 2–3 раза в неделю. Хотя бы один раз — с мячом у стены: принятие и контроль.' },
    { title: 'Выбор формата', desc: 'Мини-футбол (5×5) — идеальный старт: меньше поле, больше касаний мяча. 7×7 — промежуточный вариант. 11×11 — для тех, кто хочет полного опыта, но потребует лучшей физической подготовки.' },
    { title: 'Первые три месяца', desc: 'Сосредоточьтесь на одном: первое касание. 80% проблем новичков — плохой приём мяча. Тренируйте его у стены ежедневно по 10–15 минут. Остальное придёт.' },
    { title: 'Позиция по умолчанию', desc: 'Начните с позиции опорного полузащитника или защитника — меньше острых ситуаций, больше касаний, лучше видите всё поле. Не рвитесь в нападение до наработки техники.' },
  ],
  mistakes: [
    { icon: '❌', title: 'Играть через боль', desc: 'Растяжение, которое «терпимо», превращается в разрыв. Малейшая острая боль — стоп, лёд, врач.' },
    { icon: '❌', title: 'Играть каждый день', desc: 'Мышцы растут и адаптируются в покое. 2–3 тренировки в неделю на старте — оптимум. Больше — риск перегрузки.' },
    { icon: '❌', title: 'Пропускать разминку', desc: 'Взрослые мышцы холоднее и жёстче детских. 10 минут динамической разминки обязательно перед любой игрой.' },
    { icon: '❌', title: 'Игнорировать пас', desc: 'Новички держат мяч слишком долго. Играйте в одно-два касания — это сделает вас лучшим партнёром и научит читать игру.' },
  ],
  gear: [
    { item: 'Бутсы или футзалки', note: 'Для зала — футзалки (резиновая подошва). Для травы — литые шипы или AG-бутсы. Не ходите в кроссовках — скользко и травматично.' },
    { item: 'Щитки', note: 'Обязательны в любительских лигах. Защищают от случайных ударов, которых достаточно в любой игре.' },
    { item: 'Компрессионные гетры', note: 'Снижают усталость икроножных мышц и поддерживают голеностоп.' },
  ],
  whoFits: [
    { title: 'Любители командного духа', desc: 'Футбол — самый социальный вид спорта. Любительские команды часто превращаются в долгосрочные компании с выездами и традициями.' },
    { title: 'Люди с избыточным весом', desc: '90-минутная игра — 700–1000 ккал. Интервальный характер нагрузки ускоряет метаболизм лучше равномерного бега.' },
    { title: 'Офисные работники', desc: 'Компенсирует сидячий образ жизни: проработка всего тела, кардионагрузка, социальный контакт — три проблемы за одну тренировку.' },
  ],
  whoNot: [
    { title: 'Острые проблемы с коленями', desc: 'Разрывы мениска, нестабильность ПКС — абсолютное противопоказание без операции и реабилитации. Рецидив гарантирован.' },
    { title: 'Неконтролируемая гипертония', desc: 'Интенсивные рывки резко повышают давление. Перед началом — ЭКГ и консультация терапевта.' },
    { title: 'Острый период остеохондроза', desc: 'Резкие повороты и ускорения провоцируют обострение. В ремиссии — возможно с ограничениями.' },
  ],
}

const experienced = {
  periodization: [
    { phase: 'Межсезонье (8–12 нед)', color: '#00C896', items: ['ОФП: бег, силовые, плиометрика', 'Высокий объём низкой интенсивности', 'Работа над слабыми местами техники', 'Начало тактических наработок'] },
    { phase: 'Предсезонье (4–6 нед)', color: '#FFA040', items: ['Снижение объёма, рост интенсивности', 'Тактические схемы и взаимодействия', 'Контрольные матчи', 'Коррекция состава команды'] },
    { phase: 'Сезон', color: '#00E5FF', items: ['Поддержание формы, не набор', '1–2 тренировки в неделю + матч', 'Приоритет восстановления', 'Видеоанализ матчей'] },
    { phase: 'Восстановительный (2–4 нед)', color: '#A78BFA', items: ['Активный отдых: плавание, велосипед', 'Минимум футбольной работы', 'Физиотерапия, массаж', 'Психологический перезапуск'] },
  ],
  advanced: [
    { title: 'Игра без мяча', desc: 'Профессионалы без мяча 85–90% времени матча. Открывание, перекрытие линий паса, создание зон — отработайте в видеоанализе и на тактических тренировках.' },
    { title: 'Высокий прессинг', desc: 'Встречай соперника в высокой точке, компактная линия обороны, спровоцированные ошибки. Требует отличной физики и синхронизации всей команды.' },
    { title: 'Переходные фазы', desc: 'Самые голевые ситуации рождаются в 3–5 секунд после смены владения. Тренируйте переходы: из обороны в атаку и обратно с максимальной скоростью реакции.' },
    { title: 'Стандартные положения', desc: 'На любительском уровне до 30% голов — со стандартов. Отработайте 3–4 угловых комбинации и 2–3 варианта штрафного — конкурентное преимущество.' },
  ],
  recovery: [
    { label: '24 ч после игры', note: 'Восполнение углеводов в первые 30 минут, лёгкий белок, гидратация. Избегать алкоголя — замедляет синтез гликогена на 30–40%.' },
    { label: 'Активное восстановление', note: '20–30 мин плавания или езды на велосипеде на низком пульсе (ЧСС 100–120) на следующий день ускоряет вывод лактата.' },
    { label: 'Сон 8–9 часов', note: 'Пик секреции гормона роста в ночных фазах медленного сна. Хронический недосып = постоянная субмаксимальная форма.' },
    { label: 'Компрессионная одежда', note: 'Сон в компрессионных носках после матча снижает отёк и крепатуру по данным нескольких клинических испытаний.' },
  ],
}

export default function AdultFutbolPage() {
  const [tab, setTab] = useState<Tab>('Новичкам')

  return (
    <div className="min-h-screen">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/adult" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Взрослый спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">⚽</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Взрослый спорт · База знаний</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Футбол</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          От первого удара по мячу до тактического анализа — полное руководство для взрослых игроков любого уровня.
        </p>
      </section>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex gap-2 p-1 rounded-2xl border border-white/8 w-fit" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-6 py-2 rounded-xl text-sm font-bold transition-all"
              style={{
                background: tab === t ? 'rgba(255,160,64,0.18)' : 'transparent',
                color: tab === t ? '#FFA040' : 'rgba(255,255,255,0.45)',
                border: tab === t ? '1px solid rgba(255,160,64,0.3)' : '1px solid transparent',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'Новичкам' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {/* Intro */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,160,64,0.06)' }}>
            <p className="text-white/70 leading-relaxed text-base">{beginner.intro}</p>
          </div>

          {/* Steps */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">С чего начать</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {beginner.steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black" style={{ background: 'rgba(255,160,64,0.2)', color: '#FFA040' }}>{i + 1}</span>
                    <p className="font-bold text-white text-sm">{s.title}</p>
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mistakes */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Типичные ошибки новичков</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {beginner.mistakes.map(m => (
                <div key={m.title} className="rounded-2xl border border-red-500/12 p-5" style={{ background: 'rgba(255,40,40,0.04)' }}>
                  <p className="text-sm font-bold text-white mb-2">{m.icon} {m.title}</p>
                  <p className="text-xs text-white/45 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Gear */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Базовая экипировка</h2>
            <div className="space-y-3">
              {beginner.gear.map(g => (
                <div key={g.item} className="flex gap-4 rounded-xl border border-white/8 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span className="mt-1 w-2 h-2 rounded-full flex-none" style={{ background: '#FFA040' }} />
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{g.item}</p>
                    <p className="text-xs text-white/45">{g.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Who fits / not */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border p-5" style={{ borderColor: 'rgba(255,160,64,0.2)', background: 'rgba(255,160,64,0.05)' }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#FFA040' }}>✓ Кому подходит</p>
              <div className="space-y-4">
                {beginner.whoFits.map(w => (
                  <div key={w.title}>
                    <p className="text-sm font-semibold text-white mb-1">{w.title}</p>
                    <p className="text-xs text-white/45 leading-relaxed">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-red-500/15 p-5" style={{ background: 'rgba(255,40,40,0.04)' }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-4 text-red-400/70">✗ Противопоказания</p>
              <div className="space-y-4">
                {beginner.whoNot.map(w => (
                  <div key={w.title}>
                    <p className="text-sm font-semibold text-white mb-1">{w.title}</p>
                    <p className="text-xs text-white/45 leading-relaxed">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'Опытным' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {/* Periodization */}
          <div>
            <h2 className="text-xl font-black text-white mb-2">Периодизация сезона</h2>
            <p className="text-white/45 text-sm mb-6">Структура годового цикла для любительской команды</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {experienced.periodization.map(p => (
                <div key={p.phase} className="rounded-2xl border p-5" style={{ borderColor: p.color + '25', background: p.color + '07' }}>
                  <p className="text-sm font-black mb-3" style={{ color: p.color }}>{p.phase}</p>
                  <ul className="space-y-1.5">
                    {p.items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-xs text-white/60">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-none" style={{ background: p.color + '80' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced tactics */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Продвинутые тактические концепции</h2>
            <div className="space-y-4">
              {experienced.advanced.map(a => (
                <div key={a.title} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="text-sm font-bold text-white mb-2">{a.title}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recovery */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Восстановление после матча</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {experienced.recovery.map(r => (
                <div key={r.label} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#FFA040' }}>{r.label}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Plateau tips */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <h2 className="text-lg font-black text-white mb-4">Если прогресс остановился</h2>
            <div className="space-y-3 text-sm text-white/60 leading-relaxed">
              <p>➤ <strong className="text-white">Видеоанализ</strong> — снимите свою игру на телефон и разберите 2–3 эпизода с тренером или опытным партнёром. 90% игроков не видят своих ошибок без видео.</p>
              <p>➤ <strong className="text-white">Смените позицию</strong> — месяц на другой позиции даёт новый игровой опыт и неожиданно улучшает игру на привычной.</p>
              <p>➤ <strong className="text-white">Индивидуальная работа</strong> — 15 минут с мячом перед командной тренировкой: слабая нога, прострелы, первое касание под прессингом.</p>
              <p>➤ <strong className="text-white">Поднимите уровень</strong> — играйте с командами на ступень выше. Принудительное ускорение мышления ломает плато быстрее любых упражнений.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
