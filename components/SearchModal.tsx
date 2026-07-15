'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { createClient } from '@/lib/supabase/client'
import type { MapOrg } from './FullMap'

const FullMap = dynamic(() => import('./FullMap'), { ssr: false })

const categoryColors: Record<string, string> = {
  'Спорт': '#FF6B35',
  'Творчество': '#E040FB',
  'Обучение': '#00B4D8',
  'Логопедия': '#00C896',
  'Психология': '#A78BFA',
  'Музыка': '#FFD93D',
  'Танцы': '#FF6584',
  'Программирование': '#00E5FF',
  'Иностранные языки': '#69F0AE',
  'Прочее': '#78909C',
}

const SPORT_TYPES = ['Все виды', 'Футбол', 'Гимнастика', 'Плавание', 'Единоборства', 'Танцы', 'Хоккей', 'Теннис', 'Велоспорт', 'Лёгкая атлетика', 'Творчество', 'Музыка', 'Обучение', 'Логопедия', 'Психология']

type Review = { score: number; user_id: string; text: string | null; created_at: string }

type Org = {
  id: string
  name: string
  type: string
  city: string
  country: string
  lat: number | null
  lng: number | null
  description: string | null
  phone: string | null
  website: string | null
  services: { title: string; category: string }[]
  reviews: Review[]
}

const orgIcon = (type: string) =>
  type === 'Спортивная секция' ? '🏃'
  : type === 'Образовательный центр' ? '📚'
  : type === 'Творческая студия' ? '🎨'
  : type === 'Репетитор' ? '✏️'
  : type === 'Детский клуб' ? '🎈' : '⭐'

function computeRating(reviews: Review[]) {
  if (!reviews.length) return { avg: null, count: 0 }
  const avg = reviews.reduce((s, r) => s + r.score, 0) / reviews.length
  return { avg, count: reviews.length }
}

function StarsDisplay({ avg, count, size = 14 }: { avg: number | null; count: number; size?: number }) {
  if (!avg || count === 0) {
    return <span className="text-white/45 text-[10px]">Нет оценок</span>
  }
  const rounded = Math.round(avg)
  const word = count === 1 ? 'оценка' : count >= 2 && count <= 4 ? 'оценки' : 'оценок'
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex" style={{ fontSize: size }}>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} style={{ color: i < rounded ? '#FFD700' : 'rgba(255,255,255,0.15)' }}>★</span>
        ))}
      </div>
      <span className="text-[10px] text-white/65">{avg.toFixed(1)} · {count} {word}</span>
    </div>
  )
}

function InteractiveStars({
  orgId, reviews, userId,
  onRate,
}: {
  orgId: string
  reviews: Review[]
  userId: string | null
  onRate: (orgId: string, score: number) => void
}) {
  const [hover, setHover] = useState(0)
  const myScore = userId ? (reviews.find(r => r.user_id === userId)?.score ?? 0) : 0
  const { avg, count } = computeRating(reviews)

  return (
    <div>
      <div className="flex items-center gap-1 mb-1">
        {Array.from({ length: 5 }, (_, i) => {
          const star = i + 1
          const filled = star <= (hover || myScore)
          return (
            <button
              key={star}
              onMouseEnter={() => userId && setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => userId && onRate(orgId, star)}
              title={userId ? `Оценить: ${star} из 5` : 'Войдите чтобы оставить оценку'}
              className="transition-transform hover:scale-110"
              style={{
                fontSize: 22,
                color: filled ? '#FFD700' : 'rgba(255,255,255,0.15)',
                cursor: userId ? 'pointer' : 'default',
                lineHeight: 1,
                background: 'none',
                border: 'none',
                padding: '0 1px',
              }}
            >
              ★
            </button>
          )
        })}
        {myScore > 0 && (
          <span className="text-[10px] text-white/55 ml-1">Ваша оценка</span>
        )}
      </div>
      {avg !== null && (
        <p className="text-[10px] text-white/55">{avg.toFixed(1)} из 5 · {count} {count === 1 ? 'оценка' : count < 5 ? 'оценки' : 'оценок'}</p>
      )}
      {!userId && (
        <Link href="/auth/login" className="text-[10px] text-white/55 hover:text-white/75 transition-colors">
          Войдите чтобы оценить →
        </Link>
      )}
    </div>
  )
}

