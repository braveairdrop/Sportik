import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'

export const metadata = { title: 'Поиск' }

async function searchSupabase(query: string) {
  if (!query || query.length < 2) return { orgs: [], products: [], events: [] }
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  const q = `%${query}%`
  const [{ data: orgs }, { data: products }, { data: events }] = await Promise.all([
    supabase.from('organizations').select('id, name, type, city, country, description')
      .or(`name.ilike.${q},description.ilike.${q},city.ilike.${q},type.ilike.${q}`)
      .limit(6),
    supabase.from('products').select('id, name, description, category, price, currency, org_id, organizations(name)')
      .or(`name.ilike.${q},description.ilike.${q},category.ilike.${q}`)
      .eq('in_stock', true).limit(6),
    supabase.from('events').select('id, title, description, city, event_date, sport_type, organizer')
      .or(`title.ilike.${q},description.ilike.${q},city.ilike.${q},sport_type.ilike.${q}`)
      .gte('event_date', new Date().toISOString()).limit(4),
  ])
  return { orgs: orgs ?? [], products: products ?? [], events: events ?? [] }
}

function highlight(text: string, q: string) {
  if (!q || !text) return text
  const idx = text.toLowerCase().indexOf(q.toLowerCase())
  if (idx === -1) return text
  return text.slice(0, idx)
    + `<mark class="bg-yellow-400/30 text-white rounded px-0.5">${text.slice(idx, idx + q.length)}</mark>`
    + text.slice(idx + q.length)
}

