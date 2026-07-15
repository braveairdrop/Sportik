import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const revalidate = 60

function socialLink(handle: string | null, base: string) {
  if (!handle) return null
  const clean = handle.replace('@', '').replace(/^https?:\/\//, '')
  return clean.startsWith('http') ? clean : `${base}/${clean}`
}

export default async function PublicProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params
  const supabase = await createClient()

  const [{ data: profile }, { data: orgs }] = await Promise.all([
    supabase.from('user_profiles').select('*').eq('id', userId).single(),
    supabase.from('organizations').select('id, name, type, city, country, description').eq('user_id', userId),
  ])

  if (!profile || !profile.is_public) notFound()

  const initial = (profile.display_name || '?')[0].toUpperCase()

  const socials = [
    { label: 'Instagram', handle: profile.instagram, url: socialLink(profile.instagram, 'https://instagram.com'), color: '#E1306C' },
    { label: 'Telegram', handle: profile.telegram, url: socialLink(profile.telegram, 'https://t.me'), color: '#2CA5E0' },
    { label: 'ВКонтакте', handle: profile.vk, url: socialLink(profile.vk, 'https://vk.com'), color: '#4C75A3' },
  ].filter(s => s.handle)

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-16">

        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60 transition-colors mb-6">
          ← Главная
        </Link>

        {/* Шапка профиля */}
        <div className="rounded-2xl border border-white/10 p-6 mb-5 flex items-center gap-5"
          style={{ background: 'rgba(255,215,0,0.04)', borderColor: 'rgba(255,215,0,0.15)' }}>
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-black flex-shrink-0"
            style={{ background: '#FFD700' }}>
            {initial}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-black text-xl leading-tight">
              {profile.display_name ?? 'Участник Sportik'}
            </h1>
            {profile.activity_type && (
              <span className="inline-block mt-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(255,107,53,0.15)', color: '#FF6B35' }}>
                {profile.activity_type}
              </span>
            )}
            {profile.sport_types && (
              <p className="text-white/40 text-xs mt-2">{profile.sport_types}</p>
            )}
          </div>
        </div>

        {/* О себе */}
        {profile.bio && (
          <div className="rounded-2xl border border-white/8 p-5 mb-4"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-white/25 text-xs font-semibold tracking-widest uppercase mb-2">О себе</p>
            <p className="text-white/70 text-sm leading-relaxed">{profile.bio}</p>
          </div>
        )}

        {/* Контакты */}
        {(profile.city || profile.phone || profile.website) && (
          <div className="rounded-2xl border border-white/8 p-5 mb-4 space-y-3"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-white/25 text-xs font-semibold tracking-widest uppercase">Контакты</p>

            {(profile.city || profile.country) && (
              <div className="flex items-center gap-3">
                <span className="text-white/25 w-5 text-center">📍</span>
                <span className="text-white/60 text-sm">
                  {[profile.city, profile.country].filter(Boolean).join(', ')}
                </span>
              </div>
            )}
            {profile.phone && (
              <div className="flex items-center gap-3">
                <span className="text-white/25 w-5 text-center">📞</span>
                <a href={`tel:${profile.phone}`} className="text-white/60 text-sm hover:text-white transition-colors">
                  {profile.phone}
                </a>
              </div>
            )}
            {profile.website && (
              <div className="flex items-center gap-3">
                <span className="text-white/25 w-5 text-center">🌐</span>
                <a href={profile.website} target="_blank" rel="noopener noreferrer"
                  className="text-yellow-400/70 text-sm hover:text-yellow-400 transition-colors truncate">
                  {profile.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
          </div>
        )}

        {/* Соцсети */}
        {socials.length > 0 && (
          <div className="rounded-2xl border border-white/8 p-5 mb-4"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-white/25 text-xs font-semibold tracking-widest uppercase mb-3">Социальные сети</p>
            <div className="flex flex-wrap gap-2">
              {socials.map(s => (
                <a key={s.label} href={s.url!} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                  style={{ background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}30` }}>
                  {s.label}
                  {s.handle && <span className="text-xs opacity-60">{s.handle.startsWith('@') ? s.handle : `@${s.handle}`}</span>}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Организации пользователя */}
        {orgs && orgs.length > 0 && (
          <div className="rounded-2xl border border-white/8 p-5"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-white/25 text-xs font-semibold tracking-widest uppercase mb-3">Организации</p>
            <div className="space-y-2">
              {orgs.map((org: any) => (
                <Link key={org.id} href={`/providers/${org.id}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/6 hover:border-white/15 hover:bg-white/3 transition-all group">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm group-hover:text-yellow-300 transition-colors">{org.name}</p>
                    <p className="text-white/30 text-xs mt-0.5">{org.type} · {org.city}</p>
                    {org.description && (
                      <p className="text-white/25 text-xs mt-1 line-clamp-1">{org.description}</p>
                    )}
                  </div>
                  <span className="text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0">→</span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
