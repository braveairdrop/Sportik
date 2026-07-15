'use client'

import { useState } from 'react'
import Link from 'next/link'

const TABS = ['Новичкам', 'Опытным'] as const
type Tab = typeof TABS[number]

const disciplines = [
  {
    name: 'Бег и марафон',
    icon: '🏃',
    color: '#FFA040',
    whoFits: [
      { title: 'Абсолютно все начинающие', desc: 'Бег — наиболее доступная форма циклического спорта. Не нужно оборудование, залы и расписание. Начать можно буквально сегодня.' },
      { title: 'Люди с избыточным весом', desc: 'Начните с ходьбы. Программа Couch to 5K за 9 недель переводит человека с нулевого уровня к пробежке 5 км без остановок — при условии регулярности.' },
      { title: 'Стремящиеся к медитативному эффекту', desc: '"Раннерс хай" — реальный физиологический эффект. Через 20–30 минут непрерывного бега мозг выделяет эндорфины и эндоканнабиноиды. Это одна из причин зависимости от бега.' },
    ],
    whoNot: [
      { title: 'Выраженный артроз коленных суставов', desc: 'Ударная нагрузка при беге — 2–3 веса тела на сустав при каждом шаге. При значительном артрозе замените бег плаванием или велосипедом.' },
      { title: 'Плоскостопие без коррекции', desc: 'Бег с плоскостопием без ортопедических стелек ведёт к каскаду проблем: голеностоп, колено, поясница. Сначала подиатр, потом кроссовки.' },
    ],
  },
  {
    name: 'Велосипед',
    icon: '🚴',
    color: '#00C896',
    whoFits: [
      { title: 'Люди с проблемами суставов', desc: 'Велосипед — нагрузка без ударного компонента. Показан при начальном/умеренном артрозе коленей, голеностопа, тазобедренного сустава как основная кардионагрузка.' },
      { title: 'Реабилитирующиеся после травм', desc: 'Стационарный велотренажёр — стандартный инструмент послеоперационной реабилитации коленного и тазобедренного суставов благодаря регулируемой нагрузке.' },
      { title: 'Ценящие скорость прогресса', desc: 'Велосипедная форма растёт быстрее беговой. Уже через 4–6 недель регулярных тренировок заметный прирост скорости и выносливости.' },
    ],
    whoNot: [
      { title: 'Проблемы с поясничным отделом (грыжи)', desc: 'Агрессивная посадка на шоссейном велосипеде сгибает поясницу под нагрузкой. Подойдёт гибридный или MTB с более вертикальной посадкой.' },
      { title: 'Онемение промежности, простатит', desc: 'Давление стандартного седла нарушает кровообращение. Решение: специальное ортопедическое седло с вырезом или тренажёр вместо шоссейника.' },
    ],
  },
  {
    name: 'Плавание',
    icon: '🏊',
    color: '#00E5FF',
    whoFits: [
      { title: 'Все и каждый', desc: 'Плавание — единственный массовый вид спорта практически без абсолютных медицинских противопоказаний. Нагрузка на суставы — минимальная, кардионагрузка — максимальная.' },
      { title: 'Люди с заболеваниями позвоночника', desc: 'Горизонтальное положение снимает осевую нагрузку. Плавание на спине при грыжах — часто рекомендуемое врачами упражнение.' },
      { title: 'Люди с высоким давлением', desc: 'Гидростатическое давление воды помогает венозному оттоку. Плавание снижает АД эффективнее, чем большинство наземных кардио.' },
    ],
    whoNot: [
      { title: 'Кожные заболевания в острой фазе', desc: 'Открытые раны, экзема в обострении, грибковые поражения — риск инфицирования и заражения других.' },
      { title: 'Средний отит', desc: 'Вода в ухе при перфорации барабанной перепонки — прямой путь инфекции.' },
    ],
  },
  {
    name: 'Триатлон',
    icon: '🏅',
    color: '#A78BFA',
    whoFits: [
      { title: 'Бывшие спортсмены в 35–50 лет', desc: 'Триатлон — главная "вторая карьера" бывших спортсменов. Разнообразие предотвращает перегрузку суставов, сохраняет высокий уровень физической формы.' },
      { title: 'Перфекционисты и системные люди', desc: 'Тренировочный план по трём дисциплинам требует детального планирования и самодисциплины. Для тех, кому нравится процесс так же, как результат.' },
      { title: 'Люди с ресурсами', desc: 'Качественный шоссейник, гидрокостюм, беговые часы, бассейн — триатлон недёшев. Это надо учитывать при планировании.' },
    ],
    whoNot: [
      { title: 'Новички без базы хотя бы в одной дисциплине', desc: 'Начните с одной дисциплины (бег или плавание), затем переходите к триатлону. Попытка освоить три одновременно без базы — путь к травмам и выгоранию.' },
    ],
  },
]

