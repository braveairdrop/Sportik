'use client'

import { useState } from 'react'
import Link from 'next/link'

const TABS = ['Новичкам', 'Опытным'] as const
type Tab = typeof TABS[number]

const arts = [
  {
    name: 'Бокс',
    icon: '🥊',
    color: '#FFA040',
    whoFits: [
      { title: 'Желающие похудеть быстро', desc: 'Боксёрская тренировка (shadow, мешок, спарринг) сжигает 600–900 ккал/ч — одна из самых эффективных кардионагрузок. При этом монотонности нет: постоянная смена режимов держит вовлечённость.' },
      { title: 'Стрессовые работники', desc: 'Удары по мешку — мощная эмоциональная разрядка, подтверждённая исследованиями по снижению кортизола. Для людей с хроническим стрессом бокс работает лучше, чем бег.' },
      { title: 'Люди с сидячей работой', desc: 'Бокс тренирует координацию верхней и нижней части тела, осанку, работу плечевого пояса. Эффективная компенсация офисного образа жизни.' },
    ],
    whoNot: [
      { title: 'Проблемы с шейным отделом позвоночника', desc: 'Защитное движение головы при получении удара создаёт нагрузку на шею. При грыжах и нестабильности — высокий риск травмы.' },
      { title: 'Сердечно-сосудистые заболевания (без обследования)', desc: 'Пиковые нагрузки в спарринге критичны для сердца. Обязательно ЭКГ с нагрузкой и эхокардиография перед началом.' },
      { title: 'Высокое ВГД (внутриглазное давление)', desc: 'Риск отслоения сетчатки при ударах. Офтальмологическое обследование обязательно.' },
    ],
  },
  {
    name: 'ММА',
    icon: '🤼',
    color: '#00E5FF',
    whoFits: [
      { title: 'Любители разнообразия', desc: 'ММА сочетает ударную технику и борьбу. Скука на тренировках исключена: каждое занятие — новый навыковый вызов.' },
      { title: 'Бывшие борцы или боксёры', desc: 'Имеющийся базовый навык (бокс, дзюдо, самбо, борьба) многократно ускоряет прогресс в ММА. Смешение стилей — именно то, что вам нужно.' },
      { title: 'Молодые взрослые 20–35 лет', desc: 'Высокие требования к подвижности суставов и быстрой регенерации делают ММА наиболее подходящим для молодых атлетов. После 40 — возможно, но сложнее.' },
    ],
    whoNot: [
      { title: 'Любые нестабильные суставы', desc: 'Захваты, броски, болевые — постоянный риск для нестабильных плечевых, коленных или локтевых суставов. Без полной стабилизации — запрет.' },
      { title: 'Старше 45 лет (любительский контактный спарринг)', desc: 'Не абсолютное противопоказание, но контактный спарринг значительно увеличивает травматизм. Замените на "технический" спарринг без полного контакта.' },
    ],
  },
  {
    name: 'Самбо / Дзюдо',
    icon: '🥋',
    color: '#00C896',
    whoFits: [
      { title: 'Люди с ограниченной ударной подготовкой', desc: 'Дзюдо и самбо — чистые единоборства без ударов в стойке. Безопаснее для начала, особенно если сопротивляетесь идее получать удары.' },
      { title: 'Физически крепкие', desc: 'Борьба требует больше силы и выносливости, чем технические ударные виды. Хорошая ОФП-база — конкурентное преимущество.' },
      { title: 'Практически ориентированные', desc: 'Дзюдо и самбо — одни из самых эффективных систем для самозащиты в реальных ситуациях по данным профессиональных инструкторов тактических подразделений.' },
    ],
    whoNot: [
      { title: 'Остеопороз', desc: 'Броски на татами при сниженной плотности костной ткани — высокий риск переломов. Необходима денситометрия.' },
      { title: 'Проблемы с плечами (импинджмент, SLAP)', desc: 'Рычаги на плечевой сустав в самбо — специфическая нагрузка. При нестабильности — запрет до стабилизации.' },
    ],
  },
]

