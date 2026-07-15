'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type Listing = {
  id: string
  title: string
  description: string | null
  category: string
  condition: string
  price: number | null
  price_negotiable: boolean
  currency: string
  city: string | null
  country: string
  image_url: string | null
  created_at: string
  user_id: string
  seller_name?: string
}

const CATEGORIES = [
  'Все', 'Инвентарь', 'Одежда и обувь', 'Экипировка', 'Тренажеры',
  'Велоспорт', 'Зимний спорт', 'Единоборства', 'Спортивное питание', 'Другое',
]

const CAT_ICONS: Record<string, string> = {
  'Инвентарь': '⚽', 'Одежда и обувь': '👟', 'Экипировка': '🥊',
  'Тренажеры': '🏋️', 'Велоспорт': '🚴', 'Зимний спорт': '⛷️',
  'Единоборства': '🥋', 'Спортивное питание': '💊', 'Другое': '📦',
}

const CONDITION_LABEL: Record<string, { label: string; color: string }> = {
  new:      { label: 'Новый',           color: '#00C896' },
  like_new: { label: 'Как новый',       color: '#69F0AE' },
  good:     { label: 'Хорошее',         color: '#FFD700' },
  fair:     { label: 'Удовл.',          color: '#FF9800' },
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', RUB: '₽', KZT: '₸',
  UAH: '₴', BYN: 'Br', CNY: '¥', TRY: '₺',
}

function formatPrice(price: number | null, negotiable: boolean, currency: string) {
  if (!price) return negotiable ? 'Negotiable' : 'Free'
  const sym = CURRENCY_SYMBOLS[currency] ?? currency
  const formatted = `${sym}${new Intl.NumberFormat('en').format(price)}`
  return negotiable ? `${formatted} (nego.)` : formatted
}

