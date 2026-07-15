'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import { SUPPLEMENTS, CATEGORIES, EVIDENCE_META, type Supplement, type Evidence } from './data'

// ─── Types ────────────────────────────────────────────────────────────────────
type Tab = 'wizard' | 'knowledge' | 'chat'
type Priority = 'must' | 'recommend' | 'optional'
type ChatMsg = { role: 'user' | 'assistant'; content: string }
type WizardStep = 0 | 1 | 2

// ─── Goal data ────────────────────────────────────────────────────────────────
const GOALS = [
  { id: 'muscle',       label: 'Мышечная масса',    desc: 'Набор и рост мышц',                icon: '💪', color: '#FF6B35' },
  { id: 'fatburn',      label: 'Снижение веса',      desc: 'Жиросжигание без потери мышц',     icon: '🔥', color: '#FFD700' },
  { id: 'strength',     label: 'Рост силы',          desc: 'Увеличение 1ПМ и взрывной мощи',  icon: '🏋️', color: '#E040FB' },
  { id: 'endurance',    label: 'Выносливость',       desc: 'Бег, плавание, велоспорт',         icon: '🏃', color: '#00B4D8' },
  { id: 'recovery',     label: 'Восстановление',     desc: 'Быстрый отскок, меньше DOMS',      icon: '⚡', color: '#00C896' },
  { id: 'sleep',        label: 'Сон и стресс',       desc: 'Качественный сон, меньше кортизол',icon: '😴', color: '#A78BFA' },
  { id: 'health',       label: 'Здоровье',           desc: 'Иммунитет, сердце, мозг',          icon: '🌿', color: '#69F0AE' },
  { id: 'testosterone', label: 'Гормональный фон',   desc: 'Тестостерон, энергия, либидо',     icon: '⚡', color: '#FF4444' },
]

const GOAL_RECS: Record<string, { id: string; reason: string; priority: Priority }[]> = {
  muscle: [
    { id: 'whey',         reason: '20-40 г после тренировки = максимальный синтез белка',    priority: 'must' },
    { id: 'creatine-mono',reason: '+5-15% к силе и +1.4 кг мышечной массы за цикл',         priority: 'must' },
    { id: 'eaa',          reason: 'Полный аминокислотный профиль между приёмами пищи',       priority: 'recommend' },
    { id: 'vitamin-d',    reason: 'Оптимизирует тестостерон и мышечную функцию',             priority: 'recommend' },
    { id: 'magnesium',    reason: 'Глубокий сон → лучшее восстановление → рост',            priority: 'optional' },
  ],
  fatburn: [
    { id: 'caffeine',     reason: 'Ускоряет метаболизм на 10-29%, снижает аппетит',          priority: 'must' },
    { id: 'whey',         reason: 'Сохраняет мышечную массу при дефиците калорий',           priority: 'must' },
    { id: 'l-carnitine',  reason: 'Транспортирует жиры в митохондрии для сжигания',          priority: 'recommend' },
    { id: 'egcg',         reason: 'Синергия с кофеином, +3-4% к расходу калорий',            priority: 'recommend' },
    { id: 'omega3',       reason: 'Снижает воспаление, поддерживает метаболизм',             priority: 'optional' },
  ],
  strength: [
    { id: 'creatine-mono',reason: 'Золотой стандарт для роста силы (+5-15% 1ПМ)',            priority: 'must' },
    { id: 'caffeine',     reason: '+2.9 кг к максимальному жиму, снижает RPE',               priority: 'must' },
    { id: 'beta-alanine', reason: 'Больше объёма тренировки, меньше закисление мышц',        priority: 'recommend' },
    { id: 'whey',         reason: 'Восстановление и синтез белка после силовых',             priority: 'recommend' },
    { id: 'zinc-iron',    reason: 'Тестостерон и нервно-мышечная передача',                  priority: 'optional' },
  ],
  endurance: [
    { id: 'caffeine',     reason: '+12-15% выносливости, снижение воспринимаемого усилия',   priority: 'must' },
    { id: 'beta-alanine', reason: 'Буфер молочной кислоты при нагрузках 1-4 мин',           priority: 'must' },
    { id: 'omega3',       reason: 'Снижает воспаление после длительных нагрузок',            priority: 'recommend' },
    { id: 'vitamin-d',    reason: 'Поддерживает VO₂max и мышечную выносливость',             priority: 'recommend' },
    { id: 'ashwagandha',  reason: '+5.5 мл/кг/мин VO₂max за 8 недель (КСМ-66)',             priority: 'optional' },
  ],
  recovery: [
    { id: 'tart-cherry',  reason: 'Снижает DOMS на 23%, ускоряет восстановление силы',      priority: 'must' },
    { id: 'magnesium',    reason: 'Качество сна и нервно-мышечная функция',                  priority: 'must' },
    { id: 'omega3',       reason: 'Снижает воспаление и DOMS на 15-18%',                    priority: 'recommend' },
    { id: 'curcumin',     reason: 'Противовоспалительный эффект, снижение КФК на 27%',      priority: 'recommend' },
    { id: 'casein',       reason: 'Ночной протеин: +22% ночного синтеза белка',             priority: 'optional' },
  ],
  sleep: [
    { id: 'magnesium',    reason: 'Снижает время засыпания, улучшает глубокий сон',          priority: 'must' },
    { id: 'ashwagandha',  reason: 'Снижает кортизол на 27%, улучшает качество сна',          priority: 'must' },
    { id: 'casein',       reason: 'Ночной белок — питание мышц без пробуждения',             priority: 'recommend' },
    { id: 'tart-cherry',  reason: 'Природный мелатонин из вишнёвого экстракта',             priority: 'optional' },
  ],
  health: [
    { id: 'omega3',       reason: 'Сердце, мозг, воспаление — базовая добавка №1',          priority: 'must' },
    { id: 'vitamin-d',    reason: 'Иммунитет, кости, гормоны — дефицит у 40-60%',           priority: 'must' },
    { id: 'magnesium',    reason: '300+ ферментативных реакций, стресс, сон',               priority: 'recommend' },
    { id: 'zinc-iron',    reason: 'Иммунитет, тестостерон, кроветворение',                   priority: 'recommend' },
    { id: 'curcumin',     reason: 'Мощный антиоксидант и противовоспалительная защита',      priority: 'optional' },
  ],
  testosterone: [
    { id: 'zinc-iron',    reason: '+38% тестостерона при коррекции дефицита цинка',          priority: 'must' },
    { id: 'vitamin-d',    reason: 'VDR в клетках Лейдига — прямое влияние на тестостерон',  priority: 'must' },
    { id: 'ashwagandha',  reason: '+17% тестостерона, -27% кортизола (KSM-66)',             priority: 'recommend' },
    { id: 'magnesium',    reason: 'Повышает свободный тестостерон на 26% у спортсменов',    priority: 'recommend' },
    { id: 'nmn',          reason: 'Митохондриальный биогенез, гормональный баланс',          priority: 'optional' },
  ],
}

