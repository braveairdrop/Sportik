import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProductRatingForm from '@/components/ProductRatingForm'

const CAT_ICONS: Record<string, string> = {
  'Обувь': '👟', 'Одежда': '👕', 'Экипировка': '🏋️', 'Инвентарь': '⚽',
  'Протеин': '💊', 'Добавки': '⚗️', 'Аминокислоты': '🧬', 'Витамины': '🌿',
  'Аксессуары': '🎒', 'Тренажёры': '🏃', 'Защита': '🛡', 'Гейнер': '💪',
  'Жиросжигатели': '🔥', 'Предтреник': '⚡',
}

function formatPrice(price: number | null, currency: string) {
  if (!price) return null
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const [{ data: product }, ] = await Promise.all([
    supabase
      .from('products')
      .select(`*, organizations(id, name, type, city, country, phone, website, address)`)
      .eq('id', id)
      .single(),
  ])

  if (!product) notFound()

  const org = product.organizations as any

  // Рейтинг
  const { data: ratings } = await supabase
    .from('product_ratings')
    .select('score, comment, created_at')
    .eq('product_id', id)
    .order('created_at', { ascending: false })

  const avgRating = ratings?.length
    ? ratings.reduce((s, r) => s + r.score, 0) / ratings.length
    : null

  // Другие товары того же магазина
  const { data: related } = await supabase
    .from('products')
    .select('id, name, category, price, currency')
    .eq('org_id', product.org_id)
    .eq('in_stock', true)
    .neq('id', id)
    .limit(6)

  const priceStr = formatPrice(product.price, product.currency)
  const icon = CAT_ICONS[product.category] ?? '📦'

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">

        {/* Навигация */}
        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <Link href="/shops"
            className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/80 transition-colors font-medium">
            ← Назад к товарам
          </Link>
          <div className="flex items-center gap-2 text-xs text-white/20 flex-wrap">
            <Link href="/shops" className="hover:text-white/40 transition-colors">Магазины</Link>
            <span>/</span>
            <Link href={`/providers/${org?.id}`} className="hover:text-white/40 transition-colors">{org?.name}</Link>
            <span>/</span>
            <span className="text-white/30">{product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Левая колонка — визуал + цена */}
          <div>
            {/* Картинка / плейсхолдер */}
            <div
              className="rounded-2xl flex items-center justify-center mb-6 aspect-square"
              style={{
                background: product.image_url
                  ? `url(${product.image_url}) center/cover`
                  : 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                fontSize: 96,
              }}
            >
              {!product.image_url && icon}
            </div>

            {/* Цена + в магазин */}
            <div className="rounded-2xl border border-white/8 p-5" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-white/30 text-xs mb-1">Цена</p>
              <p className="text-white font-black text-3xl mb-1">
                {priceStr ?? <span className="text-white/25 text-lg">Не указана</span>}
              </p>
              {!product.in_stock && (
                <p className="text-red-400/60 text-sm mb-3">Нет в наличии</p>
              )}
              {product.in_stock && (
                <p className="text-green-400/50 text-xs mb-3">✓ В наличии</p>
              )}

              <Link
                href={`/providers/${org?.id}`}
                className="block text-center py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 transition-opacity mb-3"
                style={{ background: '#FFD700' }}
              >
                Перейти в магазин →
              </Link>

              {org?.website && (
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                  style={{ background: 'rgba(0,180,216,0.12)', color: '#00B4D8', border: '1px solid rgba(0,180,216,0.2)' }}
                >
                  🌐 Сайт магазина
                </a>
              )}
            </div>
          </div>

          {/* Правая колонка — детали */}
          <div className="space-y-6">
            {/* Бейдж категории + название */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-lg"
                  style={{ background: 'rgba(255,215,0,0.1)', color: '#FFD700' }}
                >
                  {icon} {product.category}
                </span>
              </div>
              <h1 className="text-2xl font-black text-white leading-snug mb-2">{product.name}</h1>
              {product.description && (
                <p className="text-white/45 text-sm leading-relaxed">{product.description}</p>
              )}
            </div>

            {/* Магазин */}
            <div className="rounded-2xl border border-white/7 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/25 mb-3">Продаёт</p>
              <Link href={`/providers/${org?.id}`} className="flex items-center gap-3 group">
                <span className="text-2xl">{org?.type === 'Магазин спортивного питания' ? '💊' : '🛍'}</span>
                <div>
                  <p className="text-white font-bold text-sm group-hover:text-yellow-300 transition-colors">{org?.name}</p>
                  <p className="text-white/30 text-xs">{org?.city}{org?.country ? `, ${org.country}` : ''}</p>
                </div>
              </Link>
              {org?.address && (
                <p className="text-white/25 text-xs mt-2">📍 {org.address}</p>
              )}
              {org?.phone && (
                <a href={`tel:${org.phone}`} className="block text-yellow-400/70 text-xs font-bold mt-1 hover:text-yellow-400 transition-colors">
                  📞 {org.phone}
                </a>
              )}
            </div>

            {/* Рейтинг */}
            <div className="rounded-2xl border border-white/7 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
              {avgRating && (
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-black text-white">{avgRating.toFixed(1)}</span>
                  <div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(n => (
                        <span key={n} style={{ color: n <= Math.round(avgRating) ? '#FFD700' : 'rgba(255,255,255,0.12)', fontSize: 18 }}>★</span>
                      ))}
                    </div>
                    <p className="text-white/25 text-xs">{ratings?.length} {ratings?.length === 1 ? 'оценка' : 'оценок'}</p>
                  </div>
                </div>
              )}
              <ProductRatingForm productId={id} />
            </div>
          </div>
        </div>

        {/* Отзывы */}
        {ratings && ratings.length > 0 && (
          <section className="mt-12">
            <h2 className="text-white font-black text-lg mb-5">Отзывы</h2>
            <div className="space-y-3">
              {ratings.filter(r => r.comment).map((r, i) => (
                <div key={i} className="rounded-2xl border border-white/6 p-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-yellow-400 text-sm">{'★'.repeat(r.score)}{'☆'.repeat(5 - r.score)}</span>
                    <span className="text-white/20 text-xs">
                      {new Date(r.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-white/55 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Другие товары магазина */}
        {related && related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-white font-black text-lg mb-5">Другие товары магазина</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {related.map((p: any) => (
                <Link
                  key={p.id}
                  href={`/shops/products/${p.id}`}
                  className="rounded-2xl border border-white/7 p-4 flex items-center gap-3 hover:border-white/18 transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  <span className="text-2xl flex-shrink-0">{CAT_ICONS[p.category] ?? '📦'}</span>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold leading-snug line-clamp-2">{p.name}</p>
                    <p className="text-yellow-400/70 text-xs font-bold mt-1">
                      {formatPrice(p.price, p.currency) ?? '—'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