const advanced = {
  zones: [
    { zone: 'Зона 1', pct: '50–60% ЧСС макс', name: 'Восстановительная', desc: 'Активное восстановление. Используйте после интенсивных тренировок.' },
    { zone: 'Зона 2', pct: '60–70% ЧСС макс', name: 'Аэробная база', desc: 'Ключевая зона для роста выносливости. 80% тренировочного объёма должно быть здесь.' },
    { zone: 'Зона 3', pct: '70–80% ЧСС макс', name: 'Аэробный порог', desc: 'Умеренная интенсивность. Марафонский темп. Повышает лактатный порог.' },
    { zone: 'Зона 4', pct: '80–90% ЧСС макс', name: 'Анаэробный порог', desc: 'Интервальные тренировки. Максимальный стресс для адаптации. Не злоупотреблять.' },
    { zone: 'Зона 5', pct: '90–100% ЧСС макс', name: 'Максимальная', desc: 'Спринты и VO2max. Очень коротко. Только в пиковых мезоциклах.' },
  ],
  plans: [
    {
      name: 'Программа «10K за 10 недель»',
      color: '#FFA040',
      weeks: [
        'Нед 1–3: 3 пробежки/нед по 20–30 мин в Зоне 2',
        'Нед 4–6: одна длинная пробежка 40–50 мин + два коротких',
        'Нед 7–8: добавляем интервальную (4×5 мин в Зоне 4)',
        'Нед 9: снижение объёма на 40%, поддержание интенсивности',
        'Нед 10: забег',
      ],
    },
    {
      name: 'Велосипедный ФТП-блок (8 нед)',
      color: '#00C896',
      weeks: [
        'ФТП-тест в начале: 20-минутный тест, умножить результат на 0.95',
        'Нед 1–2: длинные сессии в Зоне 2 (2–3 ч), 3 раза в нед',
        'Нед 3–4: добавить 2×20 мин в Зоне 3 (sweet spot)',
        'Нед 5–6: интервалы 4×8 мин в Зоне 4',
        'Нед 7: активный отдых',
        'Нед 8: повторный ФТП-тест — прирост обычно 8–15%',
      ],
    },
  ],
  nutrition: [
    { label: 'До нагрузки', note: 'За 2–3 ч: сложные углеводы + умеренный белок (овсянка, рис, гречка). За 30–45 мин: быстрый углевод — банан, изотоник.' },
    { label: 'Во время (>60 мин)', note: '30–60 г углеводов в час: гели, изотоники, финики. Вода каждые 15–20 мин — не ждите жажды.' },
    { label: 'После нагрузки', note: '0.3 г/кг белка + 1–1.2 г/кг углеводов в первые 30–45 мин. Ускоряет ресинтез гликогена на 50% по сравнению с поздним приёмом.' },
    { label: 'Гидратация', note: '500–700 мл/ч в умеренном темпе, до 1 л/ч в жару. Взвешивайтесь до/после: каждые -0.5 кг веса = потеря 500 мл жидкости.' },
  ],
}

