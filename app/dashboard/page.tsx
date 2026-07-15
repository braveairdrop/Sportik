'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type Org = { id: string; name: string; type: string; city: string; country: string; address: string | null; lat: number | null; lng: number | null; phone: string | null }
type Event = { id: string; title: string; city: string; event_date: string; sport_type: string | null }
type Listing = { id: string; title: string; category: string; price: number | null; currency: string; is_active: boolean; image_url: string | null }
type Service = { id: string; title: string; category: string; age_from: number | null; age_to: number | null; org_name: string }
type Profile = { display_name: string | null; city: string | null; activity_type: string | null }

const CURRENCY_SYM: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', RUB: '₽', KZT: '₸', UAH: '₴' }

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })
}
function fmtPrice(price: number | null, currency: string) {
  if (!price) return 'Бесплатно'
  return `${CURRENCY_SYM[currency] ?? currency}${new Intl.NumberFormat('en').format(price)}`
}

export default function DashboardPage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [email, setEmail] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [orgs, setOrgs] = useState<Org[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [listings, setListings] = useState<Listing[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [unread, setUnread] = useState(0)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const uid = data.user.id
      setUserId(uid)
      setEmail(data.user.email ?? '')
      setIsAdmin(data.user.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL)

      const [
        { data: prof },
        { data: orgData },
        { data: listData },
        { count: msgCount },
      ] = await Promise.all([
        supabase.from('user_profiles').select('display_name, city, activity_type').eq('id', uid).single(),
        supabase.from('organizations').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
        supabase.from('marketplace_listings').select('id,title,category,price,currency,is_active,image_url').eq('user_id', uid).order('created_at', { ascending: false }),
        supabase.from('messages').select('id', { count: 'exact', head: true }).eq('to_user_id', uid).eq('read', false),
      ])

      setProfile(prof)
      const orgsLoaded: Org[] = orgData ?? []
      setOrgs(orgsLoaded)
      setListings(listData ?? [])
      setUnread(msgCount ?? 0)

      if (orgsLoaded.length > 0) {
        const orgNames = orgsLoaded.map((o: Org) => o.name)
        const [{ data: evData }, { data: svcData }] = await Promise.all([
          supabase.from('events').select('id,title,city,event_date,sport_type').in('organizer', orgNames).order('event_date', { ascending: false }).limit(10),
          supabase.from('services').select('id,title,category,age_from,age_to,organizations(name)').eq('user_id', uid).order('created_at', { ascending: false }),
        ])
        setEvents(evData ?? [])
        setServices((svcData ?? []).map((s: any) => ({ ...s, org_name: s.organizations?.name ?? '' })))
      }

      setLoading(false)
    })
  }, [router])

  async function deleteOrg(id: string) {
    const supabase = createClient()
    await supabase.from('organizations').delete().eq('id', id)
    setOrgs(p => p.filter(o => o.id !== id))
  }
  async function deleteEvent(id: string) {
    const supabase = createClient()
    await supabase.from('events').delete().eq('id', id)
    setEvents(p => p.filter(e => e.id !== id))
  }
  async function deleteListing(id: string) {
    const supabase = createClient()
    await supabase.from('marketplace_listings').delete().eq('id', id)
    setListings(p => p.filter(l => l.id !== id))
  }
  async function toggleListing(id: string, cur: boolean) {
    const supabase = createClient()
    await supabase.from('marketplace_listings').update({ is_active: !cur }).eq('id', id)
    setListings(p => p.map(l => l.id === id ? { ...l, is_active: !cur } : l))
  }
  async function deleteService(id: string) {
    const supabase = createClient()
    await supabase.from('services').delete().eq('id', id)
    setServices(p => p.filter(s => s.id !== id))
  }
  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  const initial = (profile?.display_name || email)?.[0]?.toUpperCase() ?? '?'

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-white/20 text-sm">Загрузка кабинета...</p>
    </div>
  )

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-20">

        {/* Шапка профиля */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black text-black flex-none"
            style={{ background: '#FFD700' }}>
            {initial}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-base leading-tight truncate">
              {profile?.display_name || email}
            </p>
            <p className="text-white/30 text-xs mt-0.5">
              {profile?.activity_type || 'Участник Sportik'}
              {profile?.city && <span className="ml-2">· {profile.city}</span>}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Link href="/dashboard/profile"
              className="px-3 py-2 rounded-xl text-xs font-semibold text-white/40 hover:text-white hover:bg-white/5 transition-all border border-white/8">
              ✏ Профиль
            </Link>
            <button onClick={signOut}
              className="px-3 py-2 rounded-xl text-xs text-white/25 hover:text-white/50 hover:bg-white/5 transition-all">
              Выйти
            </button>
          </div>
        </div>

        {/* Сообщения */}
        <Link href="/dashboard/messages"
          className="flex items-center gap-4 rounded-2xl border px-5 py-4 mb-8 hover:border-white/20 transition-all"
          style={{
            borderColor: unread > 0 ? 'rgba(255,215,0,0.3)' : 'rgba(255,255,255,0.08)',
            background: unread > 0 ? 'rgba(255,215,0,0.05)' : 'rgba(255,255,255,0.02)',
          }}>
          <span className="text-2xl relative flex-none">
            ✉️
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black text-black flex items-center justify-center"
                style={{ background: '#FFD700' }}>
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm">Сообщения</p>
            <p className="text-white/35 text-xs">
              {unread > 0 ? `${unread} непрочитанных` : 'Нет новых сообщений'}
            </p>
          </div>
          <span className="text-white/25 text-sm flex-none">→</span>
        </Link>

        {/* Администратор */}
        {isAdmin && (
          <div className="rounded-2xl border border-yellow-400/20 p-4 mb-8 flex items-center justify-between gap-4"
            style={{ background: 'rgba(255,215,0,0.05)' }}>
            <div>
              <p className="text-xs text-yellow-400/60 font-bold uppercase tracking-wider mb-0.5">Администратор</p>
              <p className="text-white/50 text-sm">Панель управления</p>
            </div>
            <Link href="/admin/feedback"
              className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
              style={{ background: '#FFD700' }}>
              ✉️ Обратная связь
            </Link>
          </div>
        )}

        {/* Организации */}
        <Section
          title="Организации"
          count={orgs.length}
          addHref="/dashboard/organization/new"
          addLabel="+ Добавить"
          empty={orgs.length === 0}
          emptyText="Добавьте секцию, клуб или магазин"
        >
          {orgs.map(org => (
            <ItemRow key={org.id}
              title={org.name}
              sub={[org.type, org.city, org.country].filter(Boolean).join(' · ')}
              extra={org.address ?? undefined}
              onDelete={() => deleteOrg(org.id)}
              deleteConfirm={`Удалить «${org.name}»?`}
            >
              <Link href={`/dashboard/organization/${org.id}/edit`}
                className="text-xs text-yellow-400/60 hover:text-yellow-400 transition-colors">
                ✏ Редактировать
              </Link>
              <Link href={`/providers/${org.id}`}
                className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Страница ↗
              </Link>
              {!org.lat && (
                <span className="text-xs text-orange-400/60">⚠ Нет на карте</span>
              )}
            </ItemRow>
          ))}
        </Section>

        {/* Мероприятия */}
        {orgs.length > 0 && (
          <Section
            title="Мероприятия"
            count={events.length}
            addHref="/dashboard/events"
            addLabel="+ Добавить"
            empty={events.length === 0}
            emptyText="Добавьте соревнование или турнир"
          >
            {events.map(ev => (
              <ItemRow key={ev.id}
                title={ev.title}
                sub={`${ev.city} · ${fmtDate(ev.event_date)}${ev.sport_type ? ' · ' + ev.sport_type : ''}`}
                onDelete={() => deleteEvent(ev.id)}
                deleteConfirm={`Удалить мероприятие «${ev.title}»?`}
              />
            ))}
          </Section>
        )}

        {/* Объявления маркета */}
        <Section
          title="Объявления на маркете"
          count={listings.length}
          addHref="/dashboard/market"
          addLabel="+ Объявление"
          empty={listings.length === 0}
          emptyText="Продавайте спортивный инвентарь и одежду"
        >
          {listings.map(l => (
            <ItemRow key={l.id}
              title={l.title}
              sub={`${l.category}${l.price ? ' · ' + fmtPrice(l.price, l.currency) : ''}`}
              onDelete={() => deleteListing(l.id)}
              deleteConfirm={`Удалить объявление «${l.title}»?`}
            >
              <button
                onClick={() => toggleListing(l.id, l.is_active)}
                className="text-xs font-bold px-2 py-0.5 rounded-lg transition-all"
                style={{
                  background: l.is_active ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.05)',
                  color: l.is_active ? '#00C896' : 'rgba(255,255,255,0.3)',
                  border: `1px solid ${l.is_active ? 'rgba(0,200,150,0.2)' : 'rgba(255,255,255,0.08)'}`,
                }}>
                {l.is_active ? 'Активно' : 'Снято'}
              </button>
              <Link href={`/market/${l.id}`}
                className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Просмотр ↗
              </Link>
            </ItemRow>
          ))}
        </Section>

        {/* Услуги */}
        {orgs.length > 0 && (
          <Section
            title="Услуги и занятия"
            count={services.length}
            addHref="/dashboard/services/new"
            addLabel="+ Добавить"
            empty={services.length === 0}
            emptyText="Опишите занятия вашей организации"
          >
            {services.map(s => (
              <ItemRow key={s.id}
                title={s.title}
                sub={`${s.category}${s.age_from ? ` · ${s.age_from}–${s.age_to ?? '?'} лет` : ''} · ${s.org_name}`}
                onDelete={() => deleteService(s.id)}
                deleteConfirm={`Удалить услугу «${s.title}»?`}
              />
            ))}
          </Section>
        )}

      </div>
    </div>
  )
}

