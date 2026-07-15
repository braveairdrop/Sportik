'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type Training = {
  id: string
  user_id: string
  title: string
  description: string | null
  sport_type: string
  level: string
  format: string
  duration: number | null
  max_participants: number | null
  price: number | null
  price_negotiable: boolean
  currency: string
  schedule: string | null
  platform: string | null
  image_url: string | null
  created_at: string
  trainer_name?: string
  trainer_telegram?: string
}

const SPORT_TYPES = [
  'Все', 'Футбол', 'Бокс', 'ММА', 'Фитнес', 'Йога', 'Бег',
  'Плавание', 'Велоспорт', 'Баскетбол', 'Волейбол', 'Теннис', 'Другое',
]

const LEVEL_LABEL: Record<string, { label: string; color: string }> = {
  any:          { label: 'Любой уровень', color: '#78909C' },
  beginner:     { label: 'Новичок',       color: '#00C896' },
  intermediate: { label: 'Средний',       color: '#FFD700' },
  advanced:     { label: 'Продвинутый',   color: '#FF9800' },
}

const FORMAT_LABEL: Record<string, string> = {
  individual: '👤 Индивидуально',
  group:      '👥 Группа',
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', RUB: '₽', KZT: '₸',
  UAH: '₴', BYN: 'Br', CNY: '¥', TRY: '₺',
}

function formatPrice(price: number | null, negotiable: boolean, currency: string) {
  if (!price) return negotiable ? 'По договорённости' : 'Бесплатно'
  const sym = CURRENCY_SYMBOLS[currency] ?? currency
  const formatted = `${sym}${new Intl.NumberFormat('en').format(price)}`
  return negotiable ? `${formatted} (договорная)` : formatted
}

