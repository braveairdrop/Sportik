import Link from 'next/link'

const accent = '#FF6B35'

const whoFits = [
  {
    icon: '🎯',
    title: 'Офисные работники',
    color: '#FF6B35',
    fit: true,
    desc: 'Силовые тренировки 3 раза в неделю компенсируют последствия сидячей работы: исправляют осанку, укрепляют кор, снижают боли в спине. Для людей с гиподинамией — приоритет №1.',
    detail: 'Результат виден уже через 6–8 недель: уходит боль в шее и пояснице, улучшается осанка, повышается энергия в течение дня.',
  },
  {
    icon: '⚡',
    title: 'Люди с лишним весом',
    color: '#00C896',
    fit: true,
    desc: 'Мышечная масса — это метаболически активная ткань. Каждый килограмм мышц сжигает 13 ккал в день в покое. Силовые тренировки эффективнее кардио для долгосрочного снижения веса.',
    detail: 'Комбинация силовых тренировок + дефицит калорий даёт -0.5–1 кг жира в неделю без потери мышц.',
  },
  {
    icon: '🦴',
    title: 'Люди 40–60 лет',
    color: '#A78BFA',
    fit: true,
    desc: 'После 35 лет мышечная масса снижается на 1–2% в год (саркопения). Силовые тренировки — единственный доказанный способ это остановить. Также повышают плотность костей, снижая риск остеопороза.',
    detail: 'Исследования Mayo Clinic: 2 силовые тренировки в неделю у людей 40–60 лет снижают риск остеопороза на 40% и риск падений на 35%.',
  },
  {
    icon: '🧠',
    title: 'Люди с тревожностью и депрессией',
    color: '#FFD700',
    fit: true,
    desc: 'Силовые тренировки высвобождают нейромедиаторы: дофамин, серотонин, эндорфины. Регулярные занятия снижают тревожность на 20% и депрессивные симптомы — сопоставимо с медикаментами по данным Harvard Medical School.',
    detail: 'Тренировки с отягощениями 3 раза в неделю дают устойчивый антидепрессивный эффект уже через 4–6 недель.',
  },
  {
    icon: '🏃',
    title: 'Спортсмены других видов',
    color: '#00B4D8',
    fit: true,
    desc: 'Силовая база — фундамент любого спорта. Бегуны, пловцы, велосипедисты, футболисты — все выигрывают от силовых тренировок: скорость, выносливость, устойчивость к травмам.',
    detail: 'Добавление 2 силовых тренировок в неделю улучшает результаты в беге на 5 км на 3–5% у любителей.',
  },
]

const whoNot = [
  {
    icon: '🦴',
    title: 'Острые травмы и воспаления',
    color: '#FF4444',
    desc: 'Острые разрывы связок, переломы, тендиниты, бурситы — абсолютное противопоказание. Тренировки через боль превращают микротравму в хроническую.',
    advice: 'Дождитесь полного заживления. После — только под контролем реабилитолога и с постепенным нарастанием нагрузки.',
  },
  {
    icon: '❤️',
    title: 'Сердечно-сосудистые заболевания',
    color: '#FF6B35',
    desc: 'Неконтролируемая гипертония (АД выше 160/100), нестабильная стенокардия, недавний инфаркт — силовые нагрузки повышают АД в моменте до 250/150 мм рт.ст.',
    advice: 'Сначала — кардиолог. При стабильном состоянии возможны тренировки низкой интенсивности с ЧСС не выше 130 уд/мин.',
  },
  {
    icon: '🌡',
    title: 'ОРВИ, грипп, воспалительные состояния',
    color: '#FF9800',
    desc: 'Тренировки при температуре выше 37.5°C — риск миокардита (воспаления сердечной мышцы). После ковида — особая осторожность: усталость сердца может не проявляться явными симптомами.',
    advice: 'Правило «шеи»: симптомы выше шеи (насморк) — можно тренироваться легко. Ниже шеи (кашель, температура, ломота) — полный покой.',
  },
  {
    icon: '🫁',
    title: 'Грыжи межпозвонкового диска (стадия обострения)',
    color: '#E040FB',
    desc: 'Компрессионные нагрузки на позвоночник (приседания, становая тяга) в острой фазе грыжи вызывают резкое ухудшение. Нарушение иннервации — необратимые последствия.',
    advice: 'В ремиссии под контролем невролога возможны специализированные программы. Некоторые упражнения (гиперэкстензия, кор) наоборот помогают.',
  },
  {
    icon: '🩺',
    title: 'Диабет без контроля',
    color: '#78909C',
    desc: 'При неконтролируемом диабете (глюкоза выше 13–16 ммоль/л) интенсивные нагрузки могут вызвать гипергликемический криз. Нарушение кровообращения в конечностях также ограничивает нагрузки.',
    advice: 'Контроль глюкозы до и после тренировки. При компенсированном диабете силовые — показаны, улучшают чувствительность к инсулину.',
  },
]

