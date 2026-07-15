'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

interface SportEvent {
  id: string
  title: string
  description: string | null
  city: string
  address: string | null
  event_date: string
  event_end: string | null
  sport_type: string | null
  organizer: string | null
  url: string | null
  source_name: string | null
  source_url: string | null
}

const sportColors: Record<string, string> = {
  'Бег': '#FF6B35', 'Бокс': '#E040FB', 'Велоспорт': '#00B4D8',
  'Плавание': '#00C896', 'Дзюдо': '#A78BFA', 'Футбол': '#69F0AE',
  'Фитнес': '#FFD93D', 'Волейбол': '#FF6584', 'Баскетбол': '#FFA040',
  'Теннис': '#00E5FF', 'CrossFit': '#FF4444', 'Борьба': '#C8A2C8',
}

function daysLeft(iso: string) {
  const diff = Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)
  if (diff === 0) return 'Сегодня'
  if (diff === 1) return 'Завтра'
  if (diff < 0) return 'Прошло'
  return `Через ${diff} дн.`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
  })
}

function hostname(url: string) {
  try { return new URL(url).hostname.replace('www.', '') }
  catch { return url }
}

type GeoStatus = 'idle' | 'loading' | 'done' | 'denied'

export default function EventsPage() {
  const [events, setEvents] = useState<SportEvent[]>([])
  const [loading, setLoading] = useState(true)

  // Город и геолокация
  const [cityInput, setCityInput] = useState('')
  const [activeCity, setActiveCity] = useState('') // пустая = все города
  const [detectedCity, setDetectedCity] = useState<string | null>(null)
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle')

  function requestGeo() {
    if (!navigator.geolocation) { setGeoStatus('denied'); return }
    setGeoStatus('loading')
    navigator.geolocation.getCurrentPosition(
      async pos => {
        try {
          const res = await fetch(
            `/api/reverse-geocode?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`
          )
          const data = await res.json()
          const city = data.city ?? null
          if (city) { setDetectedCity(city); setActiveCity(city); setCityInput(city) }
          setGeoStatus('done')
        } catch { setGeoStatus('denied') }
      },
      () => setGeoStatus('denied'),
      { timeout: 10000 }
    )
  }

  // Фильтры
  const [sportFilter, setSportFilter] = useState('Все')
  const [query, setQuery] = useState('')

  // Загрузка событий
  useEffect(() => {
    ;(async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('events')
        .select('*')
        .gte('event_date', new Date().toISOString())
        .order('event_date', { ascending: true })
        .limit(100)
      setEvents(data ?? [])
      setLoading(false)
    })()
  }, [])


  // Уникальные виды спорта из загруженных событий
  const sportTypes = useMemo(() => {
    const types = [...new Set(events.map(e => e.sport_type).filter(Boolean) as string[])]
    return ['Все', ...types]
  }, [events])

  // Города из загруженных событий (для подсказок)
  const citySuggestions = useMemo(() => {
    const all = [...new Set(events.map(e => e.city).filter(Boolean))]
    if (!cityInput.trim()) return all.slice(0, 8)
    return all.filter(c => c.toLowerCase().includes(cityInput.toLowerCase())).slice(0, 6)
  }, [events, cityInput])

  const [showSuggestions, setShowSuggestions] = useState(false)

  // Фильтрация
  const { filtered, noLocalEvents } = useMemo(() => {
    const bySport = (e: SportEvent) =>
      sportFilter === 'Все' || e.sport_type === sportFilter
    const byQuery = (e: SportEvent) =>
      !query || [e.title, e.description ?? '', e.organizer ?? '', e.address ?? '']
        .some(t => t.toLowerCase().includes(query.toLowerCase()))

    // Сначала пробуем с фильтром по городу
    if (activeCity) {
      const withCity = events.filter(e =>
        e.city.toLowerCase().includes(activeCity.toLowerCase()) && bySport(e) && byQuery(e)
      )
      // Если в этом городе нет событий — показываем все с пометкой
      if (withCity.length === 0) {
        return { filtered: events.filter(e => bySport(e) && byQuery(e)), noLocalEvents: true }
      }
      return { filtered: withCity, noLocalEvents: false }
    }

    return {
      filtered: events.filter(e => bySport(e) && byQuery(e)),
      noLocalEvents: false,
    }
  }, [events, activeCity, sportFilter, query])

  function applyCity(c: string) {
    setActiveCity(c)
    setCityInput(c)
    setShowSuggestions(false)
  }

  function clearCity() {
    setActiveCity('')
    setCityInput('')
    setDetectedCity(null)
  }

  return (
    <div className="min-h-screen">
      {/* Назад + кнопка добавить */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/70 transition-colors">
          ← Главная
        </Link>
        <Link href="/dashboard/events"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90 transition-opacity"
          style={{ background: '#FF6B35' }}>
          + Добавить мероприятие
        </Link>
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 py-8 text-center"
        style={{ background: 'linear-gradient(180deg, rgba(255,107,53,0.06) 0%, transparent 100%)' }}>
        <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-3">Афиша</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Спортивные мероприятия</h1>
        <p className="text-white/35 text-sm mb-6">Соревнования, турниры, марафоны — все предстоящие события</p>

        {/* Поиск по названию */}
        <div className="max-w-lg mx-auto relative mb-3">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Название, организатор, адрес..."
            style={{
              width: '100%', padding: '13px 44px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)',
              color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,107,53,0.4)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
          />
          {query && (
            <button onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">✕</button>
          )}
        </div>

        {/* Поиск по городу */}
        <div className="max-w-lg mx-auto relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">📍</span>
          <input
            value={cityInput}
            onChange={e => { setCityInput(e.target.value); setActiveCity(e.target.value); setShowSuggestions(true) }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,107,53,0.4)'; setShowSuggestions(true) }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; setTimeout(() => setShowSuggestions(false), 150) }}
            placeholder="Введите город или разрешите геолокацию..."
            style={{
              width: '100%', padding: '13px 44px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)',
              color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box',
            }}
          />
          {cityInput && (
            <button onClick={clearCity}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">✕</button>
          )}

          {/* Подсказки городов */}
          {showSuggestions && citySuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 rounded-xl border border-white/10 overflow-hidden z-20"
              style={{ background: 'rgba(20,20,20,0.98)', backdropFilter: 'blur(16px)' }}>
              {citySuggestions.map(c => (
                <button key={c} onMouseDown={() => applyCity(c)}
                  className="w-full text-left px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-white/30 text-xs">📍</span>{c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Геостатус */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {geoStatus === 'idle' && (
            <button onClick={requestGeo}
              className="text-xs px-4 py-2 rounded-xl border border-white/12 text-white/50 hover:text-white hover:border-white/25 transition-all flex items-center gap-1.5">
              📍 Найти мероприятия рядом со мной
            </button>
          )}
          {geoStatus === 'loading' && (
            <span className="text-xs text-white/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60 animate-pulse inline-block" />
              Определяем ваш город...
            </span>
          )}
          {geoStatus === 'done' && detectedCity && (
            <span className="text-xs text-green-400/70 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/70 inline-block" />
              Показаны события в: <b className="text-white/60">{detectedCity}</b>
              <button onClick={clearCity} className="text-white/25 hover:text-white/50 ml-1">✕</button>
            </span>
          )}
          {geoStatus === 'denied' && (
            <span className="text-xs text-white/20">Геолокация недоступна — введите город в поле выше</span>
          )}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">

        {/* Фильтры спорта */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
          {sportTypes.map(s => {
            const color = s === 'Все' ? '#FFD700' : (sportColors[s] ?? '#78909C')
            const isActive = sportFilter === s
            return (
              <button key={s} onClick={() => setSportFilter(s)}
                className="flex-none px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
                style={{
                  borderColor: isActive ? `${color}55` : 'rgba(255,255,255,0.08)',
                  background: isActive ? `${color}15` : 'transparent',
                  color: isActive ? color : 'rgba(255,255,255,0.4)',
                }}>
                {s}
              </button>
            )
          })}
        </div>

        {/* Баннер: в вашем городе нет событий */}
        {noLocalEvents && activeCity && (
          <div className="rounded-xl border border-yellow-400/15 px-4 py-3 mb-4 flex items-start gap-3"
            style={{ background: 'rgba(255,215,0,0.05)' }}>
            <span className="text-lg flex-shrink-0">🌍</span>
            <div>
              <p className="text-yellow-300/70 text-sm font-semibold">
                В городе «{activeCity}» событий пока нет
              </p>
              <p className="text-white/30 text-xs mt-0.5">
                Показаны все доступные мероприятия. Добавьте своё через личный кабинет!
              </p>
            </div>
            <button onClick={clearCity} className="ml-auto text-white/20 hover:text-white/50 flex-shrink-0">✕</button>
          </div>
        )}

        {/* Счётчик */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-white/20 text-xs">
            {filtered.length} мероприятий
            {activeCity && !noLocalEvents ? ` в городе «${activeCity}»` : ' по всем городам'}
          </p>
          {activeCity && (
            <button onClick={clearCity} className="text-xs text-white/25 hover:text-white/50 transition-colors">
              Все города ✕
            </button>
          )}
        </div>

        {/* Скелетон */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="rounded-2xl border border-white/6 p-6 animate-pulse h-52"
                style={{ background: 'rgba(255,255,255,0.02)' }} />
            ))}
          </div>
        )}

        {/* Пусто */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">📅</p>
            <p className="text-white/30 text-sm mb-3">
              {activeCity
                ? `В городе «${activeCity}» мероприятий не найдено`
                : 'Мероприятия не найдены. Попробуйте сменить фильтры.'}
            </p>
            {activeCity && (
              <button onClick={clearCity}
                className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-2">
                Показать все города
              </button>
            )}
          </div>
        )}

        {/* Карточки */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(ev => {
              const color = sportColors[ev.sport_type ?? ''] ?? '#78909C'
              const dl = daysLeft(ev.event_date)
              const isNearby = detectedCity &&
                ev.city.toLowerCase().includes(detectedCity.toLowerCase())

              return (
                <div key={ev.id}
                  className="rounded-2xl border p-5 flex flex-col gap-3 transition-all hover:scale-[1.01] relative overflow-hidden"
                  style={{ background: `${color}09`, borderColor: `${color}30` }}>

                  {/* Шапка карточки */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                        style={{ background: `${color}20`, color }}>
                        {ev.sport_type ?? 'Спорт'}
                      </span>
                      {isNearby && (
                        <span className="text-[10px] font-bold px-2 py-1 rounded-full"
                          style={{ background: 'rgba(0,200,150,0.15)', color: '#00C896' }}>
                          📍 Рядом
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold whitespace-nowrap flex-shrink-0"
                      style={{
                        color: dl === 'Сегодня' ? '#00C896'
                          : dl === 'Завтра' ? '#FFD700'
                          : 'rgba(255,255,255,0.4)',
                      }}>
                      {dl}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-white leading-snug">{ev.title}</h3>
                  {ev.description && (
                    <p className="text-white/40 text-xs leading-relaxed">{ev.description}</p>
                  )}

                  {/* Детали */}
                  <div className="mt-auto space-y-1.5">
                    <div className="flex items-start gap-2 text-xs text-white/40">
                      <span className="flex-shrink-0">🗓</span>{formatDate(ev.event_date)}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-white/35">
                      <span className="flex-shrink-0">📍</span>
                      <span>
                        <span className="font-medium" style={{ color }}>{ev.city}</span>
                        {ev.address && <span className="text-white/25"> · {ev.address}</span>}
                      </span>
                    </div>
                    {ev.organizer && (
                      <div className="flex items-start gap-2 text-xs text-white/30">
                        <span className="flex-shrink-0">👤</span>{ev.organizer}
                      </div>
                    )}
                  </div>

                  {/* Ссылки */}
                  <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                    {ev.url && (
                      <a href={ev.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-bold tracking-widest uppercase" style={{ color }}>
                        Подробнее →
                      </a>
                    )}

                    {/* Источник */}
                    {(ev.source_name || ev.source_url) && (
                      <div className="flex items-center gap-1 text-[10px] text-white/25 ml-auto">
                        <span>Источник:</span>
                        {ev.source_url ? (
                          <a href={ev.source_url} target="_blank" rel="noopener noreferrer"
                            className="text-white/35 hover:text-white/60 transition-colors underline underline-offset-2">
                            {ev.source_name ?? hostname(ev.source_url)}
                          </a>
                        ) : (
                          <span className="text-white/35">{ev.source_name}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