function timeAgo(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 3600) return `${Math.floor(diff / 60)} мин. назад`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ч. назад`
  return `${Math.floor(diff / 86400)} дн. назад`
}

export default function MarketPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('Все')
  const [query, setQuery] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'price_asc' | 'price_desc'>('date')

  useEffect(() => {
    ;(async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('marketplace_listings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(200)

      const rows: Listing[] = data ?? []

      if (rows.length > 0) {
        const uids = [...new Set(rows.map(l => l.user_id))]
        const { data: profiles } = await supabase
          .from('user_profiles')
          .select('id, display_name')
          .in('id', uids)

        const nameMap: Record<string, string> = {}
        profiles?.forEach((p: any) => { if (p.display_name) nameMap[p.id] = p.display_name })

        rows.forEach(l => { l.seller_name = nameMap[l.user_id] })
      }

      setListings(rows)
      setLoading(false)
    })()
  }, [])

  const filtered = useMemo(() => {
    let r = listings
    if (category !== 'Все') r = r.filter(l => l.category === category)
    if (query) r = r.filter(l =>
      [l.title, l.description ?? '', l.city ?? '']
        .some(t => t.toLowerCase().includes(query.toLowerCase()))
    )
    if (cityFilter) r = r.filter(l =>
      (l.city ?? '').toLowerCase().includes(cityFilter.toLowerCase())
    )
    if (sortBy === 'price_asc') r = [...r].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
    if (sortBy === 'price_desc') r = [...r].sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    return r
  }, [listings, category, query, cityFilter, sortBy])

  return (
    <div className="min-h-screen">

      {/* Шапка */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between">
        <Link href="/" className="text-sm text-white/30 hover:text-white/60 transition-colors">← Главная</Link>
        <Link href="/dashboard/market"
          className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
          style={{ background: '#FFD700' }}>
          + Разместить объявление
        </Link>
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 py-8 text-center"
        style={{ background: 'linear-gradient(180deg, rgba(255,215,0,0.06) 0%, transparent 100%)' }}>
        <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-2">Sportik Market</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Маркетплейс</h1>
        <p className="text-white/35 text-sm">Покупайте и продавайте спортивные товары</p>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">

        {/* Поиск + фильтры */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Поиск товаров..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/10 bg-white/4 text-white text-sm placeholder-white/25 outline-none focus:border-white/25 transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)' }} />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">📍</span>
            <input value={cityFilter} onChange={e => setCityFilter(e.target.value)}
              placeholder="Город"
              className="w-full sm:w-40 pl-9 pr-4 py-2.5 rounded-xl border border-white/10 text-white text-sm placeholder-white/25 outline-none focus:border-white/25 transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)' }} />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
            className="px-3 py-2.5 rounded-xl border border-white/10 text-white text-sm outline-none"
            style={{ background: '#1a1a1e', color: '#fff' }}>
            <option value="date" style={{ background: '#1a1a1e' }}>Новые</option>
            <option value="price_asc" style={{ background: '#1a1a1e' }}>Дешевле</option>
            <option value="price_desc" style={{ background: '#1a1a1e' }}>Дороже</option>
          </select>
        </div>

        {/* Категории */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {CATEGORIES.map(cat => {
            const active = category === cat
            return (
              <button key={cat} onClick={() => setCategory(cat)}
                className="flex-none flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all"
                style={{
                  borderColor: active ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)',
                  background: active ? 'rgba(255,215,0,0.1)' : 'transparent',
                  color: active ? '#FFD700' : 'rgba(255,255,255,0.4)',
                }}>
                {cat !== 'Все' && <span>{CAT_ICONS[cat]}</span>}
                {cat}
              </button>
            )
          })}
        </div>

        {/* Счётчик */}
        <p className="text-white/20 text-xs mb-5">{filtered.length} объявлений</p>

        {/* Скелетон */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/6 animate-pulse h-64"
                style={{ background: 'rgba(255,255,255,0.02)' }} />
            ))}
          </div>
        )}

        {/* Пусто */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">📦</p>
            <p className="text-white/30 text-sm mb-4">Объявлений не найдено</p>
            <Link href="/dashboard/market"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-black"
              style={{ background: '#FFD700' }}>
              Разместить первое →
            </Link>
          </div>
        )}

        {/* Сетка объявлений */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map(listing => {
              const cond = CONDITION_LABEL[listing.condition] ?? { label: listing.condition, color: '#78909C' }
              return (
                <Link key={listing.id} href={`/market/${listing.id}`}
                  className="rounded-2xl border border-white/8 overflow-hidden flex flex-col hover:border-white/20 hover:scale-[1.01] transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)' }}>

                  {/* Фото */}
                  <div className="aspect-square bg-white/3 flex items-center justify-center text-5xl relative overflow-hidden">
                    {listing.image_url
                      ? <img src={listing.image_url} alt={listing.title} className="w-full h-full object-cover" />
                      : <span className="opacity-30">{CAT_ICONS[listing.category] ?? '📦'}</span>
                    }
                    {/* Состояние */}
                    <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: `${cond.color}25`, color: cond.color, border: `1px solid ${cond.color}40` }}>
                      {cond.label}
                    </span>
                  </div>

                  {/* Инфо */}
                  <div className="p-3 flex flex-col gap-1.5 flex-1">
                    <p className="text-white font-bold text-sm leading-snug line-clamp-2">{listing.title}</p>
                    {listing.seller_name && (
                      <p className="text-white/35 text-[11px] truncate">👤 {listing.seller_name}</p>
                    )}
                    <p className="text-yellow-400 font-black text-base mt-auto">
                      {formatPrice(listing.price, listing.price_negotiable, listing.currency)}
                    </p>
                    <div className="flex items-center justify-between">
                      {listing.city && (
                        <span className="text-white/25 text-[10px] truncate">📍 {listing.city}</span>
                      )}
                      <span className="text-white/20 text-[10px] ml-auto">{timeAgo(listing.created_at)}</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