const PRIORITY_META: Record<Priority, { label: string; color: string; bg: string }> = {
  must:      { label: 'Обязательно',   color: '#00C896', bg: 'rgba(0,200,150,0.12)' },
  recommend: { label: 'Рекомендуется', color: '#FFD700', bg: 'rgba(255,215,0,0.10)' },
  optional:  { label: 'Опционально',   color: '#00B4D8', bg: 'rgba(0,180,216,0.10)' },
}

// Category visual styles
const CAT_STYLE: Record<string, { from: string; to: string; emoji: string }> = {
  protein:    { from: '#FF6B35', to: '#FF4444', emoji: '🥩' },
  creatine:   { from: '#8B5CF6', to: '#6D28D9', emoji: '⚡' },
  preworkout: { from: '#EF4444', to: '#DC2626', emoji: '🔥' },
  amino:      { from: '#0EA5E9', to: '#0369A1', emoji: '🧬' },
  vitamins:   { from: '#10B981', to: '#047857', emoji: '🌿' },
  fatburn:    { from: '#F59E0B', to: '#D97706', emoji: '💧' },
  recovery:   { from: '#06B6D4', to: '#0891B2', emoji: '🩹' },
  new2025:    { from: '#EC4899', to: '#BE185D', emoji: '🔬' },
}