const advanced = {
  training: [
    { title: 'Периодизация единоборца', desc: 'Не "тренируйся больше" — тренируйся умнее. Классический цикл: 4–6 нед накопления (объём), 2–3 нед интенсификации (качество), 1–2 нед пика (спарринги), 1 нед разгрузки. Повторять 3–4 раза в год.' },
    { title: 'Специальная выносливость', desc: 'Раунд — 3 или 5 минут. Тренируйте именно такой интервал: 3 мин работы (80–90% максимума), 1 мин отдых. 6–8 раундов. Это прямое соответствие соревновательному формату.' },
    { title: 'Работа с тенью при видеоанализе', desc: 'Снимайте shadowboxing и разбирайте: симметрия, опущенные руки, предсказуемые паттерны. Видео открывает то, что тренер не всегда замечает в реальном времени.' },
    { title: 'Парная работа по задачам', desc: 'Спарринг с конкретной задачей — лучше, чем свободный. Примеры: "только работай вторым номером", "не используй правую руку", "двигайся только влево". Ограничения ломают паттерны.' },
  ],
  strength: [
    { area: 'Взрывная сила ног', exercises: 'Прыжки на ящик (бокс-джамп), болгарские выпады с гантелями, толчок штанги. 3–4 подхода, 5–6 повторений.' },
    { area: 'Кор и вращательная сила', exercises: 'Русский твист с блином, палофф-пресс на блоке, ротации с медболом у стены. Ключевая база для мощных ударов.' },
    { area: 'Горизонтальные толчки', exercises: 'Жим лёжа, отжимания на кольцах, диповые отжимания. Мощность удара рук напрямую связана с грудью и трицепсом.' },
    { area: 'Задняя цепь', exercises: 'Становая тяга, гиперэкстензия, тяга гири к животу. Мощность бросков — это спина и бёдра.' },
  ],
  recovery: [
    { label: 'Контрастный душ', note: 'После тренировки: 3–5 циклов горячей (40°) и холодной (15–18°) воды. Ускоряет вывод лактата, снижает воспаление в мышцах.' },
    { label: 'Растяжка после тренировки', note: 'Не до — после. Статическая растяжка длиной 2–3 мин на каждую группу мышц снижает посттренировочную боль и увеличивает диапазон движений.' },
    { label: 'Холодная ванна (криотерапия)', note: '10–15 мин в воде 12–15°C после интенсивного спарринга. Документально снижает маркеры воспаления и ускоряет нейромышечное восстановление.' },
    { label: 'Питание после тренировки', note: '0.3 г/кг белка + 0.8–1 г/кг углеводов в течение 30–45 минут после тренировки. Идеально: куриная грудка + гречка или протеин + банан.' },
  ],
}

