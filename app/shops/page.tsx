'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const CATEGORIES = [
  { label: 'Все', value: null },
  { label: '👟 Обувь', value: 'Обувь' },
  { label: '👕 Одежда', value: 'Одежда' },
  { label: '🏋️ Экипировка', value: 'Экипировка' },
  { label: '⚽ Инвентарь', value: 'Инвентарь' },
  { label: '💊 Протеин', value: 'Протеин' },
  { label: '⚗️ Добавки', value: 'Добавки' },
  { label: '🧬 Аминокислоты', value: 'Аминокислоты' },
  { label: '🌿 Витамины', value: 'Витамины' },
  { label: '🎒 Аксессуары', value: 'Аксессуары' },
  { label: '🏃 Тренажёры', value: 'Тренажёры' },
  { label: '🛡 Защита', value: 'Защита' },
]

const CAT_ICONS: Record<string, string> = {
  'Обувь': '👟', 'Одежда': '👕', 'Экипировка': '🏋️', 'Инвентарь': '⚽',
  'Протеин': '💊', 'Добавки': '⚗️', 'Аминокислоты': '🧬', 'Витамины': '🌿',
  'Аксессуары': '🎒', 'Тренажёры': '🏃', 'Защита': '🛡', 'Гейнер': '💪',
  'Жиросжигатели': '🔥', 'Предтреник': '⚡',
}

type SortMode = 'price_asc' | 'price_desc' | 'rating'

type Product = {
  id: string
  name: string
  description: string | null
  category: string
  price: number | null
  currency: string
  in_stock: boolean
  org_id: string
  org_name: string
  org_type: string
  org_city: string
  avg_rating: number | null
  rating_count: number
}

