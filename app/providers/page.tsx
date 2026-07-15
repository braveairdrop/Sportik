import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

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

const typeIcons: Record<string, string> = {
  'Спортивная секция': '🏃',
  'Образовательный центр': '📚',
  'Творческая студия': '🎨',
  'Логопедический кабинет': '🗣️',
  'Психологический центр': '🧠',
  'Репетитор': '✏️',
  'Детский клуб': '🎈',
  'Другое': '⭐',
}

export default async function ProvidersPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; category?: string }>
}) {
  const params = await searchParams
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  let orgs: any[] = []
  let cities: string[] = []

  if (url && key) {
    const supabase = createClient(url, key)
    let query = supabase
      .from('organizations')
      .select('*, services(id, title, category)')
      .order('created_at', { ascending: false })
    if (params.city) query = query.ilike('city', `%${params.city}%`)
    const [{ data: orgData }, { data: cityRows }] = await Promise.all([
      query,
      supabase.from('organizations').select('city').order('city'),
    ])
    orgs = orgData ?? []
    cities = [...new Set((cityRows ?? []).map((r: any) => r.city as string))].filter(Boolean)
  }

  return (
    <div className="min-h-screen">
      {/* Кнопка назад */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/70 transition-colors">
          ← Главная
        </Link>
      </div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-white/25 text-xs tracking-[0.35em] uppercase mb-1">Каталог</p>
            <h1 className="text-3xl font-black text-white">Организации и специалисты</h1>
            <p className="text-white/35 text-sm mt-2">Всё, что связано с развитием детей — в вашем городе и по всему миру</p>
          </div>
          <Link
            href="/dashboard/organization/new"
            className="flex-none px-5 py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 transition-opacity"
            style={{ background: '#FFD700' }}
          >
            + Добавить организацию
          </Link>
        </div>

        {/* City filter */}
        {cities.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-8">
            <Link
              href="/providers"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              style={!params.city ? { background: '#FFD700', color: '#000' } : { background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}
            >
              Все города
            </Link>
            {cities.map(city => (
              <Link
                key={city}
                href={`/providers?city=${encodeURIComponent(city)}`}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                style={params.city === city ? { background: '#FFD700', color: '#000' } : { background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}
              >
                {city}
              </Link>
            ))}
          </div>
        )}

        {/* Grid */}
        {!orgs?.length ? (
          <div className="text-center py-20">
            <p className="text-white/25 text-lg mb-2">Пока нет организаций</p>
            <p className="text-white/15 text-sm mb-6">Станьте первым — добавьте свою</p>
            <Link
              href="/dashboard/organization/new"
              className="inline-block px-6 py-3 rounded-xl font-bold text-sm text-black"
              style={{ background: '#FFD700' }}
            >
              Добавить организацию
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {orgs.map((org: any) => {
              const services: any[] = org.services ?? []
              const icon = typeIcons[org.type] ?? '⭐'
              const categories = [...new Set(services.map((s: any) => s.category))].slice(0, 3)
              return (
                <Link
                  key={org.id}
                  href={`/providers/${org.id}`}
                  className="group rounded-2xl border border-white/8 p-6 hover:border-white/20 transition-all hover:bg-white/3"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white text-base leading-tight mb-0.5 group-hover:text-white transition-colors line-clamp-1">
                        {org.name}
                      </p>
                      <p className="text-xs text-white/35">{org.type}</p>
                    </div>
                  </div>

                  {org.description && (
                    <p className="text-sm text-white/45 leading-relaxed mb-3 line-clamp-2">{org.description}</p>
                  )}

                  {categories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {categories.map((cat: string) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                          style={{ background: (categoryColors[cat] ?? '#78909C') + '20', color: categoryColors[cat] ?? '#78909C' }}
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/25">📍 {org.city}, {org.country}</span>
                    {services.length > 0 && (
                      <span className="text-xs text-white/25">{services.length} усл.</span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