export default function AdultEdinoborstvaPage() {
  const [tab, setTab] = useState<Tab>('Новичкам')

  return (
    <div className="min-h-screen">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/adult" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Взрослый спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">🥋</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Взрослый спорт · База знаний</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Единоборства</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Бокс, ММА, самбо и дзюдо — кому подходят, как прогрессировать и не получить травму.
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
                background: tab === t ? 'rgba(0,200,150,0.18)' : 'transparent',
                color: tab === t ? '#00C896' : 'rgba(255,255,255,0.45)',
                border: tab === t ? '1px solid rgba(0,200,150,0.3)' : '1px solid transparent',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'Новичкам' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {/* How to start */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(0,200,150,0.05)' }}>
            <h2 className="text-lg font-black text-white mb-3">Как выбрать единоборство</h2>
            <div className="space-y-2 text-sm text-white/60 leading-relaxed">
              <p>Если хотите <strong className="text-white">кардио и похудение</strong> — начните с бокса или кикбоксинга. Высокая интенсивность, никакой борьбы на полу.</p>
              <p>Если хотите <strong className="text-white">самозащиту</strong> — самбо или дзюдо. Техники контроля и бросков работают в реальной ситуации эффективнее, чем удары.</p>
              <p>Если хотите <strong className="text-white">всё сразу</strong> — ММА. Но это самый сложный путь для новичка без базы.</p>
              <p>Если хотите <strong className="text-white">мягкий старт</strong> — рассмотрите айкидо или тайцзи как введение в боевые искусства без жёсткого контакта.</p>
            </div>
          </div>

          {/* Arts breakdown */}
          {arts.map(art => (
            <div key={art.name}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl">{art.icon}</span>
                <h2 className="text-xl font-black text-white">{art.name}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border p-5" style={{ borderColor: art.color + '25', background: art.color + '06' }}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: art.color }}>✓ Кому подходит</p>
                  <div className="space-y-4">
                    {art.whoFits.map(w => (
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
                    {art.whoNot.map(w => (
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

          {/* First 3 months plan */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Первые 3 месяца: чего ожидать</h2>
            <div className="space-y-3">
              {[
                { week: 'Месяц 1', color: '#FFA040', content: 'Учите стойку и базовые удары/захваты. Привыкаете к физнагрузке и специфике зала. Не стесняйтесь — все новички выглядели так же.' },
                { week: 'Месяц 2', color: '#00C896', content: 'Первые спарринги (лёгкий контакт). Техника ещё далека от совершенства — это нормально. Фиксируйте улучшение, а не сравнение с другими.' },
                { week: 'Месяц 3', color: '#00E5FF', content: 'Начинает формироваться "мышечная память". Базовые паттерны выполняются без размышлений. Это переломная точка — теперь прогресс пойдёт быстрее.' },
              ].map(m => (
                <div key={m.week} className="flex gap-4 rounded-xl border border-white/8 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span className="text-xs font-black py-1 px-2 rounded-lg whitespace-nowrap" style={{ background: m.color + '20', color: m.color }}>{m.week}</span>
                  <p className="text-sm text-white/60 leading-relaxed">{m.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'Опытным' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-10">
          {/* Training methods */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Методология тренировок</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {advanced.training.map(t => (
                <div key={t.title} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(0,200,150,0.04)' }}>
                  <p className="text-sm font-bold text-white mb-2">{t.title}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strength for fighters */}
          <div>
            <h2 className="text-xl font-black text-white mb-2">Силовая подготовка единоборца</h2>
            <p className="text-white/45 text-sm mb-5">Приоритизируйте функциональную силу, а не эстетическую</p>
            <div className="space-y-3">
              {advanced.strength.map(s => (
                <div key={s.area} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="text-sm font-bold text-white mb-1.5">{s.area}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{s.exercises}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recovery */}
          <div>
            <h2 className="text-xl font-black text-white mb-5">Протоколы восстановления</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {advanced.recovery.map(r => (
                <div key={r.label} className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#00C896' }}>{r.label}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mental game */}
          <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <h2 className="text-lg font-black text-white mb-4">Психологическая подготовка</h2>
            <div className="space-y-3 text-sm text-white/60 leading-relaxed">
              <p>➤ <strong className="text-white">Визуализация перед спаррингом</strong> — 5 минут мысленного проигрывания конкретных технических связок активирует те же нейронные паттерны, что и физическое исполнение.</p>
              <p>➤ <strong className="text-white">Контроль «боевого возбуждения»</strong> — слишком высокий адреналин ухудшает технику. Перед соревнованиями: диафрагмальное дыхание (4 сек вдох, 7 сек задержка, 8 сек выдох) снижает ЧСС за 2–3 минуты.</p>
              <p>➤ <strong className="text-white">Анализ поражений</strong> — не «почему я проиграл», а «что конкретно я мог сделать иначе в 3 эпизодах». Конкретность превращает поражение в обучение.</p>
              <p>➤ <strong className="text-white">Не избегайте «неудобных» партнёров</strong> — правшей, борцов, длинноруких, левшей. Разнообразие спарринг-партнёров — единственный способ подготовиться к любому сопернику.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