function formatPrice(price: number | null, currency: string) {
  if (!price) return null
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

function StarRating({ rating, count }: { rating: number | null; count: number }) {
  if (!rating) return null
  const stars = Math.round(rating)
  return (
    <span className="flex items-center gap-1">
      <span className="text-yellow-400 text-xs">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
      <span className="text-white/30 text-[10px]">{rating.toFixed(1)}</span>
      {count > 0 && <span className="text-white/20 text-[10px]">({count})</span>}
    </span>
  )
}

function plural(n: number, one: string, few: string, many: string) {
  if (n % 10 === 1 && n % 100 !== 11) return `${n} ${one}`
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return `${n} ${few}`
  return `${n} ${many}`
}

export default function ShopsPage() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>('price_asc')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 350)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    if (debouncedQuery.trim().length >= 2 || category) {
      search(debouncedQuery, category)
    } else {
      setProducts([])
      setSearched(false)
    }
  }, [debouncedQuery, category])

  const search = useCallback(async (q: string, cat: string | null) => {
    setLoading(true)
    setSearched(true)
    const supabase = createClient()

    let qb = supabase
      .from('products')
      .select(`
        id, name, description, category, price, currency, in_stock, org_id,
        organizations!inner(name, type, city),
        product_ratings(score)
      `)
      .eq('in_stock', true)
      .limit(120)

    if (q.trim()) {
      qb = qb.or(`name.ilike.%${q}%,description.ilike.%${q}%,category.ilike.%${q}%`)
    }
    if (cat) {
      qb = qb.eq('category', cat)
    }

    const { data } = await qb
    const mapped: Product[] = (data ?? []).map((p: any) => {
      const ratings: number[] = (p.product_ratings ?? []).map((r: any) => r.score)
      const avg = ratings.length ? ratings.reduce((a: number, b: number) => a + b, 0) / ratings.length : null
      return {
        id: p.id,
        name: p.name,
        description: p.description,
        category: p.category,
        price: p.price,
        currency: p.currency,
        in_stock: p.in_stock,
        org_id: p.org_id,
        org_name: p.organizations?.name ?? '',
        org_type: p.organizations?.type ?? '',
        org_city: p.organizations?.city ?? '',
        avg_rating: avg,
        rating_count: ratings.length,
      }
    })
    setProducts(mapped)
    setLoading(false)
  }, [])

  // Сортировка на клиенте
  const sorted = useMemo(() => {
    const list = [...products]
    if (sort === 'price_asc') return list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    if (sort === 'price_desc') return list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    if (sort === 'rating') return list.sort((a, b) => (b.avg_rating ?? 0) - (a.avg_rating ?? 0))
    return list
  }, [products, sort])

  // Определяем самую низкую цену среди одинаковых названий
  const cheapestByName = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of products) {
      if (!p.price) continue
      const key = p.name.toLowerCase()
      if (!map.has(key) || p.price < map.get(key)!) map.set(key, p.price)
    }
    return map
  }, [products])

  const isCheapest = (p: Product) =>
    p.price !== null && cheapestByName.get(p.name.toLowerCase()) === p.price

  return (
    <div className="min-h-screen">
      {/* Кнопка назад */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/70 transition-colors">
          ← Главная
        </Link>
      </div>

      {/* Hero */}
      <section
        className="px-4 sm:px-6 py-10 text-center"
        style={{ background: 'linear-gradient(180deg, rgba(255,215,0,0.06) 0%, transparent 100%)' }}
      >
        <p className="text-white/25 text-xs tracking-[0.45em] uppercase mb-3">Спортивные магазины</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Найдите нужный товар</h1>
        <p className="text-white/35 text-sm mb-8">Поиск по товарам всех магазинов сразу — с сравнением цен</p>

        <div className="max-w-xl mx-auto relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg">🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Протеин, бутсы, гантели, перчатки..."
            autoFocus
            style={{
              width: '100%',
              padding: '14px 48px',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              fontSize: 16,
              outline: 'none',
              boxSizing: 'border-box',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,215,0,0.4)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">✕</button>
          )}
        </div>

        <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
          <Link href="/shops/map" className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/25 transition-all">
            🗺 Карта магазинов
          </Link>
          <Link
            href="/dashboard/organization/new"
            className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all"
            style={{ borderColor: 'rgba(255,215,0,0.3)', color: '#FFD700', background: 'rgba(255,215,0,0.07)' }}
          >
            + Добавить магазин
          </Link>
        </div>
      </section>

      {/* Фильтры */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map(c => (
            <button
              key={String(c.value)}
              onClick={() => setCategory(category === c.value ? null : c.value)}
              className="flex-none px-4 py-2 rounded-xl border text-xs font-semibold transition-all whitespace-nowrap"
              style={{
                borderColor: category === c.value ? 'rgba(255,215,0,0.45)' : 'rgba(255,255,255,0.08)',
                background: category === c.value ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.03)',
                color: category === c.value ? '#FFD700' : 'rgba(255,255,255,0.45)',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Результаты */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">

        {loading && (
          <div className="flex items-center gap-3 text-white/30 text-sm py-8">
            <span className="inline-block w-4 h-4 rounded-full border-2 border-white/20 border-t-white/50 animate-spin" />
            Ищем товары...
          </div>
        )}

        {!loading && !searched && (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">🛍</p>
            <p className="text-white/30 text-sm max-w-xs mx-auto leading-relaxed">
              Введите название товара или выберите категорию — покажем предложения из всех магазинов, от дешевле к дороже
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              {['Протеин', 'Бутсы', 'Гантели', 'Кроссовки', 'Перчатки', 'BCAA'].map(hint => (
                <button key={hint} onClick={() => setQuery(hint)}
                  className="px-4 py-2 rounded-xl border border-white/8 text-xs text-white/40 hover:text-white/70 hover:border-white/20 transition-all">
                  {hint}
                </button>
              ))}
            </div>
          </div>
        )}

        {!loading && searched && products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-white/35 text-sm">Товары не найдены. Попробуйте другой запрос.</p>
          </div>
        )}

        {!loading && sorted.length > 0 && (
          <>
            {/* Строка итогов + сортировка */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <p className="text-white/25 text-xs tracking-widest uppercase">
                {plural(sorted.length, 'товар', 'товара', 'товаров')} в {plural(new Set(sorted.map(p => p.org_id)).size, 'магазине', 'магазинах', 'магазинах')}
              </p>

              {/* Переключатель сортировки */}
              <div className="flex items-center gap-1 rounded-xl border border-white/8 p-1" style={{ background: 'rgba(255,255,255,0.02)' }}>
                {([
                  { id: 'price_asc', label: 'Цена ↑' },
                  { id: 'price_desc', label: 'Цена ↓' },
                  { id: 'rating', label: '★ Рейтинг' },
                ] as { id: SortMode; label: string }[]).map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSort(s.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: sort === s.id ? 'rgba(255,215,0,0.15)' : 'transparent',
                      color: sort === s.id ? '#FFD700' : 'rgba(255,255,255,0.35)',
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Плоская сетка товаров */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {sorted.map(product => {
                const cheap = isCheapest(product)
                const priceStr = formatPrice(product.price, product.currency)
                return (
                  <div
                    key={product.id}
                    className="rounded-2xl border flex flex-col gap-3 p-4 transition-all hover:scale-[1.02]"
                    style={{
                      borderColor: cheap ? 'rgba(0,200,150,0.3)' : 'rgba(255,255,255,0.08)',
                      background: cheap ? 'rgba(0,200,150,0.04)' : 'rgba(255,255,255,0.03)',
                    }}
                  >
                    {/* Иконка */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: 'rgba(255,215,0,0.08)' }}
                    >
                      {CAT_ICONS[product.category] ?? '📦'}
                    </div>

                    {/* Название + магазин */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm leading-snug mb-1 line-clamp-2">{product.name}</p>
                      {product.description && (
                        <p className="text-white/28 text-xs leading-relaxed line-clamp-2 mb-1.5">{product.description}</p>
                      )}
                      <StarRating rating={product.avg_rating} count={product.rating_count} />
                    </div>

                    {/* Категория + магазин */}
                    <div className="flex flex-wrap gap-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                        style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.35)' }}>
                        {product.category}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md"
                        style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.25)' }}>
                        {product.org_city}
                      </span>
                    </div>

                    {/* Цена + бейдж */}
                    <div>
                      {cheap && products.filter(p => p.name.toLowerCase() === product.name.toLowerCase()).length > 1 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md mb-1.5 inline-block"
                          style={{ background: 'rgba(0,200,150,0.15)', color: '#00C896' }}>
                          🏷 Лучшая цена
                        </span>
                      )}
                      <p className="text-white font-black text-base">
                        {priceStr ?? <span className="text-white/25 text-sm">Цена не указана</span>}
                      </p>
                    </div>

                    {/* Магазин + кнопки */}
                    <div className="space-y-1.5">
                      <p className="text-white/30 text-[10px] leading-tight">
                        {product.org_type === 'Магазин спортивного питания' ? '💊' : '🛍'} {product.org_name}
                      </p>
                      <Link
                        href={`/shops/products/${product.id}`}
                        className="block text-center text-xs font-bold py-2 rounded-xl transition-all hover:opacity-90"
                        style={{ background: 'rgba(255,215,0,0.15)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.25)' }}
                      >
                        Подробнее →
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
