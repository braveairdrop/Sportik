'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'
import SearchModal from '@/components/SearchModal'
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
}

const sections = [
  {
    title: 'База клубов',
    desc: 'Спортивные клубы, секции и залы — полный каталог с адресами, рейтингами и контактами',
    href: '/map',
    icon: '🏟',
    accent: '#00B4D8',
    bg: 'rgba(0,180,216,0.07)',
    border: 'rgba(0,180,216,0.2)',
  },
  {
    title: 'Мероприятия',
    desc: 'Соревнования, турниры, марафоны и спортивные события в вашем городе',
    href: null,
    icon: '📅',
    accent: '#FF6B35',
    bg: 'rgba(255,107,53,0.07)',
    border: 'rgba(255,107,53,0.2)',
    scrollTo: 'events',
  },
  {
    title: 'Карта секций',
    desc: 'Интерактивная карта — найдите ближайшие спортивные объекты рядом с вами',
    href: null,
    icon: '🗺',
    accent: '#00C896',
    bg: 'rgba(0,200,150,0.07)',
    border: 'rgba(0,200,150,0.2)',
    openMap: true,
  },
]

const sportColors: Record<string, string> = {
  'Бег': '#FF6B35',
  'Бокс': '#E040FB',
  'Велоспорт': '#00B4D8',
  'Плавание': '#00C896',
  'Дзюдо': '#A78BFA',
  'Футбол': '#69F0AE',
  'Фитнес': '#FFD93D',
  'Волейбол': '#FF6584',
  'Баскетбол': '#FFA040',
  'Теннис': '#00E5FF',
  'CrossFit': '#FF4444',
  'Борьба': '#C8A2C8',
}

const SPORT_FILTERS = ['Все', 'Бег', 'Футбол', 'Бокс', 'Плавание', 'Велоспорт', 'Фитнес', 'Дзюдо', 'Волейбол']

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
}

function daysLeft(iso: string) {
  const diff = Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)
  if (diff === 0) return 'Сегодня'
  if (diff === 1) return 'Завтра'
  return `Через ${diff} дн.`
}