/* ── Переиспользуемые компоненты ── */

function Section({ title, count, addHref, addLabel, empty, emptyText, children }: {
  title: string; count: number; addHref: string; addLabel: string
  empty: boolean; emptyText: string; children?: React.ReactNode
}) {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-white font-bold text-base">{title}</h2>
          {count > 0 && (
            <span className="text-xs text-white/25 font-semibold px-2 py-0.5 rounded-full border border-white/8">
              {count}
            </span>
          )}
        </div>
        <Link href={addHref}
          className="px-3 py-1.5 rounded-xl text-xs font-bold text-black hover:opacity-90 transition-opacity"
          style={{ background: '#FFD700' }}>
          {addLabel}
        </Link>
      </div>

      {empty ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center">
          <p className="text-white/25 text-sm mb-2">{emptyText}</p>
          <Link href={addHref} className="text-xs text-white/40 hover:text-white transition-colors underline underline-offset-2">
            {addLabel}
          </Link>
        </div>
      ) : (
        <div className="space-y-2">{children}</div>
      )}
    </section>
  )
}

function ItemRow({ title, sub, extra, onDelete, deleteConfirm, children }: {
  title: string; sub: string; extra?: string
  onDelete: () => void; deleteConfirm: string
  children?: React.ReactNode
}) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="rounded-xl border border-white/7 px-4 py-3" style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm leading-snug">{title}</p>
          <p className="text-white/30 text-xs mt-0.5 truncate">{sub}</p>
          {extra && <p className="text-white/20 text-xs mt-0.5 truncate">📍 {extra}</p>}
        </div>

        {confirming ? (
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-white/40">Удалить?</span>
            <button onClick={() => { onDelete(); setConfirming(false) }}
              className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/10">
              Да
            </button>
            <button onClick={() => setConfirming(false)}
              className="text-xs text-white/30 hover:text-white/50 transition-colors px-2 py-1 rounded-lg hover:bg-white/5">
              Нет
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirming(true)}
            className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white/15 hover:text-red-400/70 hover:bg-red-400/10 transition-all text-sm">
            ✕
          </button>
        )}
      </div>

      {children && (
        <div className="flex items-center gap-4 mt-2.5 pt-2.5 border-t border-white/5 flex-wrap">
          {children}
        </div>
      )}
    </div>
  )
}