const principles = [
  {
    num: '01',
    title: 'Прогрессивная перегрузка',
    color: '#FF6B35',
    desc: 'Мышца растёт только тогда, когда нагрузка больше привычной. Каждые 1–2 недели увеличивайте вес на 2.5–5 кг или добавляйте повторения. Без прогрессии — только поддержание, не рост.',
    fact: 'Новичок набирает 1–2 кг мышц в месяц первые 6 месяцев (тренировочный "новичковый прирост"). Далее — 100–200 г в месяц при правильном тренинге.',
  },
  {
    num: '02',
    title: 'Базовые многосуставные движения',
    color: '#00C896',
    desc: 'Приседания, становая тяга, жим лёжа, подтягивания, армейский жим — основа программы. Они задействуют 70–80% мышечной массы в одном движении и стимулируют выброс тестостерона и гормона роста.',
    fact: 'Изолированные упражнения (бицепс, трицепс) — 10–20% программы, не более. Основа — базовые движения.',
  },
  {
    num: '03',
    title: 'Восстановление = рост',
    color: '#A78BFA',
    desc: 'Мышцы растут во время отдыха, а не тренировки. Тренировка — только стимул. 48–72 часа восстановления для каждой группы мышц, 7–9 часов сна, 1.6–2.2 г белка на кг веса в день.',
    fact: 'Недосыпание на 2 часа снижает уровень тестостерона на 15% и повышает кортизол (гормон разрушения мышц) на 21%.',
  },
  {
    num: '04',
    title: 'Техника важнее веса',
    color: '#FFD700',
    desc: 'Неправильная техника в тяжёлых базовых движениях = травма. Новички должны 2–3 месяца работать только над техникой с лёгкими весами. Идеальная техника — всегда приоритет над увеличением веса.',
    fact: '60% травм в тренажёрном зале — результат нарушения техники под усталостью или при работе с предельными весами.',
  },
]

const programs = [
  {
    name: 'Новичок — Full Body',
    level: 'Первые 3–6 месяцев',
    color: '#00C896',
    freq: '3 раза в неделю',
    days: [
      { day: 'Пн / Ср / Пт', label: 'Всё тело', exercises: 'Приседания 3×8 → Жим лёжа 3×8 → Тяга блока 3×10 → Армейский жим 3×10 → Планка 3×30с' },
    ],
    note: 'Отдых 90–120 сек между подходами. Веса умеренные — техника в приоритете.',
  },
  {
    name: 'Средний — Upper/Lower Split',
    level: 'От 6 месяцев опыта',
    color: '#00B4D8',
    freq: '4 раза в неделю',
    days: [
      { day: 'Пн / Чт — Верх', label: 'Грудь, спина, плечи, руки', exercises: 'Жим лёжа 4×6-8 → Подтягивания 4×6-8 → Армейский жим 3×8-10 → Горизонтальная тяга 3×10 → Суперсет: бицепс+трицепс' },
      { day: 'Вт / Пт — Низ', label: 'Ноги, кор', exercises: 'Приседания 4×6-8 → Румынская тяга 3×8-10 → Жим ногами 3×12 → Выпады 3×10 → Пресс 3 серии' },
    ],
    note: 'Отдых 2–3 мин в базовых, 60–90 сек в изоляции.',
  },
  {
    name: 'Продвинутый — Push/Pull/Legs',
    level: 'От 1.5 лет опыта',
    color: '#FF6B35',
    freq: '5–6 раз в неделю',
    days: [
      { day: 'Пн — Push', label: 'Грудь, плечи, трицепс', exercises: 'Жим штанги 5×5 → Жим гантелей под углом 4×8 → Армейский жим 4×8 → Боковые подъёмы 4×12-15 → Трицепс' },
      { day: 'Вт — Pull', label: 'Спина, бицепс', exercises: 'Становая тяга 4×5 → Подтягивания 4×6-8 → Тяга штанги в наклоне 4×8 → Горизонтальная тяга 3×10 → Бицепс' },
      { day: 'Ср — Legs', label: 'Ноги, кор', exercises: 'Приседания 5×5 → Жим ногами 4×10 → Румынская тяга 4×8 → Икры 4×15 → Пресс тяжёлый' },
    ],
    note: 'PPL требует опыта и восстановительного ресурса. Без идеального сна и питания — снизьте до 4 дней.',
  },
]