export default function AdultPage() {
  const [mapOpen, setMapOpen] = useState(false)
  const [city, setCity] = useState<string | null>(null)
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'denied' | 'done'>('idle')
  const [events, setEvents] = useState<SportEvent[]>([])
  const [eventsLoading, setEventsLoading] = useState(false)
  const [sportFilter, setSportFilter] = useState('Все')

  useEffect(() => {
    if (!navigator.geolocation) { setLocationStatus('denied'); return }
    setLocationStatus('loading')
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(`/api/reverse-geocode?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`)
          const data = await res.json()
          const detectedCity = data.city ?? null
          setCity(detectedCity)
          setLocationStatus('done')
          if (detectedCity) fetchEvents(detectedCity)
        } catch {
          setLocationStatus('done')
        }
      },
      () => setLocationStatus('denied')
    )
  }, [])

  async function fetchEvents(cityName: string) {
    setEventsLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from('events')
      .select('*')
      .ilike('city', `%${cityName}%`)
      .gte('event_date', new Date().toISOString())
      .order('event_date', { ascending: true })
      .limit(12)
    setEvents(data ?? [])
    setEventsLoading(false)
  }

  const filteredEvents = useMemo(() => {
    if (sportFilter === 'Все') return events
    return events.filter(e => e.sport_type === sportFilter)
  }, [events, sportFilter])

  const availableSports = useMemo(() => {
    const types = new Set(events.map(e => e.sport_type).filter(Boolean) as string[])
    return SPORT_FILTERS.filter(f => f === 'Все' || types.has(f))
  }, [events])

  return (
    <>
      {mapOpen && <SearchModal onClose={() => setMapOpen(false)} />}

      {/* Кнопка назад */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/70 transition-colors">
          ← Главная
        </Link>
      </div>

      <div className="min-h-screen">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-8">
          <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-4">Взрослый спорт</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Спортивный<br />
            <span style={{ background: 'linear-gradient(90deg, #00B4D8, #00C896)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              портал
            </span>
          </h1>
          <p className="text-white/35 text-base max-w-xl leading-relaxed">
            База спортивных клубов и секций, карта заведений и афиша мероприятий — всё в одном месте
          </p>
        </section>

        {/* Основные разделы */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sections.map(s => {
              const inner = (
                <div
                  className="rounded-2xl border p-7 flex flex-col gap-4 transition-all hover:scale-[1.02] relative overflow-hidden group cursor-pointer h-full"
                  style={{ background: s.bg, borderColor: s.border }}
                >
                  <div className="absolute -bottom-6 -right-6 text-[90px] opacity-[0.06] select-none group-hover:scale-110 transition-transform duration-500">
                    {s.icon}
                  </div>
                  <span className="text-4xl">{s.icon}</span>
                  <div>
                    <h3 className="text-xl font-black text-white mb-2">{s.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                  <span className="text-xs font-bold tracking-[0.25em] uppercase mt-auto" style={{ color: s.accent }}>
                    Открыть →
                  </span>
                </div>
              )

              if (s.openMap) return (
                <button key={s.title} onClick={() => setMapOpen(true)} className="text-left h-full">{inner}</button>
              )
              if (s.scrollTo) return (
                <button key={s.title} onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })} className="text-left h-full">{inner}</button>
              )
              if (s.href) return <Link key={s.title} href={s.href} className="h-full">{inner}</Link>
              return <div key={s.title}>{inner}</div>
            })}
          </div>
        </section>

        {/* Мероприятия */}
        <section id="events" className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-1">Афиша</p>
              <h2 className="text-xl font-black text-white">
                Мероприятия{city ? ` в городе ${city}` : ' рядом с вами'}
              </h2>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Смена города */}
              {locationStatus === 'done' && city && (
                <button
                  onClick={() => setLocationStatus('denied')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border border-white/10 text-white/40 hover:text-white/70 hover:border-white/20 transition-all"
                >
                  📍 {city} ↕
                </button>
              )}

              {locationStatus === 'idle' && (
                <button
                  onClick={() => {
                    setLocationStatus('loading')
                    navigator.geolocation.getCurrentPosition(
                      async (pos) => {
                        const res = await fetch(`/api/reverse-geocode?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`)
                        const data = await res.json()
                        setCity(data.city)
                        setLocationStatus('done')
                        if (data.city) fetchEvents(data.city)
                      },
                      () => setLocationStatus('denied')
                    )
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-all"
                >
                  📍 Определить город
                </button>
              )}

              {locationStatus === 'loading' && (
                <span className="text-white/30 text-sm flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-full border-2 border-white/20 border-t-white/60 animate-spin" />
                  Определяем...
                </span>
              )}
            </div>
          </div>

          {/* Фильтр по виду спорта */}
          {locationStatus === 'done' && events.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
              {availableSports.map(s => {
                const isActive = sportFilter === s
                const color = s === 'Все' ? '#FFD700' : (sportColors[s] ?? '#78909C')
                return (
                  <button
                    key={s}
                    onClick={() => setSportFilter(s)}
                    className="flex-none px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
                    style={{
                      borderColor: isActive ? `${color}55` : 'rgba(255,255,255,0.08)',
                      background: isActive ? `${color}15` : 'transparent',
                      color: isActive ? color : 'rgba(255,255,255,0.4)',
                    }}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          )}

          {/* Отказ в геолокации — выбор города */}
          {locationStatus === 'denied' && (
            <div className="rounded-2xl border border-white/8 p-8 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-3xl mb-3">📍</p>
              <p className="text-white/50 text-sm mb-4">Выберите город:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {['Москва', 'Санкт-Петербург', 'Казань', 'Екатеринбург', 'Новосибирск'].map(c => (
                  <button
                    key={c}
                    onClick={() => { setCity(c); setLocationStatus('done'); fetchEvents(c) }}
                    className="px-4 py-2 rounded-xl border border-white/10 text-sm text-white/60 hover:text-white hover:border-white/25 transition-all"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Загрузка */}
          {eventsLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-white/6 p-6 animate-pulse" style={{ background: 'rgba(255,255,255,0.02)', minHeight: 160 }} />
              ))}
            </div>
          )}

          {/* Список событий */}
          {!eventsLoading && locationStatus === 'done' && filteredEvents.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.map(ev => {
                const color = sportColors[ev.sport_type ?? ''] ?? '#78909C'
                return (
                  <div
                    key={ev.id}
                    className="rounded-2xl border p-6 flex flex-col gap-3 transition-all hover:scale-[1.01] relative overflow-hidden"
                    style={{ background: `${color}09`, borderColor: `${color}30` }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                        style={{ background: `${color}20`, color }}>
                        {ev.sport_type ?? 'Спорт'}
                      </span>
                      <span className="text-[10px] font-semibold text-white/40 whitespace-nowrap">
                        {daysLeft(ev.event_date)}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-white leading-snug">{ev.title}</h3>
                    {ev.description && (
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{ev.description}</p>
                    )}
                    <div className="mt-auto space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-white/40">
                        <span>🗓</span>{formatDate(ev.event_date)}
                      </div>
                      {ev.address && (
                        <div className="flex items-center gap-2 text-xs text-white/35">
                          <span>📍</span><span className="truncate">{ev.address}</span>
                        </div>
                      )}
                      {ev.organizer && (
                        <div className="flex items-center gap-2 text-xs text-white/30">
                          <span>👤</span>{ev.organizer}
                        </div>
                      )}
                    </div>
                    {ev.url && (
                      <a href={ev.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-bold tracking-widest uppercase mt-1" style={{ color }}>
                        Подробнее →
                      </a>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Нет событий для фильтра */}
          {!eventsLoading && locationStatus === 'done' && events.length > 0 && filteredEvents.length === 0 && (
            <div className="rounded-2xl border border-white/8 p-8 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-3xl mb-3">🏟</p>
              <p className="text-white/40 text-sm mb-3">Мероприятий по виду «{sportFilter}» не найдено</p>
              <button onClick={() => setSportFilter('Все')} className="text-xs text-white/40 hover:text-white underline underline-offset-2 transition-colors">
                Показать все
              </button>
            </div>
          )}

          {/* Нет событий в городе */}
          {!eventsLoading && locationStatus === 'done' && events.length === 0 && city && (
            <div className="rounded-2xl border border-white/8 p-10 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-3xl mb-3">🏟</p>
              <p className="text-white/40 text-sm">В городе {city} пока нет предстоящих мероприятий</p>
            </div>
          )}

          {locationStatus === 'idle' && (
            <div className="rounded-2xl border border-white/8 p-10 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-3xl mb-3">📍</p>
              <p className="text-white/40 text-sm">Нажмите «Определить город», чтобы увидеть события рядом</p>
            </div>
          )}
        </section>

        {/* Баннер */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="rounded-2xl border border-white/10 p-8 relative overflow-hidden" style={{ background: 'rgba(255,215,0,0.04)' }}>
            <div className="absolute -bottom-10 -right-10 text-[160px] opacity-[0.04] select-none">🏋</div>
            <p className="text-xs font-bold tracking-[0.25em] uppercase mb-3" style={{ color: '#FFD70099' }}>Для организаций</p>
            <h3 className="text-2xl font-bold text-white mb-2">Добавьте свой клуб в базу</h3>
            <p className="text-white/40 text-sm max-w-lg leading-relaxed mb-5">
              Секции, фитнес-залы, бассейны, стадионы — разместите бесплатно и привлекайте новых участников
            </p>
            <Link href="/dashboard/organization/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.03]"
              style={{ background: 'rgba(255,215,0,0.12)', border: '1px solid rgba(255,215,0,0.3)', color: '#FFD700' }}>
              Добавить клуб →
            </Link>
          </div>
        </section>

        <footer className="border-t border-white/5 py-10 flex flex-col items-center gap-3">
          <Logo size="md" href="/" />
          <p className="text-white/20 text-xs tracking-[0.3em] uppercase">Взрослый спорт</p>
        </footer>
      </div>
    </>
  )
}