export default function AdultVelosportPage() {
  const [tab, setTab] = useState<Tab>('Новичкам')

  return (
    <div className="min-h-screen">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/adult" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Взрослый спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">🚴</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Взрослый спорт · База знаний</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Циклический спорт</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Бег, велосипед, плавание, триатлон — кому подходит каждая дисциплина и как тренироваться правильно.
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
                background: tab === t ? 'rgba(0,229,255,0.15)' : 'transparent',
                color: tab === t ? '#00E5FF' : 'rgba(255,255,255,0.45)',
                border: tab === t ? '1px solid rgba(0,229,255,0.25)' : '1px solid transparent',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'Новичкам' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {disciplines.map(d => (
            <div key={d.name}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl">{d.icon}</span>
                <h2 className="text-xl font-black text-white">{d.name}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border p-5" style={{ borderColor: d.color + '25', background: d.color + '06' }}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: d.color }}>✓ Кому подходит</p>
                  <div className="space-y-4">
                    {d.whoFits.map(w => (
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
                    {d.whoNot.map(w => (
                      <div key={w.title}>
                        <p className="text-sm font-semibold text-white mb-1">{w.title}</p>
                        <p className="text-xs text-white/45 leading-relaxed">{w.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Опытным' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {/* Heart rate zones */}
          <div>
            <h2 className="text-xl font-black text-white mb-2">Пульсовые зоны</h2>
            <p className="text-white/45 text-sm mb-5">Основа структурированных тренировок. Рассчитайте макс. ЧСС: 220 − возраст (грубо) или лакто-тест (точно).</p>
            <div className="space-y-2">
              {advanced.zones.map(z => (
                <div key={z.zone} className="flex gap-4 items-start rounded-xl border border-white/8 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="w-24 flex-none">
                    <p className="text-xs font-black text-white">{z.zone}</p>
                    <p className="text-xs text-white/35">{z.pct}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{z.name}</p>
                    <p className="text-xs text-white/45">{z.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training blocks */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Готовые тренировочные блоки</h2>
            <div className="space-y-6">
              {advanced.plans.map(p => (
                <div key={p.name} className="rounded-2xl border p-6" style={{ borderColor: p.color + '25', background: p.color + '06' }}>
                  <p className="text-base font-black mb-4" style={{ color: p.color }}>{p.name}</p>
                  <ol className="space-y-2">
                    {p.weeks.map((w, i) => (
                      <li key={i} className="flex gap-3 text-sm text-white/60">
                        <span className="flex-none font-bold" style={{ color: p.color + 'aa' }}>{i + 1}.</span>
                        {w}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Питание в циклическом спорте</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {advanced.nutrition.map(n => (
                <div key={n.label} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#00E5FF' }}>{n.label}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{n.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Plateau breaking */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <h2 className="text-lg font-black text-white mb-4">Преодоление плато</h2>
            <div className="space-y-3 text-sm text-white/60 leading-relaxed">
              <p>➤ <strong className="text-white">VO2max блок</strong> — 3–4 недели интервалов 4×4 мин в Зоне 5. Мощнейший стимул для сердечно-сосудистой адаптации. Используйте не чаще 2 раз в год.</p>
              <p>➤ <strong className="text-white">Смените дисциплину</strong> — неделя плавания вместо бега разгружает суставы и создаёт кросс-тренировочный эффект: беговая форма не теряется, а суставы отдыхают.</p>
              <p>➤ <strong className="text-white">Увеличьте Зону 2</strong> — парадокс: большинство любителей тренируются слишком интенсивно. Неделя чистой Зоны 2 (очень легко) часто даёт резкий прирост на следующей неделе.</p>
              <p>➤ <strong className="text-white">Силовые 2 раза в нед</strong> — приседания, становая, плиометрика. Доказанный бонус к беговой экономичности и велосипедному ФТП до 5–8% за 8–12 нед.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
