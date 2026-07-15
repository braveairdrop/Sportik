import { createClient } from '@supabase/supabase-js'
import { createClient as createAuthClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import OrgMapSection from '@/components/OrgMapSection'
import DeleteOrgButton from '@/components/DeleteOrgButton'
import FavoriteButton from '@/components/FavoriteButton'

const categoryColors: Record<string, string> = {
  'Спорт': '#FF6B35', 'Творчество': '#E040FB', 'Обучение': '#00B4D8',
  'Логопедия': '#00C896', 'Психология': '#A78BFA', 'Музыка': '#FFD93D',
  'Танцы': '#FF6584', 'Программирование': '#00E5FF', 'Иностранные языки': '#69F0AE', 'Прочее': '#78909C',
}

const CAT_ICONS: Record<string, string> = {
  'Обувь': '👟', 'Одежда': '👕', 'Экипировка': '🏋️', 'Инвентарь': '⚽',
  'Протеин': '💊', 'Добавки': '⚗️', 'Аминокислоты': '🧬', 'Витамины': '🌿',
  'Аксессуары': '🎒', 'Тренажеры': '🏃', 'Защита': '🛡', 'Гейнер': '💪',
  'Жиросжигатели': '🔥', 'Предтреник': '⚡', 'Другое': '📦',
}

const SHOP_TYPES = ['Спортивный магазин', 'Магазин спортивного питания']

function formatPrice(price: number | null, currency: string) {
  if (!price) return null
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

export default async function ProviderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseKey) notFound()
  const supabase = createClient(supabaseUrl, supabaseKey)

  const isShop = true // будет определено после загрузки org

  const [{ data: org }, { data: services }, authSupabase] = await Promise.all([
    supabase.from('organizations').select('*').eq('id', id).single(),
    supabase.from('services').select('*').eq('org_id', id).order('category'),
    createAuthClient(),
  ])

  if (!org) notFound()

  const { data: { user } } = await authSupabase.auth.getUser()
  const canEdit = !!user && (user.id === org.user_id || user.email === process.env.ADMIN_EMAIL)
  const orgIsShop = SHOP_TYPES.includes(org.type)

  // Товары магазина
  const { data: products } = orgIsShop
    ? await supabase.from('products').select('*').eq('org_id', id).eq('in_stock', true).order('category').limit(20)
    : { data: null }

  const mapOrg = org.lat && org.lng
    ? [{ id: org.id, name: org.name, type: org.type, lat: org.lat, lng: org.lng }]
    : []

  return (
    <div className="min-h-screen">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        {/* Навигация */}
        <div className="flex items-center justify-between mb-8 gap-3 flex-wrap">
          <Link href="/providers" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors">
            ← Все организации
          </Link>
          <div className="flex items-center gap-2">
            <FavoriteButton orgId={org.id} />
            {canEdit && <DeleteOrgButton orgId={org.id} orgName={org.name} redirectTo="/providers" />}
          </div>
        </div>

        {/* Шапка организации */}
        <div className="rounded-2xl border border-white/10 p-6 sm:p-8 mb-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-white/30 uppercase tracking-wider">{org.type}</span>
                {org.audience && org.audience !== 'Для всех' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                    style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.4)' }}>
                    {org.audience}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{org.name}</h1>
              <p className="text-white/40 text-sm">📍 {org.address ? `${org.address}, ` : ''}{org.city}, {org.country}</p>
            </div>
            <div className="flex flex-col gap-2 text-sm sm:text-right">
              {org.phone && (
                <a href={`tel:${org.phone}`} className="text-white/60 hover:text-white transition-colors">📞 {org.phone}</a>
              )}
              {org.email && (
                <a href={`mailto:${org.email}`} className="text-white/60 hover:text-white transition-colors">✉️ {org.email}</a>
              )}
              {org.website && (
                <a href={org.website} target="_blank" rel="noopener noreferrer" className="text-blue-400/70 hover:text-blue-400 transition-colors">
                  🌐 Сайт организации
                </a>
              )}
            </div>
          </div>
          {org.description && (
            <p className="text-white/55 text-sm leading-relaxed mt-5 pt-5 border-t border-white/8">{org.description}</p>
          )}
        </div>

        {/* Карта */}
        {mapOrg.length > 0 && (
          <div className="mb-6">
            <OrgMapSection orgs={mapOrg} />
          </div>
        )}

        {/* Товары магазина */}
        {orgIsShop && products && products.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase">Товары в наличии</h2>
              <Link href={`/shops?q=${encodeURIComponent(org.name)}`}
                className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Все в поиске →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map((p: any) => (
                <Link
                  key={p.id}
                  href={`/shops/products/${p.id}`}
                  className="rounded-2xl border border-white/7 p-4 flex flex-col gap-3 hover:border-white/18 hover:scale-[1.02] transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: 'rgba(255,215,0,0.08)' }}>
                    {CAT_ICONS[p.category] ?? '📦'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm leading-snug line-clamp-2">{p.name}</p>
                    <p className="text-white/25 text-[10px] mt-0.5">{p.category}</p>
                  </div>
                  <p className="text-yellow-400/80 font-black text-sm">
                    {formatPrice(p.price, p.currency) ?? '—'}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Услуги и занятия */}
        {services && services.length > 0 && (
          <div>
            <h2 className="text-white/30 text-xs tracking-[0.35em] uppercase mb-4">Услуги и занятия</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((svc: any) => {
                const color = categoryColors[svc.category] ?? '#78909C'
                return (
                  <div key={svc.id} className="rounded-2xl border p-5"
                    style={{ borderColor: color + '25', background: color + '08' }}>
                    <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold mb-3"
                      style={{ background: color + '20', color }}>
                      {svc.category}
                    </span>
                    <h3 className="font-bold text-white text-base mb-2">{svc.title}</h3>
                    {svc.description && (
                      <p className="text-white/45 text-sm leading-relaxed mb-3">{svc.description}</p>
                    )}
                    <div className="flex flex-wrap gap-3 text-xs text-white/30">
                      {(svc.age_from || svc.age_to) && (
                        <span>👶 {svc.age_from ?? 0}–{svc.age_to ?? '?'} лет</span>
                      )}
                      {svc.price && <span style={{ color }}>💳 {svc.price}</span>}
                    </div>
                    {(svc.phone || svc.email || svc.website) && (
                      <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-3 text-xs">
                        {svc.phone && <a href={`tel:${svc.phone}`} className="text-white/40 hover:text-white transition-colors">{svc.phone}</a>}
                        {svc.email && <a href={`mailto:${svc.email}`} className="text-white/40 hover:text-white transition-colors">{svc.email}</a>}
                        {svc.website && <a href={svc.website} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">Сайт</a>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