// YouTube search links
const CATEGORY_VIDEO: Record<string, { label: string; query: string }[]> = {
  protein:    [{ label: 'Когда пить протеин', query: 'protein+timing+muscle+growth+science' }, { label: 'Сывороточный vs казеин', query: 'whey+vs+casein+protein+comparison' }],
  creatine:   [{ label: 'Всё о креатине', query: 'creatine+monohydrate+complete+guide+science' }, { label: 'Загрузочный протокол', query: 'creatine+loading+phase+vs+maintenance' }],
  preworkout: [{ label: 'Кофеин и спорт', query: 'caffeine+sports+performance+science' }, { label: 'Предтрен своими руками', query: 'homemade+preworkout+recipe+science' }],
  amino:      [{ label: 'EAA vs BCAA', query: 'EAA+vs+BCAA+which+is+better+science' }, { label: 'Нужны ли аминокислоты', query: 'amino+acids+supplements+necessary+protein' }],
  vitamins:   [{ label: 'Витамин D и тестостерон', query: 'vitamin+D+testosterone+sports+research' }, { label: 'Магний для спортсменов', query: 'magnesium+athletes+sleep+recovery' }],
  fatburn:    [{ label: 'Работают ли жиросжигатели', query: 'fat+burners+science+do+they+work' }, { label: 'Л-карнитин научный обзор', query: 'L-carnitine+fat+loss+science+review' }],
  recovery:   [{ label: 'Как быстро восстанавливаться', query: 'muscle+recovery+faster+science+supplements' }, { label: 'Куркумин и воспаление', query: 'curcumin+inflammation+sports+recovery' }],
  new2025:    [{ label: 'NMN и НАД⁺', query: 'NMN+NAD+aging+research+David+Sinclair' }, { label: 'Ашваганда: научный обзор', query: 'ashwagandha+KSM66+testosterone+cortisol+research' }],
}

const CHAT_SUGGESTIONS = [
  'Что принять перед тренировкой для максимальной силы?',
  'Как похудеть не теряя мышечную массу?',
  'Какой протеин лучше — сывороточный или растительный?',
  'Нужен ли креатин новичкам?',
  'Как улучшить сон после вечерних тренировок?',
  'Какие добавки нельзя совмещать?',
]

// ─── Small UI components ──────────────────────────────────────────────────────

function EvidenceBadge({ level }: { level: Evidence }) {
  const m = EVIDENCE_META[level]
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
      style={{ background: m.bg, color: m.color }}>
      {level} · {level === 'A' ? 'Высокий' : level === 'B' ? 'Средний' : 'Начальный'}
    </span>
  )
}

