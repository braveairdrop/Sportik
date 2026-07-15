'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { MapPickerHandle } from '@/components/MapPicker'

const MapPicker = dynamic(() => import('@/components/MapPicker'), { ssr: false })

const COUNTRIES = [
  '— Европа —',
  'Великобритания', 'Германия', 'Франция', 'Нидерланды', 'Испания', 'Италия',
  'Португалия', 'Бельгия', 'Швейцария', 'Австрия', 'Швеция', 'Норвегия',
  'Дания', 'Финляндия', 'Польша', 'Чехия', 'Словакия', 'Венгрия', 'Румыния',
  'Болгария', 'Сербия', 'Хорватия', 'Греция', 'Ирландия',
  'Латвия', 'Литва', 'Эстония',
  'Россия', 'Беларусь', 'Украина', 'Казахстан', 'Узбекистан', 'Азербайджан',
  'Армения', 'Грузия', 'Кыргызстан', 'Молдова', 'Таджикистан', 'Туркменистан',
  '— Северная и Южная Америка —',
  'США', 'Канада', 'Мексика', 'Бразилия', 'Аргентина', 'Чили', 'Колумбия',
  '— Азия и Океания —',
  'Израиль', 'ОАЭ', 'Турция', 'Китай', 'Япония', 'Южная Корея', 'Индия',
  'Таиланд', 'Сингапур', 'Австралия', 'Новая Зеландия',
]

const ORG_TYPES = [
  '— Секции и клубы —',
  'Спортивная секция',
  'Детский клуб',
  'Образовательный центр',
  'Творческая студия',
  'Логопедический кабинет',
  'Психологический центр',
  'Репетитор',
  '— Магазины —',
  'Спортивный магазин',
  'Магазин спортивного питания',
  '— Другое —',
  'Другое',
]

const AUDIENCES = [
  'Для всех',
  'Для детей',
  'Для взрослых',
]

export default function NewOrganizationPage() {
  const router = useRouter()
  const mapRef = useRef<MapPickerHandle>(null)
  const [loading, setLoading] = useState(false)
  const [geocoding, setGeocoding] = useState(false)
  const [error, setError] = useState('')
  const [geoHint, setGeoHint] = useState('')
  const [form, setForm] = useState({
    name: '',
    type: 'Спортивная секция',
    audience: 'Для всех',
    description: '',
    city: '',
    country: '',
    address: '',
    phone: '',
    email: '',
    website: '',
  })
  const [lat, setLat] = useState<number | null>(null)
  const [lng, setLng] = useState<number | null>(null)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleGeocode = async () => {
    const query = [form.address, form.city, form.country].filter(Boolean).join(', ')
    if (!query.trim()) { setGeoHint('Введите хотя бы город'); return }
    setGeocoding(true)
    setGeoHint('')
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`)
      if (!res.ok) { setGeoHint('Адрес не найден, попробуйте изменить'); return }
      const data = await res.json()
      setLat(data.lat)
      setLng(data.lng)
      mapRef.current?.moveTo(data.lat, data.lng)
      setGeoHint(`Найдено: ${data.display_name.slice(0, 80)}...`)
    } catch {
      setGeoHint('Ошибка геокодирования')
    } finally {
      setGeocoding(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }

    const { error } = await supabase.from('organizations').insert({
      user_id: user.id,
      ...form,
      lat,
      lng,
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  const fieldClass = "w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors"

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-white/30 text-sm hover:text-white/60 transition-colors mb-8">
          ← Личный кабинет
        </Link>

        <h1 className="text-2xl font-black text-white mb-1">Добавить организацию</h1>
        <p className="text-white/35 text-sm mb-8">Ваша организация появится в публичном каталоге</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Название *</label>
            <input value={form.name} onChange={set('name')} required placeholder="Студия «Олимп»" className={fieldClass} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Тип организации *</label>
              <select value={form.type} onChange={set('type')} className={fieldClass} style={{ background: '#1a1a1a', color: '#fff' }}>
                {ORG_TYPES.map((t, i) => t.startsWith('—')
                  ? <option key={i} disabled style={{ background: '#1a1a1a', color: '#555' }}>{t}</option>
                  : <option key={t} value={t} style={{ background: '#1a1a1a', color: '#fff' }}>{t}</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Аудитория</label>
              <select value={form.audience} onChange={set('audience')} className={fieldClass} style={{ background: '#1a1a1a', color: '#fff' }}>
                {AUDIENCES.map(a => <option key={a} value={a} style={{ background: '#1a1a1a', color: '#fff' }}>{a}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Описание</label>
            <textarea
              value={form.description}
              onChange={set('description')}
              rows={3}
              placeholder="Чем занимаетесь, для кого, особенности..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Город *</label>
              <input value={form.city} onChange={set('city')} required placeholder="" className={fieldClass} />
            </div>
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Страна</label>
              <select value={form.country} onChange={set('country')} className={fieldClass} style={{ background: '#1a1a1a', color: '#fff' }}>
                {COUNTRIES.map((c, i) => c === '—'
                  ? <option key={i} disabled value="" style={{ background: '#1a1a1a', color: '#444' }}>──────────</option>
                  : <option key={c} value={c} style={{ background: '#1a1a1a', color: '#fff' }}>{c}</option>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Адрес</label>
            <div className="flex gap-2">
              <input
                value={form.address}
                onChange={set('address')}
                placeholder="ул. Ленина, 12, офис 3"
                className={`${fieldClass} flex-1`}
              />
              <button
                type="button"
                onClick={handleGeocode}
                disabled={geocoding}
                className="flex-none px-4 py-3 rounded-xl text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
                style={{ background: '#FFD700' }}
              >
                {geocoding ? '...' : '📍 Найти'}
              </button>
            </div>
            {geoHint && (
              <p className={`text-xs mt-1.5 ${geoHint.startsWith('Найдено') ? 'text-green-400/70' : 'text-red-400/70'}`}>
                {geoHint}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
              Расположение на карте
              <span className="ml-2 normal-case text-white/20 font-normal">— нажмите «Найти» или кликните на карту</span>
            </label>
            <MapPicker ref={mapRef} lat={lat} lng={lng} onChange={(la, ln) => { setLat(la); setLng(ln) }} />
            {lat && lng && (
              <p className="text-xs text-white/25 mt-1">
                Координаты: {lat.toFixed(5)}, {lng.toFixed(5)}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Телефон</label>
              <input value={form.phone} onChange={set('phone')} placeholder="" className={fieldClass} />
            </div>
            <div>
              <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={set('email')} placeholder="info@studio.ru" className={fieldClass} />
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Сайт</label>
            <input value={form.website} onChange={set('website')} placeholder="https://studio.ru" className={fieldClass} />
          </div>

          {error && (
            <div className="rounded-xl px-4 py-3 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-sm text-black transition-opacity hover:opacity-90 disabled:opacity-50"
            style={{ background: '#FFD700' }}
          >
            {loading ? 'Сохранение...' : 'Добавить в каталог'}
          </button>
        </form>
      </div>
    </div>
  )
}