function formatPrice(price: number | null, currency: string) {
  if (!price) return null
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams
  const query = q.trim()
  const { orgs, products, events } = await searchSupabase(query)
  const total = orgs.length + products.length + events.length

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <Link href="/" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-6">← Главная</Link>
        <h1 className="text-2xl font-black text-white mb-6">Поиск по Sportik</h1>

        {/* Форма поиска */}
        <form method="GET" action="/search" className="mb-8">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
            <input name="q" defaultValue={q} placeholder="Организация, товар, мероприятие, город..." autoFocus
              className="w-full pl-12 pr-24 py-3.5 rounded-2xl text-white text-base outline-none border border-white/15 focus:border-white/30 transition-colors placeholder-white/25"
              style={{ background: 'rgba(255,255,255,0.07)' }} />
            <button type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-xl text-sm font-bold text-black"
              style={{ background: '#FFD700' }}>
              Найти
            </button>
          </div>
        </form>

        {/* Быстрые ссылки без запроса */}
        {!query && (
          <div className="space-y-6">
            <p className="text-white/25 text-sm">Попробуйте найти:</p>
            <div className="flex flex-wrap gap-2">
              {['Футбол', 'Плавание', 'Бокс', 'Протеин', 'Кроссовки', 'Марафон', 'Казань', 'Гантели'].map(h => (
                <a key={h} href={`/search?q=${h}`}
                  className="px-4 py-2 rounded-xl border border-white/10 text-sm text-white/45 hover:text-white hover:border-white/25 transition-all">
                  {h}
                </a>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { icon: '🏟', label: 'Организации', href: '/providers', color: '#00B4D8' },
                { icon: '📅', label: 'Мероприятия', href: '/events', color: '#FF6B35' },
                { icon: '🛍', label: 'Магазины', href: '/shops', color: '#FFD700' },
                { icon: '💊', label: 'Питание', href: '/nutrition', color: '#00C896' },
                { icon: '👨‍👩‍👧', label: 'Для родителей', href: '/parents', color: '#FF6B35' },
                { icon: '💪', label: 'Взрослый спорт', href: '/adult', color: '#00B4D8' },
              ].map(item => (
                <Link key={item.href} href={item.href}
                  className="flex items-center gap-3 p-4 rounded-2xl border hover:scale-[1.02] transition-all"
                  style={{ borderColor: item.color + '22', background: item.color + '07' }}>
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white font-semibold text-sm">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Результаты */}
        {query && (
          <div className="space-y-8">
            <p className="text-white/25 text-sm">
              {total === 0 ? 'Ничего не найдено' : `Найдено ${total} результатов`} по запросу <span className="text-white/50">«{query}»</span>
            </p>

            {/* Организации */}
            {orgs.length > 0 && (
              <section>
                <p className="text-[10px] font-bold tracking-widest uppercase text-white/25 mb-3">🏟 Организации</p>
                <div className="space-y-2">
                  {orgs.map((org: any) => (
                    <Link key={org.id} href={`/providers/${org.id}`}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-white/8 hover:border-white/18 hover:scale-[1.01] transition-all group"
                      style={{ background: 'rgba(0,180,216,0.04)' }}>
                      <span className="text-2xl flex-none">🏟</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white text-sm leading-tight mb-0.5"
                          dangerouslySetInnerHTML={{ __html: highlight(org.name, query) }} />
                        <p className="text-xs text-white/35">{org.type} · {org.city}, {org.country}</p>
                        {org.description && (
                          <p className="text-xs text-white/30 mt-1 line-clamp-1"
                            dangerouslySetInnerHTML={{ __html: highlight(org.description, query) }} />
                        )}
                      </div>
                      <span className="text-white/20 group-hover:text-white/50 transition-colors flex-none">→</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Товары */}
            {products.length > 0 && (
              <section>
                <p className="text-[10px] font-bold tracking-widest uppercase text-white/25 mb-3">🛍 Товары</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {products.map((p: any) => (
                    <Link key={p.id} href={`/shops/products/${p.id}`}
                      className="flex items-start gap-3 p-4 rounded-2xl border border-white/8 hover:border-white/18 hover:scale-[1.01] transition-all group"
                      style={{ background: 'rgba(255,215,0,0.04)' }}>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white text-sm leading-tight mb-0.5 line-clamp-1"
                          dangerouslySetInnerHTML={{ __html: highlight(p.name, query) }} />
                        <p className="text-xs text-white/30">{p.category} · {p.organizations?.name}</p>
                        {p.price && <p className="text-yellow-400/80 font-black text-sm mt-1">{formatPrice(p.price, p.currency)}</p>}
                      </div>
                      <span className="text-white/20 group-hover:text-white/50 transition-colors flex-none">→</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Мероприятия */}
            {events.length > 0 && (
              <section>
                <p className="text-[10px] font-bold tracking-widest uppercase text-white/25 mb-3">📅 Мероприятия</p>
                <div className="space-y-2">
                  {events.map((ev: any) => (
                    <div key={ev.id}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-white/8"
                      style={{ background: 'rgba(255,107,53,0.04)' }}>
                      <span className="text-2xl flex-none">📅</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white text-sm leading-tight mb-0.5"
                          dangerouslySetInnerHTML={{ __html: highlight(ev.title, query) }} />
                        <p className="text-xs text-white/35">{ev.sport_type} · {ev.city} · {formatDate(ev.event_date)}</p>
                        {ev.organizer && <p className="text-xs text-white/25 mt-0.5">👤 {ev.organizer}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                <Link href={`/events?q=${encodeURIComponent(query)}`}
                  className="inline-block mt-3 text-xs text-white/35 hover:text-white/60 transition-colors underline underline-offset-2">
                  Все мероприятия по запросу →
                </Link>
              </section>
            )}

            {total === 0 && (
              <div className="text-center py-16">
                <p className="text-4xl mb-4">🔍</p>
                <p className="text-white/40 text-base mb-2">Ничего не нашли</p>
                <p className="text-white/25 text-sm">Попробуйте изменить запрос</p>
                <Link href="/search" className="inline-block mt-6 px-4 py-2 rounded-xl text-sm border border-white/15 text-white/50 hover:text-white transition-all">
                  Сбросить
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