function TabNav({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'wizard',    label: 'Подбор питания'      },
    { id: 'knowledge', label: 'База знаний'          },
    { id: 'chat',      label: 'Подбери своё питание' },
  ]
  return (
    <div className="sticky top-16 z-30 border-b border-white/10"
      style={{ background: 'rgba(12,12,12,0.98)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-6xl mx-auto px-4 flex items-center gap-1">
        <Link href="/"
          className="flex items-center gap-1 pr-4 py-3.5 text-sm font-medium text-white/60 hover:text-white transition-colors border-r border-white/10 mr-3 flex-shrink-0">
          ← Назад
        </Link>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="px-4 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap"
            style={{
              borderColor: tab === t.id ? '#00C896' : 'transparent',
              color: tab === t.id ? '#fff' : 'rgba(255,255,255,0.55)',
            }}>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── GOAL WIZARD ─────────────────────────────────────────────────────────────

const AGE_GROUPS = [
  { id: 'teen',   label: '14–17 лет',  icon: '🌱', note: 'Подросток' },
  { id: 'young',  label: '18–29 лет',  icon: '⚡', note: 'Молодой взрослый' },
  { id: 'adult',  label: '30–44 года', icon: '💪', note: 'Взрослый' },
  { id: 'mature', label: '45–59 лет',  icon: '🎯', note: 'Зрелый возраст' },
  { id: 'senior', label: '60+ лет',    icon: '🏆', note: 'Старший возраст' },
]

// Добавки, которых нет у подростков (недостаточно данных по безопасности)
const TEEN_EXCLUDE = new Set(['caffeine', 'beta-alanine', 'citrulline', 'nmn', 'testosterone'])
// Для 60+ повышаем приоритет этих добавок
const SENIOR_BOOST = new Set(['vitamin-d', 'omega3', 'magnesium', 'creatine-mono', 'nmn', 'collagen'])

function GoalWizard({ onGoToKnowledge }: { onGoToKnowledge: () => void }) {
  const [step, setStep] = useState<WizardStep>(0)
  const [goal, setGoal] = useState<string>('')
  const [age, setAge] = useState<string>('')
  const [level, setLevel] = useState<string>('')
  const [diet, setDiet] = useState<string>('')

  const goalData = GOALS.find(g => g.id === goal)

  const filteredRecs = useMemo(() => {
    let base = goal ? (GOAL_RECS[goal] ?? []) : []

    // Подростки: убираем потенциально опасные добавки
    if (age === 'teen') {
      base = base.filter(r => !TEEN_EXCLUDE.has(r.id))
    }

    // Веган: убираем животные белки
    if (diet === 'vegan') {
      base = base.filter(r => r.id !== 'whey' && r.id !== 'casein')
    }

    // 60+: поднимаем приоритет ключевых добавок
    if (age === 'senior') {
      base = base.map(r => SENIOR_BOOST.has(r.id) && r.priority === 'optional'
        ? { ...r, priority: 'recommend' as Priority }
        : r
      )
    }

    return base
  }, [goal, age, diet])

  function reset() { setStep(0); setGoal(''); setAge(''); setLevel(''); setDiet('') }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 pb-20">
      {/* Hero */}
      <div className="text-center mb-10">
        <p className="text-white/25 text-xs tracking-[0.4em] uppercase mb-2">Персональный подбор</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
          Какое питание нужно именно вам?
        </h1>
        <p className="text-white/35 text-sm max-w-xl mx-auto">
          Ответьте на 3 вопроса — получите список добавок с научным обоснованием под вашу цель
        </p>
      </div>

      {/* Progress */}
      {step > 0 && (
        <div className="flex items-center gap-2 mb-8">
          {[0, 1, 2].map(i => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  background: i <= step ? '#00C896' : 'rgba(255,255,255,0.06)',
                  color: i <= step ? '#000' : 'rgba(255,255,255,0.3)',
                }}>
                {i < step ? '✓' : i + 1}
              </div>
              {i < 2 && <div className="flex-1 h-px" style={{ background: i < step ? '#00C896' : 'rgba(255,255,255,0.08)' }} />}
            </div>
          ))}
        </div>
      )}

      {/* Step 0: Goal selection */}
      {step === 0 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-5">Выберите вашу главную цель</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {GOALS.map(g => (
              <button key={g.id}
                onClick={() => { setGoal(g.id); setStep(1) }}
                className="rounded-2xl border p-5 flex flex-col items-center gap-3 text-center transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  borderColor: `${g.color}30`,
                  background: `${g.color}08`,
                }}>
                <span className="text-4xl">{g.icon}</span>
                <div>
                  <p className="text-white font-black text-sm leading-snug mb-1">{g.label}</p>
                  <p className="text-white/35 text-[11px] leading-snug">{g.desc}</p>
                </div>
                <span className="text-xs font-bold mt-auto" style={{ color: g.color }}>Выбрать →</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Profile details */}
      {step === 1 && goalData && (
        <div>
          <button onClick={reset} className="text-white/30 text-xs hover:text-white/60 mb-5 flex items-center gap-1 transition-colors">
            ← Изменить цель
          </button>
          <div className="rounded-2xl border p-4 mb-6 flex items-center gap-3"
            style={{ borderColor: `${goalData.color}30`, background: `${goalData.color}08` }}>
            <span className="text-3xl">{goalData.icon}</span>
            <div>
              <p className="text-white font-black">{goalData.label}</p>
              <p className="text-white/40 text-xs">{goalData.desc}</p>
            </div>
          </div>

          <h2 className="text-white font-bold text-lg mb-5">Уточните ваш профиль</h2>

          <div className="space-y-6">
            {/* Age */}
            <div>
              <p className="text-white/50 text-sm font-semibold mb-3">Возраст</p>
              <div className="flex gap-2 flex-wrap">
                {AGE_GROUPS.map(opt => (
                  <button key={opt.id} onClick={() => setAge(opt.id)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all"
                    style={{
                      borderColor: age === opt.id ? '#00C896' : 'rgba(255,255,255,0.08)',
                      background: age === opt.id ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.02)',
                      color: age === opt.id ? '#00C896' : 'rgba(255,255,255,0.5)',
                    }}>
                    <span>{opt.icon}</span>
                    <div className="text-left">
                      <p className="text-xs font-black leading-none">{opt.label}</p>
                      <p className="text-[10px] opacity-60 mt-0.5">{opt.note}</p>
                    </div>
                  </button>
                ))}
              </div>
              {age === 'teen' && (
                <p className="mt-2 text-xs text-yellow-400/70 flex items-center gap-1">
                  ⚠ Для подростков кофеин и стимуляторы исключены из рекомендаций
                </p>
              )}
              {age === 'senior' && (
                <p className="mt-2 text-xs text-blue-400/70 flex items-center gap-1">
                  ℹ Для 60+ повышен приоритет витамина D, омега-3, магния и креатина
                </p>
              )}
            </div>

            {/* Level */}
            <div>
              <p className="text-white/50 text-sm font-semibold mb-3">Уровень подготовки</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'beginner', label: 'Новичок', desc: '< 1 года', icon: '🌱' },
                  { id: 'intermediate', label: 'Средний', desc: '1-3 года', icon: '🏃' },
                  { id: 'advanced', label: 'Опытный', desc: '3+ лет', icon: '🏆' },
                ].map(opt => (
                  <button key={opt.id} onClick={() => setLevel(opt.id)}
                    className="rounded-xl border p-4 flex flex-col items-center gap-2 transition-all"
                    style={{
                      borderColor: level === opt.id ? '#00C896' : 'rgba(255,255,255,0.08)',
                      background: level === opt.id ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.02)',
                    }}>
                    <span className="text-2xl">{opt.icon}</span>
                    <p className="text-white text-sm font-bold">{opt.label}</p>
                    <p className="text-white/35 text-xs">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Diet */}
            <div>
              <p className="text-white/50 text-sm font-semibold mb-3">Особенности питания</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'standard', label: 'Стандартное', icon: '🍽️' },
                  { id: 'vegan', label: 'Веган', icon: '🥦' },
                  { id: 'lactose', label: 'Без лактозы', icon: '🚫🥛' },
                  { id: 'keto', label: 'Кето/Низкоуглеводное', icon: '🥑' },
                ].map(opt => (
                  <button key={opt.id} onClick={() => setDiet(opt.id)}
                    className="rounded-xl border p-3 flex items-center gap-2 transition-all"
                    style={{
                      borderColor: diet === opt.id ? '#00C896' : 'rgba(255,255,255,0.08)',
                      background: diet === opt.id ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.02)',
                      color: diet === opt.id ? '#00C896' : 'rgba(255,255,255,0.5)',
                    }}>
                    <span>{opt.icon}</span>
                    <span className="text-xs font-semibold">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!age || !level || !diet}
            className="mt-8 w-full py-4 rounded-2xl font-black text-base transition-all"
            style={{
              background: age && level && diet ? 'linear-gradient(135deg, #00C896, #00B4D8)' : 'rgba(255,255,255,0.05)',
              color: age && level && diet ? '#000' : 'rgba(255,255,255,0.2)',
              cursor: age && level && diet ? 'pointer' : 'not-allowed',
            }}>
            Получить рекомендации →
          </button>
        </div>
      )}

      {/* Step 2: Results */}
      {step === 2 && goalData && (
        <div>
          <button onClick={() => setStep(1)} className="text-white/30 text-xs hover:text-white/60 mb-5 flex items-center gap-1 transition-colors">
            ← Назад
          </button>

          {/* Result header */}
          <div className="rounded-2xl p-6 mb-8 relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${goalData.color}20, ${goalData.color}08)`, border: `1px solid ${goalData.color}30` }}>
            <div className="absolute -right-4 -top-4 text-[100px] opacity-10 select-none">{goalData.icon}</div>
            <div className="relative z-10">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-1">Ваш персональный стек</p>
              <h2 className="text-2xl font-black text-white mb-1">{goalData.label}</h2>
              <p className="text-white/50 text-sm">
                {filteredRecs.length} добавок
                {' · '}{AGE_GROUPS.find(a => a.id === age)?.label}
                {' · '}{level === 'beginner' ? 'Новичок' : level === 'intermediate' ? 'Средний уровень' : 'Опытный'}
                {' · '}{diet === 'vegan' ? 'Веган' : diet === 'lactose' ? 'Без лактозы' : diet === 'keto' ? 'Кето' : 'Стандартное'}
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-6">
            {(Object.entries(PRIORITY_META) as [Priority, typeof PRIORITY_META[Priority]][]).map(([key, meta]) => (
              <div key={key} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: meta.color }} />
                <span className="text-xs text-white/40">{meta.label}</span>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div className="space-y-3 mb-8">
            {filteredRecs.map((rec, i) => {
              const supp = SUPPLEMENTS.find(s => s.id === rec.id)
              if (!supp) return null
              const pm = PRIORITY_META[rec.priority]
              const cat = CAT_STYLE[supp.category] ?? { from: '#666', to: '#444', emoji: '💊' }
              return (
                <div key={rec.id}
                  className="rounded-2xl border overflow-hidden flex"
                  style={{ borderColor: `${pm.color}25`, background: `${pm.color}05` }}>
                  {/* Number + color strip */}
                  <div className="w-1 flex-shrink-0" style={{ background: pm.color }} />
                  <div className="flex-1 p-4 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${cat.from}40, ${cat.to}40)` }}>
                      {cat.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{ background: pm.bg, color: pm.color }}>
                          {pm.label}
                        </span>
                        <EvidenceBadge level={supp.evidence} />
                      </div>
                      <h3 className="text-white font-black text-sm leading-snug mb-0.5">{supp.name}</h3>
                      <p className="text-white/45 text-xs leading-relaxed">{rec.reason}</p>
                    </div>
                    <span className="text-white/20 text-lg flex-shrink-0 mt-1">{i + 1}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* CTA */}
          <div className="grid grid-cols-2 gap-3">
            <button onClick={reset}
              className="py-3 rounded-xl border border-white/10 text-white/50 text-sm font-semibold hover:border-white/20 hover:text-white/70 transition-all">
              Подобрать снова
            </button>
            <button
              onClick={onGoToKnowledge}
              className="py-3 rounded-xl text-sm font-black text-black transition-all"
              style={{ background: 'linear-gradient(135deg, #00C896, #00B4D8)' }}>
              Читать подробнее →
            </button>
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-white/20 text-xs text-center">
            ⚠ Рекомендации носят образовательный характер. Перед приёмом добавок проконсультируйтесь с врачом.
          </p>
        </div>
      )}
    </div>
  )
}

// ─── KNOWLEDGE BASE ───────────────────────────────────────────────────────────

function SupplementCard({ s }: { s: Supplement }) {
  const [open, setOpen] = useState(false)
  const m = EVIDENCE_META[s.evidence]
  const cat = CAT_STYLE[s.category] ?? { from: '#666', to: '#444', emoji: '💊' }
  const videos = CATEGORY_VIDEO[s.category] ?? []

  return (
    <div className="rounded-2xl border overflow-hidden transition-all duration-200"
      style={{
        borderColor: open ? `${m.color}40` : 'rgba(255,255,255,0.07)',
        background: 'rgba(255,255,255,0.02)',
      }}>
      {/* Card header — image banner */}
      <div className="relative h-20 flex items-end px-5 pb-4 select-none"
        style={{ background: `linear-gradient(135deg, ${cat.from}40 0%, ${cat.to}20 100%)` }}>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[56px] opacity-25">{cat.emoji}</div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl"
            style={{ background: `linear-gradient(135deg, ${cat.from}, ${cat.to})` }}>
            {cat.emoji}
          </div>
          <div>
            <p className="text-white font-black text-base leading-none">{s.name}</p>
            <p className="text-white/40 text-xs">{s.nameEn}</p>
          </div>
        </div>
      </div>

      {/* Summary row */}
      <button onClick={() => setOpen(o => !o)} className="w-full text-left px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <EvidenceBadge level={s.evidence} />
            </div>
            <p className="text-white/50 text-sm leading-relaxed">{s.short}</p>
          </div>
          <span className="text-white/25 flex-shrink-0 mt-1 transition-transform duration-200"
            style={{ transform: open ? 'rotate(180deg)' : 'none' }}>▼</span>
        </div>
      </button>

      {/* Expanded content */}
      {open && (
        <div className="border-t border-white/6 px-5 pb-6 pt-5 space-y-5">
          <p className="text-white/60 text-sm leading-relaxed">{s.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">Доказанные эффекты</p>
              <ul className="space-y-2">
                {s.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/65">
                    <span className="text-green-400/70 mt-0.5 flex-shrink-0">✓</span>{b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">Протокол приёма</p>
              <ul className="space-y-2">
                {s.dosing.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/65">
                    <span className="flex-shrink-0" style={{ color: m.color }}>•</span>{d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Studies */}
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">Ключевые исследования</p>
            <div className="space-y-3">
              {s.studies.map((st, i) => (
                <div key={i} className="rounded-xl p-4"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-bold" style={{ color: m.color }}>{st.institute}</span>
                    <span className="text-white/20 text-xs">{st.year}</span>
                  </div>
                  <p className="text-white/55 text-xs leading-relaxed">{st.finding}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Video links */}
          {videos.length > 0 && (
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">Видео по теме</p>
              <div className="flex flex-wrap gap-2">
                {videos.map((v, i) => (
                  <a key={i}
                    href={`https://www.youtube.com/results?search_query=${v.query}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02]"
                    style={{ background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.2)', color: '#FF6B6B' }}>
                    <span>▶</span> {v.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {s.warnings.length > 0 && (
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">Предупреждения</p>
              <ul className="space-y-1.5">
                {s.warnings.map((w, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-white/40">
                    <span className="text-yellow-400/60 flex-shrink-0">⚠</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {s.tags.map(tag => (
              <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.35)' }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function KnowledgeBase() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [evidenceFilter, setEvidenceFilter] = useState<Evidence | 'all'>('all')

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return SUPPLEMENTS.filter(s => {
      const matchCat = category === 'all' || s.category === category
      const matchEv = evidenceFilter === 'all' || s.evidence === evidenceFilter
      const matchQ = !q || [s.name, s.nameEn, s.short, s.description, ...s.tags, ...s.benefits]
        .some(t => t.toLowerCase().includes(q))
      return matchCat && matchEv && matchQ
    })
  }, [query, category, evidenceFilter])

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="px-4 sm:px-6 py-10 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(0,200,150,0.07) 0%, transparent 100%)' }}>
        {/* Floating supplements visual */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
          {['💊', '🧬', '⚡', '🌿', '🔥', '💪'].map((em, i) => (
            <span key={i} className="absolute text-4xl"
              style={{
                opacity: 0.12,
                top: `${[20, 60, 30, 70, 15, 55][i]}%`,
                left: `${[5, 88, 92, 3, 50, 45][i]}%`,
                transform: `rotate(${[-15, 10, -8, 20, 5, -12][i]}deg)`,
              }}>{em}</span>
          ))}
        </div>

        <div className="relative z-10">
          <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-2">База знаний · ISSN · NIH · Harvard</p>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Спортивное питание</h1>
          <p className="text-white/35 text-sm mb-1">Научно обоснованная база: исследования 2021–2025</p>
          <p className="text-white/20 text-xs mb-7">⚠ Образовательный контент. Перед приёмом добавок — консультация с врачом</p>

          <div className="max-w-lg mx-auto relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Протеин, креатин, витамин D, карнитин..."
              style={{
                width: '100%', padding: '13px 44px', borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)',
                color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(0,200,150,0.45)' }}
              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
            />
            {query && <button onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">✕</button>}
          </div>

          {!query && (
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {['Мышечная масса', 'Похудение', 'Восстановление', 'Сон', 'Тестостерон', 'Суставы'].map(hint => (
                <button key={hint} onClick={() => setQuery(hint)}
                  className="px-3 py-1.5 rounded-xl border border-white/8 text-xs text-white/35 hover:text-white/60 hover:border-white/18 transition-all">
                  {hint}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className="flex-none flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
              style={{
                borderColor: category === c.id ? 'rgba(0,200,150,0.4)' : 'rgba(255,255,255,0.08)',
                background: category === c.id ? 'rgba(0,200,150,0.1)' : 'transparent',
                color: category === c.id ? '#00C896' : 'rgba(255,255,255,0.4)',
              }}>
              <span>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <span className="text-white/25 text-xs">Доказательность:</span>
          {(['all', 'A', 'B', 'C'] as const).map(e => {
            const isActive = evidenceFilter === e
            const meta = e !== 'all' ? EVIDENCE_META[e] : null
            return (
              <button key={e} onClick={() => setEvidenceFilter(e)}
                className="px-3 py-1 rounded-lg text-xs font-bold border transition-all"
                style={{
                  borderColor: isActive ? (meta?.color ?? 'rgba(255,255,255,0.3)') + '55' : 'rgba(255,255,255,0.08)',
                  background: isActive ? (meta?.bg ?? 'rgba(255,255,255,0.06)') : 'transparent',
                  color: isActive ? (meta?.color ?? '#fff') : 'rgba(255,255,255,0.35)',
                }}>
                {e === 'all' ? `Все (${SUPPLEMENTS.length})` : `${e} — ${e === 'A' ? 'Высокий' : e === 'B' ? 'Средний' : 'Начальный'}`}
              </button>
            )
          })}
          <span className="ml-auto text-white/20 text-xs">{filtered.length} из {SUPPLEMENTS.length}</span>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔬</p>
            <p className="text-white/30 text-sm">Ничего не найдено. Попробуйте другой запрос.</p>
          </div>
        )}

        {/* Results grouped by category */}
        {filtered.length > 0 && (
          <div className="space-y-10">
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => {
              const items = filtered.filter(s => s.category === cat.id)
              if (!items.length) return null
              const cs = CAT_STYLE[cat.id]
              return (
                <div key={cat.id}>
                  {/* Category header banner */}
                  <div className="rounded-2xl p-5 mb-4 flex items-center gap-4 relative overflow-hidden"
                    style={{ background: cs ? `linear-gradient(135deg, ${cs.from}25, ${cs.to}15)` : 'rgba(255,255,255,0.03)', border: `1px solid ${cs?.from ?? '#fff'}20` }}>
                    {cs && <div className="absolute right-4 text-[60px] opacity-10 select-none">{cs.emoji}</div>}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={cs ? { background: `linear-gradient(135deg, ${cs.from}, ${cs.to})` } : { background: 'rgba(255,255,255,0.1)' }}>
                      {cat.icon}
                    </div>
                    <div className="relative z-10">
                      <h2 className="text-white font-black text-lg">{cat.label}</h2>
                      <p className="text-white/35 text-xs">{items.length} вещества · научная база</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {items.map(s => <SupplementCard key={s.id} s={s} />)}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Sources */}
        <div className="mt-14 rounded-2xl border border-white/6 p-6"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <p className="text-white/40 text-sm font-bold mb-3">📚 Источники</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/25 leading-relaxed">
            <span>• ISSN — Position Stands 2021–2024</span>
            <span>• ACSM — Guidelines 2021–2024</span>
            <span>• NIH Office of Dietary Supplements (2024)</span>
            <span>• Harvard T.H. Chan School of Public Health</span>
            <span>• Baylor University College of Medicine</span>
            <span>• Journal of the International Society of Sports Nutrition</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── AI CHAT ─────────────────────────────────────────────────────────────────

function NutritionChat() {
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(text?: string) {
    const content = text ?? input.trim()
    if (!content || loading) return
    setInput('')

    const newMessages: ChatMsg[] = [...messages, { role: 'user', content }]
    setMessages(newMessages)
    setLoading(true)

    try {
      const res = await fetch('/api/nutrition-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const data = await res.json()
      if (data.content) {
        setMessages(m => [...m, { role: 'assistant', content: data.content }])
      } else {
        setMessages(m => [...m, { role: 'assistant', content: 'Произошла ошибка. Попробуйте ещё раз.' }])
      }
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: 'Нет соединения с сервером.' }])
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col" style={{ height: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div className="py-6 text-center flex-shrink-0">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3"
          style={{ background: 'linear-gradient(135deg, #00C896, #00B4D8)' }}>🤖</div>
        <h1 className="text-xl font-black text-white mb-1">Подбери своё питание</h1>
        <p className="text-white/35 text-xs">Спрашивайте про добавки, питание, дозировки — отвечаю на основе науки</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.length === 0 && (
          <div>
            <p className="text-white/25 text-xs text-center mb-5">Попробуйте спросить:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CHAT_SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-left rounded-xl border border-white/8 p-3 text-xs text-white/40 hover:text-white/70 hover:border-white/18 transition-all leading-relaxed">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 mr-2 mt-0.5"
                style={{ background: 'linear-gradient(135deg, #00C896, #00B4D8)' }}>🤖</div>
            )}
            <div className="max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed"
              style={msg.role === 'user'
                ? { background: 'rgba(0,200,150,0.15)', color: '#fff', border: '1px solid rgba(0,200,150,0.25)' }
                : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.08)' }
              }>
              {msg.content.split('\n').map((line, j) => (
                <span key={j}>{line}{j < msg.content.split('\n').length - 1 && <br />}</span>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 mr-2"
              style={{ background: 'linear-gradient(135deg, #00C896, #00B4D8)' }}>🤖</div>
            <div className="rounded-2xl px-5 py-4 flex items-center gap-1.5"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {[0, 1, 2].map(i => (
                <span key={i} className="w-1.5 h-1.5 rounded-full animate-bounce"
                  style={{ background: '#00C896', animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 py-4 border-t border-white/8">
        <div className="flex gap-3 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Спросите про добавки, дозировки, совместимость..."
            rows={1}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)',
              color: '#fff', fontSize: 14, outline: 'none', resize: 'none',
              lineHeight: '1.5', maxHeight: 120, overflowY: 'auto',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(0,200,150,0.4)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
            onInput={e => {
              const t = e.currentTarget
              t.style.height = 'auto'
              t.style.height = Math.min(t.scrollHeight, 120) + 'px'
            }}
          />
          <button onClick={() => send()} disabled={!input.trim() || loading}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all"
            style={{
              background: input.trim() && !loading ? 'linear-gradient(135deg, #00C896, #00B4D8)' : 'rgba(255,255,255,0.05)',
              cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
            }}>
            {loading ? '⏳' : '↑'}
          </button>
        </div>
        <p className="text-white/15 text-[10px] text-center mt-2">Enter — отправить · Shift+Enter — новая строка</p>
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function NutritionPage() {
  const [tab, setTab] = useState<Tab>('wizard')

  return (
    <div className="min-h-screen">
      <TabNav tab={tab} setTab={setTab} />

      {tab === 'wizard'    && <GoalWizard onGoToKnowledge={() => setTab('knowledge')} />}
      {tab === 'knowledge' && <KnowledgeBase />}
      {tab === 'chat'      && <NutritionChat />}
    </div>
  )
}
