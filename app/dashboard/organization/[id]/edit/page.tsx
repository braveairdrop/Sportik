'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { MapPickerHandle } from '@/components/MapPicker'

const MapPicker = dynamic(() => import('@/components/MapPicker'), { ssr: false })

const ORG_TYPES = [
  '— Секции и клубы —', 'Спортивная секция', 'Детский клуб', 'Образовательный центр',
  'Творческая студия', 'Логопедический кабинет', 'Психологический центр', 'Репетитор',
  '— Магазины —', 'Спортивный магазин', 'Магазин спортивного питания',
  '— Другое —', 'Другое',
]
const AUDIENCES = ['Для всех', 'Для детей', 'Для взрослых']
const SEPARATORS = ['— Секции и клубы —', '— Магазины —', '— Другое —']

export default function EditOrganizationPage() {
  const router = useRouter()
  const params = useParams()
  const orgId = params.id as string
  const mapRef = useRef<MapPickerHandle>(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [geocoding, setGeocoding] = useState(false)
  const [error, setError] = useState('')
  const [geoHint, setGeoHint] = useState('')
  const [form, setForm] = useState({
    name: '', type: 'Спортивная секция', audience: 'Для всех',
    description: '', city: '', country: '', address: '',
    phone: '', email: '', website: '',
  })
  const [lat, setLat] = useState<number | null>(null)
  const [lng, setLng] = useState<number | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      const { data: org, error: err } = await supabase
        .from('organizations').select('*').eq('id', orgId).single()
      if (err || !org || org.user_id !== data.user.id) { router.push('/dashboard'); return }
      setForm({
        name: org.name ?? '', type: org.type ?? 'Спортивная секция',
        audience: org.audience ?? 'Для всех', description: org.description ?? '',
        city: org.city ?? '', country: org.country ?? '',
        address: org.address ?? '', phone: org.phone ?? '',
        email: org.email ?? '', website: org.website ?? '',
      })
      setLat(org.lat ?? null)
      setLng(org.lng ?? null)
      setLoading(false)
    })
  }, [orgId, router])

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleGeocode = async () => {
    const q = [form.address, form.city, form.country].filter(Boolean).join(', ')
    if (!q.trim()) { setGeoHint('Введите хотя бы город'); return }
    setGeocoding(true); setGeoHint('')
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      if (data.lat && data.lng) {
        setLat(data.lat); setLng(data.lng)
        mapRef.current?.moveTo(data.lat, data.lng)
        setGeoHint('✓ Найдено на карте')
      } else setGeoHint('Адрес не найден')
    } catch { setGeoHint('Ошибка геокодирования') }
    setGeocoding(false)
  }

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.city.trim()) { setError('Заполните название и город'); return }
    setSaving(true); setError('')
    const supabase = createClient()
    const { error: err } = await supabase.from('organizations').update({
      name: form.name.trim(), type: form.type, audience: form.audience,
      description: form.description.trim() || null, city: form.city.trim(),
      country: form.country, address: form.address.trim() || null,
      phone: form.phone.trim() || null, email: form.email.trim() || null,
      website: form.website.trim() || null,
      lat: lat ?? null, lng: lng ?? null,
    }).eq('id', orgId)
    setSaving(false)
    if (err) { setError(err.message); return }
    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/60 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Редактировать организацию</h1>
        </div>

        {error && <p className="text-red-400/70 text-sm mb-4 p-3 rounded-xl border border-red-400/20 bg-red-400/5">{error}</p>}

        <div className="space-y-5">
          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Название *</label>
            <input value={form.name} onChange={set('name')} placeholder="Спортивная секция «Юный чемпион»" style={inp} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Тип организации</label>
              <select value={form.type} onChange={set('type')} style={inp}>
                {ORG_TYPES.map(t => (
                  <option key={t} value={t} disabled={SEPARATORS.includes(t)}
                    style={{ color: SEPARATORS.includes(t) ? '#555' : undefined }}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Аудитория</label>
              <select value={form.audience} onChange={set('audience')} style={inp}>
                {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Описание</label>
            <textarea value={form.description} onChange={set('description')} rows={3}
              placeholder="Расскажите об организации..." style={{ ...inp, resize: 'vertical' as const }} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Город *</label>
              <input value={form.city} onChange={set('city')} placeholder="" style={inp} />
            </div>
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Страна</label>
              <input value={form.country} onChange={set('country')} placeholder="" style={inp} />
            </div>
          </div>

          <div>
            <label className="text-white/40 text-xs mb-1.5 block">Адрес</label>
            <div className="flex gap-2">
              <input value={form.address} onChange={set('address')} placeholder="ул. Спортивная, 10" style={{ ...inp, flex: 1 }} />
              <button onClick={handleGeocode} disabled={geocoding}
                className="px-3 py-2 rounded-xl text-xs font-bold text-black disabled:opacity-50 flex-shrink-0"
                style={{ background: '#FFD700' }}>
                {geocoding ? '...' : '📍'}
              </button>
            </div>
            {geoHint && <p className="text-xs mt-1" style={{ color: geoHint.startsWith('✓') ? '#00C896' : 'rgba(255,100,100,0.7)' }}>{geoHint}</p>}
          </div>

          {/* Карта */}
          <div className="rounded-2xl overflow-hidden border border-white/10" style={{ height: 240 }}>
            <MapPicker ref={mapRef} lat={lat ?? 55.75} lng={lng ?? 37.61}
              onChange={(la, ln) => { setLat(la); setLng(ln) }} />
          </div>
          {lat && <p className="text-xs text-white/25">📍 {lat.toFixed(5)}, {lng?.toFixed(5)}</p>}

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Телефон</label>
              <input value={form.phone} onChange={set('phone')} placeholder="" style={inp} />
            </div>
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Email</label>
              <input value={form.email} onChange={set('email')} placeholder="info@org.ru" style={inp} />
            </div>
            <div>
              <label className="text-white/40 text-xs mb-1.5 block">Сайт</label>
              <input value={form.website} onChange={set('website')} placeholder="https://..." style={inp} />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={handleSubmit} disabled={saving}
              className="flex-1 py-3.5 rounded-2xl font-black text-sm text-black hover:opacity-90 disabled:opacity-40 transition-opacity"
              style={{ background: '#FFD700' }}>
              {saving ? 'Сохраняем...' : 'Сохранить изменения'}
            </button>
            <Link href="/dashboard"
              className="px-5 py-3.5 rounded-2xl border border-white/12 text-sm text-white/50 hover:text-white hover:border-white/25 transition-all text-center">
              Отмена
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

const inp: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}