function ReviewForm({
  orgId, userId, existingReview, onSaved,
}: {
  orgId: string
  userId: string | null
  existingReview: Review | undefined
  onSaved: (orgId: string, review: Review) => void
}) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState(existingReview?.text ?? '')
  const [saving, setSaving] = useState(false)

  if (!userId) return null

  const handleSave = async () => {
    if (!text.trim()) return
    setSaving(true)
    const supabase = createClient()
    const score = existingReview?.score ?? 5
    const { data, error } = await supabase
      .from('reviews')
      .upsert({ org_id: orgId, user_id: userId, score, text: text.trim(), updated_at: new Date().toISOString() }, { onConflict: 'org_id,user_id' })
      .select()
      .single()
    setSaving(false)
    if (!error && data) {
      onSaved(orgId, data as Review)
      setOpen(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="text-[10px] text-white/55 hover:text-white/60 transition-colors mt-1"
      >
        {existingReview?.text ? '✏️ Редактировать отзыв' : '+ Написать отзыв'}
      </button>
    )
  }

  return (
    <div className="mt-2 space-y-2">
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Поделитесь впечатлениями об организации..."
        rows={3}
        className="w-full px-3 py-2 rounded-xl text-white text-xs outline-none border border-white/10 focus:border-white/25 transition-colors resize-none placeholder-white/20"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />
      <div className="flex gap-2">
        <button
          onClick={handleSave}
          disabled={saving || !text.trim()}
          className="flex-1 py-1.5 rounded-lg text-xs font-bold text-black transition-opacity disabled:opacity-40"
          style={{ background: '#FFD700' }}
        >
          {saving ? 'Сохраняю...' : 'Опубликовать'}
        </button>
        <button
          onClick={() => { setOpen(false); setText(existingReview?.text ?? '') }}
          className="px-3 py-1.5 rounded-lg text-xs text-white/65 hover:text-white/70 transition-colors border border-white/10"
        >
          Отмена
        </button>
      </div>
    </div>
  )
}