const injuries = [
  {
    zone: 'Поясница',
    cause: 'Скруглённая спина в становой тяге, приседаниях. Слабый кор.',
    prevention: 'Нейтральный позвоночник в любом движении. Планка и гиперэкстензия ежедневно. Контроль в зеркало или видео.',
    color: '#FF6B35',
  },
  {
    zone: 'Ротаторная манжета плеча',
    cause: 'Жим с локтями, выведенными в стороны под 90°. Дисбаланс грудь/спина.',
    prevention: 'Локти под углом 45–75° при жиме. Объём тяговых упражнений ≥ объёму жимовых. Ежедневные вращения плеча.',
    color: '#E040FB',
  },
  {
    zone: 'Колени',
    cause: 'Колено уходит внутрь при приседе. Нарушение баланса квадрицепс/бицепс бедра.',
    prevention: 'Колени над носком, не заваливаются внутрь. Равное развитие передней и задней поверхности бедра. Упражнения на ягодицы.',
    color: '#00B4D8',
  },
  {
    zone: 'Запястья и локти',
    cause: 'Чрезмерная нагрузка на изоляцию (бицепс, трицепс) без разминки. Хват с зажатым большим пальцем.',
    prevention: 'Открытый хват в трицепсовых движениях. Разминка суставов до нагрузки. Не форсировать рабочие веса в изоляции.',
    color: '#FFD700',
  },
]

export default function FitnessPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link href="/adult" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">← Взрослый спорт</Link>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">💪</span>
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-white/30 mb-1">Взрослый спорт</p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">Силовые тренировки и фитнес</h1>
          </div>
        </div>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          Кому показаны и противопоказаны, научные принципы тренинга, программы по уровням и профилактика травм.
        </p>
      </section>

      {/* Кому подходит */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Кому особенно полезны силовые тренировки</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {whoFits.map(w => (
            <div key={w.title} className="rounded-2xl border p-5 flex flex-col gap-3"
              style={{ borderColor: w.color + '30', background: w.color + '08' }}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{w.icon}</span>
                <h3 className="font-bold text-white text-sm leading-tight">{w.title}</h3>
              </div>
              <p className="text-xs text-white/55 leading-relaxed">{w.desc}</p>
              <div className="pt-2 border-t border-white/6">
                <p className="text-[11px] leading-relaxed" style={{ color: w.color + 'cc' }}>{w.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Кому НЕ подходит */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-2">Противопоказания и ограничения</h2>
        <p className="text-white/30 text-sm mb-6">Перед началом тренировок при любом из этих состояний — обязательна консультация врача.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {whoNot.map(w => (
            <div key={w.title} className="rounded-2xl border p-5 flex flex-col gap-3"
              style={{ borderColor: 'rgba(255,60,60,0.15)', background: 'rgba(255,40,40,0.04)' }}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{w.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-sm">{w.title}</h3>
                  <span className="text-[10px] font-bold text-red-400/60 uppercase tracking-wider">Противопоказание</span>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">{w.desc}</p>
              <div className="pt-2 border-t border-white/6 flex gap-2">
                <span className="text-green-400/60 text-xs flex-shrink-0">→</span>
                <p className="text-[11px] text-green-400/70 leading-relaxed">{w.advice}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 принципа */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">4 научных принципа эффективного тренинга</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {principles.map(p => (
            <div key={p.num} className="rounded-2xl border p-6 flex flex-col gap-3"
              style={{ borderColor: p.color + '25', background: p.color + '07' }}>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black" style={{ color: p.color + '40' }}>{p.num}</span>
                <h3 className="font-black text-white text-lg leading-tight">{p.title}</h3>
              </div>
              <p className="text-sm text-white/55 leading-relaxed">{p.desc}</p>
              <div className="rounded-xl px-4 py-3" style={{ background: p.color + '12', borderLeft: `3px solid ${p.color}50` }}>
                <p className="text-xs text-white/50 leading-relaxed">{p.fact}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Программы */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Программы тренировок по уровням</h2>
        <div className="space-y-5">
          {programs.map(prog => (
            <div key={prog.name} className="rounded-2xl border p-6"
              style={{ borderColor: prog.color + '25', background: prog.color + '06' }}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: prog.color + '20', color: prog.color }}>
                  {prog.level}
                </span>
                <h3 className="font-black text-white text-lg">{prog.name}</h3>
                <span className="sm:ml-auto text-xs text-white/30">{prog.freq}</span>
              </div>
              <div className="space-y-3">
                {prog.days.map(d => (
                  <div key={d.day} className="rounded-xl border border-white/6 px-4 py-3"
                    style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="flex items-start gap-4">
                      <div className="flex-none w-36">
                        <p className="text-xs font-bold text-white/60">{d.day}</p>
                        <p className="text-[10px] text-white/30 mt-0.5">{d.label}</p>
                      </div>
                      <p className="text-xs text-white/55 leading-relaxed">{d.exercises}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-white/30 mt-3 pl-1">💡 {prog.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Травмы */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-6">Типичные травмы и как их избежать</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {injuries.map(inj => (
            <div key={inj.zone} className="rounded-2xl border border-white/8 p-5"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: inj.color }} />
                <h3 className="font-bold text-white text-sm">{inj.zone}</h3>
              </div>
              <p className="text-xs text-red-400/60 mb-2"><span className="font-semibold">Причина:</span> {inj.cause}</p>
              <p className="text-xs text-green-400/70"><span className="font-semibold">Профилактика:</span> {inj.prevention}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
