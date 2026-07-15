import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import MessageSellerButton from '@/components/MessageSellerButton'

export const revalidate = 60

const CONDITION_LABEL: Record<string, { label: string; color: string }> = {
  new:      { label: 'Новый',     color: '#00C896' },
  like_new: { label: 'Как новый', color: '#69F0AE' },
  good:     { label: 'Хорошее состояние', color: '#FFD700' },
  fair:     { label: 'Удовлетворительное', color: '#FF9800' },
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', RUB: '₽', KZT: '₸',
  UAH: '₴', BYN: 'Br', CNY: '¥', TRY: '₺',
}

function formatPrice(price: number | null, negotiable: boolean, currency: string) {
  if (!price) return negotiable ? 'Negotiable' : 'Free'
  const sym = CURRENCY_SYMBOLS[currency] ?? currency
  const formatted = `${sym}${new Intl.NumberFormat('en').format(price)}`
  return negotiable ? `${formatted} · negotiable` : formatted
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: listing } = await supabase
    .from('marketplace_listings')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!listing) notFound()

  // Профиль продавца
  const { data: sellerProfile } = await supabase
    .from('user_profiles')
    .select('display_name, city, is_public')
    .eq('id', listing.user_id)
    .single()

  // Похожие объявления
  const { data: similar } = await supabase
    .from('marketplace_listings')
    .select('id, title, price, price_negotiable, currency, image_url, condition')
    .eq('category', listing.category)
    .eq('is_active', true)
    .neq('id', id)
    .limit(4)

  const cond = CONDITION_LABEL[listing.condition] ?? { label: listing.condition, color: '#78909C' }
  const dateFormatted = new Date(listing.created_at).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-16">

        {/* Навигация */}
        <div className="flex items-center gap-2 text-sm text-white/30 mb-6">
          <Link href="/" className="hover:text-white/60 transition-colors">Главная</Link>
          <span>/</span>
          <Link href="/market" className="hover:text-white/60 transition-colors">Маркетплейс</Link>
          <span>/</span>
          <span className="text-white/50 line-clamp-1">{listing.title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Фото */}
          <div className="rounded-2xl overflow-hidden aspect-square bg-white/3 flex items-center justify-center"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            {listing.image_url
              ? <img src={listing.image_url} alt={listing.title} className="w-full h-full object-cover" />
              : <span className="text-8xl opacity-20">📦</span>
            }
          </div>

          {/* Детали */}
          <div className="flex flex-col gap-4">
            {/* Категория + состояние */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-white/40 px-2.5 py-1 rounded-full border border-white/10">
                {listing.category}
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: `${cond.color}20`, color: cond.color, border: `1px solid ${cond.color}35` }}>
                {cond.label}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-snug">{listing.title}</h1>

            {/* Цена */}
            <div>
              <p className="text-3xl font-black" style={{ color: '#FFD700' }}>
                {formatPrice(listing.price, listing.price_negotiable, listing.currency)}
              </p>
              {listing.price_negotiable && listing.price && (
                <p className="text-white/30 text-xs mt-1">Торг возможен при встрече</p>
              )}
            </div>

            {/* Местоположение и дата */}
            <div className="space-y-1.5">
              {(listing.city || listing.country) && (
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <span>📍</span>
                  {[listing.city, listing.country].filter(Boolean).join(', ')}
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-white/30">
                <span>🗓</span> Опубликовано {dateFormatted}
              </div>
            </div>

            {/* Продавец */}
            <div className="rounded-xl border border-white/8 p-4"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-white/25 text-xs font-semibold uppercase tracking-wider mb-3">Продавец</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-black flex-shrink-0"
                  style={{ background: '#FFD700' }}>
                  {(sellerProfile?.display_name || '?')[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {sellerProfile?.display_name ?? 'Участник Sportik'}
                  </p>
                  {sellerProfile?.city && (
                    <p className="text-white/30 text-xs">📍 {sellerProfile.city}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Контакты */}
            <div className="space-y-2">
              <MessageSellerButton
                listingId={listing.id}
                listingTitle={listing.title}
                sellerId={listing.user_id}
              />
              {listing.phone && (
                <a href={`tel:${listing.phone}`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 transition-opacity"
                  style={{ background: '#00C896' }}>
                  📞 {listing.phone}
                </a>
              )}
              {listing.telegram && (
                <a href={`https://t.me/${listing.telegram.replace('@', '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white hover:opacity-90 transition-opacity"
                  style={{ background: 'rgba(44,165,224,0.2)', border: '1px solid rgba(44,165,224,0.3)' }}>
                  ✈ Написать в Telegram
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Описание */}
        {listing.description && (
          <div className="mt-6 rounded-2xl border border-white/8 p-5"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-white/25 text-xs font-semibold uppercase tracking-wider mb-3">Описание</p>
            <p className="text-white/65 text-sm leading-relaxed whitespace-pre-line">{listing.description}</p>
          </div>
        )}

        {/* Похожие */}
        {similar && similar.length > 0 && (
          <div className="mt-8">
            <h2 className="text-white font-bold text-lg mb-4">Похожие объявления</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {similar.map((s: any) => (
                <Link key={s.id} href={`/market/${s.id}`}
                  className="rounded-xl border border-white/8 overflow-hidden hover:border-white/20 transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="aspect-square bg-white/3 flex items-center justify-center text-4xl">
                    {s.image_url
                      ? <img src={s.image_url} alt={s.title} className="w-full h-full object-cover" />
                      : <span className="opacity-20">📦</span>
                    }
                  </div>
                  <div className="p-2.5">
                    <p className="text-white text-xs font-semibold line-clamp-2 mb-1">{s.title}</p>
                    <p className="text-yellow-400 text-sm font-black">
                      {s.price
                        ? `$${new Intl.NumberFormat('en').format(s.price)}`
                        : 'Negotiable'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link href="/market" className="text-sm text-white/30 hover:text-white/60 transition-colors">
            ← Все объявления
          </Link>
        </div>
      </div>
    </div>
  )
}
