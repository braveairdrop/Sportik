'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const SPORT_TYPES = ['Бег', 'Футбол', 'Бокс', 'Плавание', 'Велоспорт', 'Фитнес', 'Дзюдо', 'Волейбол', 'Баскетбол', 'Теннис', 'CrossFit', 'Борьба', 'Другое']

type Ev = {
  id: string; title: string; city: string; event_date: string
  event_end: string | null; sport_type: string | null; organizer: string | null
  source_name: string | null; source_url: string | null
}

const EMPTY = {
  title: '', description: '', city: '', address: '',
  event_date: '', event_end: '', sport_type: 'Бег', organizer: '', url: '',
  source_name: '', source_url: '',
}

export default function DashboardEventsPage() {
  const router = useRouter()
  const [events, setEvents] = useState<Ev[]>([])
  const [form, setForm] = useState(EMPTY)
  const [adding, setAdding] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [orgName, setOrgName] = useState('')

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const { data: org } = await supabase
        .from('organizations').select('name').eq('user_id', data.user.id).limit(1).single()
      if (org) { setOrgName(org.name); setForm(f => ({ ...f, organizer: org.name })) }
      loadEvents(data.user.id)
    })
  }, [router])

  async function loadEvents(uid: string) {
    const supabase = createClient()
    // Загружаем события организаций пользователя (по organizer имени)
    const { data: orgs } = await supabase.from('organizations').select('name').eq('user_id', uid)
    const names = (orgs ?? []).map((o: any) => o.name)
    if (!names.length) return
    const { data } = await supabase.from('events').select('*').in('organizer', names).order('event_date', { ascending: false })
    setEvents(data ?? [])
  }

  async function handleAdd() {
    if (!form.title.trim() || !form.event_date || !form.city.trim()) return
    setSaving(true)
    const supabase = createClient()
    await supabase.from('events').insert({
      title: form.title.trim(),
      description: form.description.trim() || null,
      city: form.city.trim(),
      address: form.address.trim() || null,
      event_date: form.event_date,
      event_end: form.event_end || null,
      sport_type: form.sport_type,
      organizer: form.organizer.trim() || orgName || null,
      url: form.url.trim() || null,
      source_name: form.source_name.trim() || null,
      source_url: form.source_url.trim() || null,
    })
    setSaving(false)
    setForm({ ...EMPTY, organizer: orgName, sport_type: form.sport_type })
    setAdding(false)
    const supabase2 = createClient()
    const { data: { user } } = await supabase2.auth.getUser()
    if (user) loadEvents(user.id)
  }

  async function handleDelete(id: string) {
    setDeletingId(id)
    const supabase = createClient()
    await supabase.from('events').delete().eq('id', id)
    setDeletingId(null)
    setEvents(prev => prev.filter(e => e.id !== id))
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  }

  const upcoming = events.filter(e => new Date(e.event_date) >= new Date())
  const past = events.filter(e => new Date(e.event_date) < new Date())

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Мои мероприятия</h1>
        </div>

        <div className="flex items-center justify-between mb-5">
          <p className="text-white/30 text-sm">{upcoming.length} предстоящих</p>
          <button onClick={() => setAdding(a => !a)}
            className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
            style={{ background: '#FF6B35' }}>
            {adding ? '✕ Отмена' : '+ Добавить мероприятие'}
          </button>
        </div>

        {/* Форма добавления */}
        {adding && (
          <div className="rounded-2xl border p-5 mb-6 space-y-4"
            style={{ borderColor: 'rgba(255,107,53,0.2)', background: 'rgba(255,107,53,0.04)' }}>
            <h3 className="text-white font-bold text-base">Новое мероприятие</h3>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Название *</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="Городской полумарафон" style={inputStyle} />
            </div>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Описание</label>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                rows={2} placeholder="Подробности..." style={{ ...inputStyle, resize: 'vertical' as const }} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Город *</label>
                <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  placeholder="" style={inputStyle} />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Вид спорта</label>
                <select value={form.sport_type} onChange={e => setForm(f => ({ ...f, sport_type: e.target.value }))} style={inputStyle}>
                  {SPORT_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Адрес</label>
              <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                placeholder="Лужники, главный вход" style={inputStyle} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Дата начала *</label>
                <input type="datetime-local" value={form.event_date}
                  onChange={e => setForm(f => ({ ...f, event_date: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Дата окончания</label>
                <input type="datetime-local" value={form.event_end}
                  onChange={e => setForm(f => ({ ...f, event_end: e.target.value }))} style={inputStyle} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Организатор</label>
                <input value={form.organizer} onChange={e => setForm(f => ({ ...f, organizer: e.target.value }))}
                  placeholder={orgName} style={inputStyle} />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Ссылка (сайт/регистрация)</label>
                <input value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
                  placeholder="https://..." style={inputStyle} />
              </div>
            </div>

            <div className="rounded-xl border border-white/7 p-4 space-y-3"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-white/25 text-xs font-semibold tracking-widest uppercase">Источник информации</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Название источника</label>
                  <input value={form.source_name} onChange={e => setForm(f => ({ ...f, source_name: e.target.value }))}
                    placeholder="РПБ, Russiarunning..." style={inputStyle} />
                </div>
                <div>
                  <label className="text-white/35 text-xs mb-1.5 block">Ссылка на источник</label>
                  <input value={form.source_url} onChange={e => setForm(f => ({ ...f, source_url: e.target.value }))}
                    placeholder="https://russiarunning.com/..." style={inputStyle} />
                </div>
              </div>
            </div>

            <button onClick={handleAdd} disabled={saving || !form.title.trim() || !form.event_date || !form.city.trim()}
              className="w-full py-3 rounded-xl font-bold text-sm text-white hover:opacity-90 disabled:opacity-40"
              style={{ background: '#FF6B35' }}>
              {saving ? 'Сохраняем...' : 'Добавить мероприятие'}
            </button>
          </div>
        )}

        {/* Предстоящие */}
        {upcoming.length === 0 && !adding ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
            <p className="text-5xl mb-3">📅</p>
            <p className="text-white/30 text-sm">Добавьте первое мероприятие</p>
          </div>
        ) : (
          <div className="space-y-2">
            {upcoming.map(ev => (
              <div key={ev.id} className="rounded-xl border border-white/7 px-4 py-3 flex items-center gap-3"
                style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm line-clamp-1">{ev.title}</p>
                  <p className="text-white/25 text-xs mt-0.5">
                    📍 {ev.city} · 🗓 {formatDate(ev.event_date)}
                    {ev.sport_type && <span className="ml-2 text-white/35">{ev.sport_type}</span>}
                  </p>
                </div>
                <Link href="/events" className="text-xs text-white/25 hover:text-white/50 transition-colors flex-shrink-0">↗</Link>
                <button onClick={() => handleDelete(ev.id)} disabled={deletingId === ev.id}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white/20 hover:text-red-400/70 hover:bg-red-400/10 transition-all text-sm disabled:opacity-40">
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Прошедшие */}
        {past.length > 0 && (
          <div className="mt-8">
            <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Прошедшие</p>
            <div className="space-y-2 opacity-40">
              {past.slice(0, 5).map(ev => (
                <div key={ev.id} className="rounded-xl border border-white/5 px-4 py-2.5 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-white/50 text-sm line-clamp-1">{ev.title}</p>
                    <p className="text-white/25 text-xs">{ev.city} · {formatDate(ev.event_date)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}