function timeAgo(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 3600) return `${Math.floor(diff / 60)} мин. назад`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ч. назад`
  return `${Math.floor(diff / 86400)} дн. назад`
}

export default function OnlinePage() {
  const [trainings, setTrainings] = useState<Training[]>([])
  const [loading, setLoading] = useState(true)
  const [sport, setSport] = useState('Все')
  const [query, setQuery] = useState('')
  const [formatFilter, setFormatFilter] = useState<'all' | 'individual' | 'group'>('all')

  useEffect(() => {
    ;(async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('online_trainings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(200)

      const rows: Training[] = data ?? []

      if (rows.length > 0) {
        const uids = [...new Set(rows.map(t => t.user_id))]
        const { data: profiles } = await supabase
          .from('user_profiles')
          .select('id, display_name, telegram')
          .in('id', uids)

        const nameMap: Record<string, string> = {}
        const tgMap: Record<string, string> = {}
        profiles?.forEach((p: any) => {
          if (p.display_name) nameMap[p.id] = p.display_name
          if (p.telegram) tgMap[p.id] = p.telegram
        })
        rows.forEach(t => {
          t.trainer_name = nameMap[t.user_id]
          t.trainer_telegram = tgMap[t.user_id]
        })
      }

      setTrainings(rows)
      setLoading(false)
    })()
  }, [])

  const filtered = useMemo(() => {
    let r = trainings
    if (sport !== 'Все') r = r.filter(t => t.sport_type === sport)
    if (formatFilter !== 'all') r = r.filter(t => t.format === formatFilter)
    if (query) r = r.filter(t =>
      [t.title, t.description ?? '', t.sport_type, t.trainer_name ?? '']
        .some(s => s.toLowerCase().includes(query.toLowerCase()))
    )
    return r
  }, [trainings, sport, formatFilter, query])

  return (
    <div className="min-h-screen">

      {/* Шапка */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between">
        <Link href="/" className="text-sm text-white/30 hover:text-white/60 transition-colors">← Главная</Link>
        <Link href="/dashboard/online"
          className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
          style={{ background: '#FFD700' }}>
          + Разместить тренировку
        </Link>
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 py-8 text-center"
        style={{ background: 'linear-gradient(180deg, rgba(255,215,0,0.06) 0%, transparent 100%)' }}>
        <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-2">Sportik Online</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Онлайн-тренировки</h1>
        <p className="text-white/35 text-sm">Занимайтесь со своим тренером из любой точки мира</p>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">

        {/* Поиск и фильтры */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Поиск тренировок..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/10 text-white text-sm placeholder-white/25 outline-none focus:border-white/25 transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)' }} />
          </div>
          <div className="flex gap-2">
            {(['all', 'individual', 'group'] as const).map(f => (
              <button key={f} onClick={() => setFormatFilter(f)}
                className="px-3 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
                style={{
                  borderColor: formatFilter === f ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)',
                  background: formatFilter === f ? 'rgba(255,215,0,0.1)' : 'transparent',
                  color: formatFilter === f ? '#FFD700' : 'rgba(255,255,255,0.4)',
                }}>
                {f === 'all' ? 'Все форматы' : FORMAT_LABEL[f]}
              </button>
            ))}
          </div>
        </div>

        {/* Виды спорта */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {SPORT_TYPES.map(s => (
            <button key={s} onClick={() => setSport(s)}
              className="flex-none px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
              style={{
                borderColor: sport === s ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)',
                background: sport === s ? 'rgba(255,215,0,0.1)' : 'transparent',
                color: sport === s ? '#FFD700' : 'rgba(255,255,255,0.4)',
              }}>
              {s}
            </button>
          ))}
        </div>

        <p className="text-white/20 text-xs mb-5">{filtered.length} тренировок</p>

        {/* Скелетон */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/6 animate-pulse h-56"
                style={{ background: 'rgba(255,255,255,0.02)' }} />
            ))}
          </div>
        )}

        {/* Пусто */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🎽</p>
            <p className="text-white/30 text-sm mb-4">Тренировок пока нет</p>
            <Link href="/dashboard/online"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-black"
              style={{ background: '#FFD700' }}>
              Разместить первую →
            </Link>
          </div>
        )}

        {/* Карточки */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(t => {
              const lvl = LEVEL_LABEL[t.level] ?? LEVEL_LABEL.any
              return (
                <div key={t.id}
                  className="rounded-2xl border border-white/8 overflow-hidden flex flex-col"
                  style={{ background: 'rgba(255,255,255,0.02)' }}>

                  {/* Фото или заглушка */}
                  <div className="h-36 relative overflow-hidden flex items-center justify-center text-5xl"
                    style={{ background: 'rgba(255,255,255,0.03)' }}>
                    {t.image_url
                      ? <img src={t.image_url} alt={t.title} className="w-full h-full object-cover" />
                      : <span className="opacity-20">🏋️</span>
                    }
                    {/* Формат */}
                    <span className="absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(0,0,0,0.55)', color: 'rgba(255,255,255,0.7)' }}>
                      {FORMAT_LABEL[t.format]}
                    </span>
                    {/* Уровень */}
                    <span className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: `${lvl.color}25`, color: lvl.color, border: `1px solid ${lvl.color}40` }}>
                      {lvl.label}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-white font-bold text-sm leading-snug">{t.title}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded-lg flex-shrink-0"
                        style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)' }}>
                        {t.sport_type}
                      </span>
                    </div>

                    {t.description && (
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{t.description}</p>
                    )}

                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/35">
                      {t.duration && <span>⏱ {t.duration} мин.</span>}
                      {t.schedule && <span>📅 {t.schedule}</span>}
                      {t.platform && <span>💻 {t.platform}</span>}
                      {t.max_participants && t.format === 'group' && (
                        <span>👥 до {t.max_participants} чел.</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                      <div>
                        <p className="text-yellow-400 font-black text-base">
                          {formatPrice(t.price, t.price_negotiable, t.currency)}
                        </p>
                        {t.price && !t.price_negotiable && (
                          <p className="text-white/25 text-[10px]">за занятие</p>
                        )}
                      </div>
                      {t.trainer_name && (
                        <p className="text-white/35 text-xs truncate max-w-[120px]">👤 {t.trainer_name}</p>
                      )}
                    </div>

                    {/* Кнопка связи */}
                    {t.trainer_telegram ? (
                      <a href={`https://t.me/${t.trainer_telegram.replace('@', '')}`}
                        target="_blank" rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-xl text-sm font-bold text-center transition-all hover:opacity-90"
                        style={{ background: 'rgba(255,215,0,0.12)', border: '1px solid rgba(255,215,0,0.25)', color: '#FFD700' }}>
                        ✉ Написать тренеру
                      </a>
                    ) : (
                      <div className="w-full py-2.5 rounded-xl text-sm text-center text-white/20 border border-white/5">
                        Контакт не указан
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