function ReviewsList({ reviews }: { reviews: Review[] }) {
  const withText = reviews.filter(r => r.text).slice(0, 3)
  if (!withText.length) return null
  return (
    <div className="mt-3 space-y-2">
      <p className="text-[10px] text-white/55 uppercase tracking-wider">Отзывы</p>
      {withText.map((r, i) => (
        <div key={i} className="rounded-xl p-2.5 border border-white/5" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="flex items-center gap-1 mb-1">
            {Array.from({ length: 5 }, (_, j) => (
              <span key={j} style={{ fontSize: 11, color: j < r.score ? '#FFD700' : 'rgba(255,255,255,0.15)' }}>★</span>
            ))}
            <span className="text-[9px] text-white/45 ml-1">
              {new Date(r.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
            </span>
          </div>
          <p className="text-[11px] text-white/75 leading-relaxed">{r.text}</p>
        </div>
      ))}
    </div>
  )
}

export default function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [sport, setSport] = useState('Все виды')
  const [ageGroup, setAgeGroup] = useState('Все возрасты')
  const [results, setResults] = useState<Org[]>([])
  const [all, setAll] = useState<Org[]>([])
  const [countries, setCountries] = useState<string[]>([])
  const [cities, setCities] = useState<string[]>([])
  const [hoveredOrg, setHoveredOrg] = useState<MapOrg | null>(null)
  const [selectedOrg, setSelectedOrg] = useState<MapOrg | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsListRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null))

    const load = async () => {
      // Пробуем с отзывами; если таблица reviews ещё не создана — грузим без них
      const { data, error } = await supabase
        .from('organizations')
        .select('id, name, type, city, country, lat, lng, description, phone, website, services(title, category), reviews(score, user_id, text, created_at)')
        .order('created_at', { ascending: false })
        .limit(500)

      let orgs: any[]
      if (error) {
        const { data: fallback } = await supabase
          .from('organizations')
          .select('id, name, type, city, country, lat, lng, description, phone, website, services(title, category)')
          .order('created_at', { ascending: false })
          .limit(500)
        orgs = (fallback ?? []).map((o: any) => ({ ...o, reviews: [] }))
      } else {
        orgs = (data ?? []).map((o: any) => ({ ...o, reviews: o.reviews ?? [] }))
      }

      setAll(orgs)
      setCountries([...new Set(orgs.map((o: Org) => o.country).filter(Boolean))] as string[])
      setCities([...new Set(orgs.map((o: Org) => o.city).filter(Boolean))] as string[])
    }
    load()
  }, [])

  const handleRate = async (orgId: string, score: number) => {
    if (!userId) return
    const supabase = createClient()
    await supabase
      .from('reviews')
      .upsert({ org_id: orgId, user_id: userId, score, updated_at: new Date().toISOString() }, { onConflict: 'org_id,user_id' })
    setAll(prev => prev.map(o => {
      if (o.id !== orgId) return o
      const existing = o.reviews.find(r => r.user_id === userId)
      const reviews = existing
        ? o.reviews.map(r => r.user_id === userId ? { ...r, score } : r)
        : [...o.reviews, { score, user_id: userId, text: null, created_at: new Date().toISOString() }]
      return { ...o, reviews }
    }))
  }

  const handleReviewSaved = (orgId: string, review: Review) => {
    setAll(prev => prev.map(o => {
      if (o.id !== orgId) return o
      const existing = o.reviews.find(r => r.user_id === userId)
      const reviews = existing
        ? o.reviews.map(r => r.user_id === userId ? review : r)
        : [...o.reviews, review]
      return { ...o, reviews }
    }))
  }

  const AGE_GROUPS = ['Все возрасты', '3–6 лет', '6–10 лет', '10–14 лет', '14+ лет']
  const AGE_KEYWORDS: Record<string, string[]> = {
    '3–6 лет': ['3', '4', '5', '6', 'малыш', 'дошкол'],
    '6–10 лет': ['6', '7', '8', '9', '10', 'школьник'],
    '10–14 лет': ['10', '11', '12', '13', '14'],
    '14+ лет': ['14', '15', '16', '17', 'подрост'],
  }

  const hasFilters = query.trim() || country || city || sport !== 'Все виды' || ageGroup !== 'Все возрасты'

  useEffect(() => {
    if (!hasFilters) { setResults([]); return }
    const q = query.toLowerCase()
    setResults(
      all.filter(o => {
        const matchQuery = !q ||
          o.name.toLowerCase().includes(q) ||
          o.city.toLowerCase().includes(q) ||
          o.type.toLowerCase().includes(q) ||
          (o.description?.toLowerCase().includes(q) ?? false) ||
          o.services.some(s => s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))
        const matchCountry = !country || o.country?.toLowerCase().includes(country.toLowerCase())
        const matchCity = !city || o.city?.toLowerCase().includes(city.toLowerCase())
        const matchSport = sport === 'Все виды' ||
          o.services.some(s =>
            s.title.toLowerCase().includes(sport.toLowerCase()) ||
            s.category.toLowerCase().includes(sport.toLowerCase())
          ) || o.type.toLowerCase().includes(sport.toLowerCase())
        const keywords = AGE_KEYWORDS[ageGroup]
        const matchAge = !keywords || keywords.some(kw =>
          (o.description ?? '').toLowerCase().includes(kw) ||
          o.services.some(s => s.title.toLowerCase().includes(kw))
        )
        return matchQuery && matchCountry && matchCity && matchSport && matchAge
      })
    )
  }, [query, country, city, sport, ageGroup, all])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // При выборе маркера — прокручиваем карточку наверх и список к нужному элементу
  useEffect(() => {
    if (!selectedOrg) return
    cardRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    if (resultsListRef.current) {
      const el = resultsListRef.current.querySelector<HTMLElement>(`[data-org-id="${selectedOrg.id}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [selectedOrg?.id])

  const mapOrgs = useMemo<MapOrg[]>(() =>
    all
      .filter(o => o.lat && o.lng)
      .map(o => {
        const { avg, count } = computeRating(o.reviews)
        return { ...o, lat: o.lat!, lng: o.lng!, phone: o.phone, avgRating: avg, ratingCount: count }
      }),
    [all]
  )

  const activeOrg: MapOrg | null = hoveredOrg ?? selectedOrg
  const activeOrgFull = activeOrg ? all.find(o => o.id === activeOrg.id) : null

  const inputClass = "w-full px-3 py-2 rounded-xl text-white text-sm outline-none border border-white/10 focus:border-white/25 transition-colors placeholder-white/45"
  const inputStyle = { background: 'rgba(255,255,255,0.06)' }

  return (
    <div className="fixed inset-0 top-16 z-[998] flex flex-col" style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(12px)' }}>

      {/* Шапка */}
      <div className="flex-none px-4 pt-6 pb-3 max-w-6xl w-full mx-auto">
        <button onClick={onClose} className="flex items-center gap-2 text-white/65 hover:text-white/80 transition-colors text-sm mb-4">
          ← Назад
        </button>
        <div className="relative mb-3">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/55 text-lg">🔍</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Поиск по названию, описанию, типу..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-white text-base outline-none border border-white/15 focus:border-white/30 transition-colors"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div>
            <label className="block text-[10px] text-white/55 uppercase tracking-wider mb-1 px-1">Страна</label>
            <input value={country} onChange={e => setCountry(e.target.value)} placeholder="Россия, Беларусь..." list="countries-list" className={inputClass} style={inputStyle} />
            <datalist id="countries-list">{countries.map(c => <option key={c} value={c} />)}</datalist>
          </div>
          <div>
            <label className="block text-[10px] text-white/55 uppercase tracking-wider mb-1 px-1">Город</label>
            <input value={city} onChange={e => setCity(e.target.value)} placeholder="Москва, Минск..." list="cities-list" className={inputClass} style={inputStyle} />
            <datalist id="cities-list">{cities.map(c => <option key={c} value={c} />)}</datalist>
          </div>
          <div>
            <label className="block text-[10px] text-white/55 uppercase tracking-wider mb-1 px-1">Вид занятий</label>
            <select value={sport} onChange={e => setSport(e.target.value)} className={inputClass} style={inputStyle}>
              {SPORT_TYPES.map(s => <option key={s} value={s} style={{ background: '#111' }}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-white/55 uppercase tracking-wider">Возраст:</span>
            {AGE_GROUPS.map(g => (
              <button
                key={g}
                type="button"
                onClick={() => setAgeGroup(g)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all"
                style={{
                  background: ageGroup === g ? 'rgba(255,215,0,0.12)' : 'rgba(255,255,255,0.04)',
                  borderColor: ageGroup === g ? 'rgba(255,215,0,0.35)' : 'rgba(255,255,255,0.08)',
                  color: ageGroup === g ? '#FFD700' : 'rgba(255,255,255,0.35)',
                }}
              >
                {g}
              </button>
            ))}
          </div>
          <a
            href={`/search?q=${encodeURIComponent(query)}`}
            onClick={onClose}
            className="text-xs text-white/55 hover:text-white/60 transition-colors whitespace-nowrap flex-none"
          >
            Поиск по статьям →
          </a>
        </div>
      </div>

      {/* Основная область */}
      <div className="flex-1 min-h-0 flex gap-3 px-4 pb-4 max-w-6xl w-full mx-auto">

        {/* Левая панель */}
        <div className="w-72 flex-none flex flex-col gap-2">

          {/* Карточка при наведении/выборе */}
          <div ref={cardRef} className="rounded-2xl border border-white/10 flex-none overflow-y-auto" style={{ background: 'rgba(15,14,13,0.97)', maxHeight: '65%' }}>
            {activeOrgFull ? (
              <div className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex-none flex items-center justify-center text-lg"
                    style={{ background: (categoryColors[activeOrgFull.services[0]?.category] ?? '#78909C') + '20' }}
                  >
                    {orgIcon(activeOrgFull.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white text-sm leading-tight">{activeOrgFull.name}</p>
                    <p className="text-xs text-white/60 mt-0.5">{activeOrgFull.type}</p>
                  </div>
                </div>

                <div className="mb-3">
                  <StarsDisplay {...computeRating(activeOrgFull.reviews)} size={16} />
                </div>

                <div className="space-y-1.5 text-xs text-white/65 mb-3">
                  <p>📍 {activeOrgFull.city}{activeOrgFull.country ? `, ${activeOrgFull.country}` : ''}</p>
                  {activeOrgFull.phone && (
                    <a href={`tel:${activeOrgFull.phone}`} className="flex items-center gap-1.5 font-bold hover:opacity-80 transition-opacity" style={{ color: '#FFD700' }}>
                      📞 {activeOrgFull.phone}
                    </a>
                  )}
                  {activeOrgFull.services.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {activeOrgFull.services.slice(0, 4).map((s, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold"
                          style={{
                            background: (categoryColors[s.category] ?? '#78909C') + '20',
                            color: categoryColors[s.category] ?? '#78909C',
                          }}
                        >
                          {s.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Интерактивный рейтинг */}
                <div className="border-t border-white/5 pt-3 mb-3">
                  <p className="text-[10px] text-white/55 uppercase tracking-wider mb-2">Ваша оценка</p>
                  <InteractiveStars
                    orgId={activeOrgFull.id}
                    reviews={activeOrgFull.reviews}
                    userId={userId}
                    onRate={handleRate}
                  />
                  <ReviewForm
                    orgId={activeOrgFull.id}
                    userId={userId}
                    existingReview={userId ? activeOrgFull.reviews.find(r => r.user_id === userId) : undefined}
                    onSaved={handleReviewSaved}
                  />
                </div>

                {/* Отзывы других */}
                <ReviewsList reviews={activeOrgFull.reviews} />

                <Link
                  href={`/providers/${activeOrgFull.id}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-bold text-black hover:opacity-90 transition-opacity mt-3"
                  style={{ background: categoryColors[activeOrgFull.services[0]?.category] ?? '#FFD700' }}
                >
                  Открыть страницу →
                </Link>
              </div>
            ) : (
              <div className="p-5 text-center">
                <p className="text-2xl mb-2 opacity-30">🗺️</p>
                <p className="text-xs text-white/55">Наведите на маркер<br />чтобы увидеть информацию</p>
                <p className="text-xs text-white/40 mt-2">{mapOrgs.length} орг. на карте</p>
              </div>
            )}
          </div>

          {/* Результаты фильтра */}
          {hasFilters && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-center justify-between px-1 mb-1.5">
                <p className="text-[10px] text-white/55 uppercase tracking-wider">Найдено: {results.length}</p>
                <button
                  onClick={() => { setQuery(''); setCountry(''); setCity(''); setSport('Все виды') }}
                  className="text-[10px] text-white/55 hover:text-white/75 transition-colors"
                >
                  Сбросить ✕
                </button>
              </div>
              <div ref={resultsListRef} className="flex-1 rounded-2xl border border-white/10 overflow-y-auto" style={{ background: 'rgba(15,14,13,0.97)' }}>
                {results.length === 0 ? (
                  <div className="p-5 text-center text-white/55 text-xs">Ничего не найдено</div>
                ) : (
                  results.map((org, i) => {
                    const color = categoryColors[org.services[0]?.category] ?? '#78909C'
                    const isSelected = selectedOrg?.id === org.id
                    const { avg, count } = computeRating(org.reviews)
                    return (
                      <button
                        key={org.id}
                        data-org-id={org.id}
                        onClick={() => setSelectedOrg(isSelected ? null : (org as unknown as MapOrg))}
                        className="w-full flex items-start gap-3 px-4 py-3 text-left transition-all"
                        style={{
                          borderTop: i > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                          background: isSelected ? color + '14' : 'transparent',
                          borderLeft: isSelected ? `3px solid ${color}` : '3px solid transparent',
                        }}
                      >
                        <div className="w-8 h-8 rounded-lg flex-none flex items-center justify-center text-sm" style={{ background: color + '20' }}>
                          {orgIcon(org.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-white text-xs truncate">{org.name}</p>
                          <p className="text-[11px] text-white/60 truncate">{org.city}{org.country ? `, ${org.country}` : ''}</p>
                          <StarsDisplay avg={avg} count={count} size={11} />
                        </div>
                        {isSelected && <span className="flex-none mt-0.5 text-[10px] font-bold" style={{ color }}>→</span>}
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Карта */}
        <div className="flex-1 rounded-2xl overflow-hidden border border-white/10 relative">
          <FullMap
            orgs={mapOrgs}
            highlightedId={selectedOrg?.id ?? null}
            onHover={setHoveredOrg}
            onClickMarker={org => setSelectedOrg(prev => prev?.id === org.id ? null : org)}
          />
        </div>
      </div>
    </div>
  )
}
