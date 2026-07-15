'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const CATEGORIES = [
  'Инвентарь', 'Одежда и обувь', 'Экипировка', 'Тренажеры',
  'Велоспорт', 'Зимний спорт', 'Единоборства', 'Спортивное питание', 'Другое',
]

const CONDITIONS = [
  { value: 'new',      label: 'Новый — не использовался' },
  { value: 'like_new', label: 'Как новый — почти не использовался' },
  { value: 'good',     label: 'Хорошее состояние — есть следы использования' },
  { value: 'fair',     label: 'Удовлетворительное — заметный износ' },
]

const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD — Доллар США' },
  { code: 'EUR', symbol: '€', label: 'EUR — Евро' },
  { code: 'GBP', symbol: '£', label: 'GBP — Фунт стерлингов' },
  { code: 'RUB', symbol: '₽', label: 'RUB — Российский рубль' },
  { code: 'KZT', symbol: '₸', label: 'KZT — Казахстанский тенге' },
  { code: 'UAH', symbol: '₴', label: 'UAH — Украинская гривна' },
  { code: 'BYN', symbol: 'Br', label: 'BYN — Белорусский рубль' },
  { code: 'CNY', symbol: '¥', label: 'CNY — Китайский юань' },
  { code: 'TRY', symbol: '₺', label: 'TRY — Турецкая лира' },
]

type Listing = {
  id: string; title: string; category: string; condition: string
  price: number | null; price_negotiable: boolean; currency: string
  city: string | null; country: string | null
  is_active: boolean; image_url: string | null; created_at: string
}

const EMPTY = {
  title: '', description: '', category: '', condition: 'good',
  price: '', currency: 'USD', price_negotiable: false,
  city: '', country: '',
  phone: '', telegram: '',
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}

const selectStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.1)', background: '#1a1a1e',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}

export default function DashboardMarketPage() {
  const router = useRouter()
  const [listings, setListings] = useState<Listing[]>([])
  const [form, setForm] = useState(EMPTY)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [adding, setAdding] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingId, setUploadingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState('')
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({})
  const newPhotoRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      setUserId(data.user.id)
      await loadListings(data.user.id)
      setLoading(false)
    })
  }, [router])

  async function loadListings(uid: string) {
    const supabase = createClient()
    const { data } = await supabase
      .from('marketplace_listings')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: false })
    setListings(data ?? [])
  }

  function handleNewPhoto(file: File) {
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  async function handleAdd() {
    if (!form.title.trim() || !form.category) return
    setSaving(true)
    const supabase = createClient()

    const { data: inserted } = await supabase.from('marketplace_listings').insert({
      user_id: userId,
      title: form.title.trim(),
      description: form.description?.trim() || null,
      category: form.category,
      condition: form.condition,
      price: form.price ? parseFloat(form.price) : null,
      price_negotiable: form.price_negotiable,
      currency: form.currency,
      city: form.city.trim() || null,
      country: form.country.trim() || null,
      phone: form.phone.trim() || null,
      telegram: form.telegram.trim() || null,
    }).select().single()

    if (inserted && photoFile) {
      const ext = photoFile.name.split('.').pop()
      const path = `market/${inserted.id}.${ext}`
      const { error } = await supabase.storage.from('products').upload(path, photoFile, { upsert: true })
      if (!error) {
        const { data: urlData } = supabase.storage.from('products').getPublicUrl(path)
        await supabase.from('marketplace_listings').update({ image_url: urlData.publicUrl }).eq('id', inserted.id)
      }
    }

    setSaving(false)
    setForm(EMPTY)
    setPhotoFile(null)
    setPhotoPreview(null)
    setAdding(false)
    loadListings(userId)
  }

  function resetForm() {
    setForm(EMPTY)
    setPhotoFile(null)
    setPhotoPreview(null)
    setAdding(false)
  }

  async function toggleActive(id: string, current: boolean) {
    const supabase = createClient()
    await supabase.from('marketplace_listings').update({ is_active: !current }).eq('id', id)
    setListings(prev => prev.map(l => l.id === id ? { ...l, is_active: !current } : l))
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    await supabase.from('marketplace_listings').delete().eq('id', id)
    setListings(prev => prev.filter(l => l.id !== id))
  }

  async function handleImageUpload(listingId: string, file: File) {
    setUploadingId(listingId)
    const supabase = createClient()
    const ext = file.name.split('.').pop()
    const path = `market/${listingId}.${ext}`
    const { error } = await supabase.storage.from('products').upload(path, file, { upsert: true })
    if (!error) {
      const { data: urlData } = supabase.storage.from('products').getPublicUrl(path)
      await supabase.from('marketplace_listings').update({ image_url: urlData.publicUrl }).eq('id', listingId)
      setListings(prev => prev.map(l => l.id === listingId ? { ...l, image_url: urlData.publicUrl } : l))
    }
    setUploadingId(null)
  }

  const active = listings.filter(l => l.is_active)
  const inactive = listings.filter(l => !l.is_active)

  function set(field: string, value: any) {
    setForm(f => ({ ...f, [field]: value }))
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">

        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Мои объявления</h1>
          <Link href="/market" className="ml-auto text-xs text-white/30 hover:text-white/60 transition-colors">
            Маркет ↗
          </Link>
        </div>

        {/* Тулбар */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-white/30 text-sm">{active.length} активных</p>
          <button
            onClick={() => adding ? resetForm() : setAdding(true)}
            className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90"
            style={{ background: '#FFD700' }}
          >
            {adding ? '✕ Отмена' : '+ Новое объявление'}
          </button>
        </div>

        {/* Форма */}
        {adding && (
          <div className="rounded-2xl border border-yellow-400/15 p-5 mb-6 space-y-4"
            style={{ background: 'rgba(255,215,0,0.03)' }}>
            <h3 className="text-white font-bold">Новое объявление</h3>

            {/* Фото */}
            <div>
              <label className="text-white/35 text-xs mb-2 block">Фото</label>
              <label className="cursor-pointer block">
                <input
                  ref={newPhotoRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handleNewPhoto(f) }}
                />
                {photoPreview ? (
                  <div className="relative w-full rounded-xl overflow-hidden" style={{ height: 200 }}>
                    <img src={photoPreview} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={e => { e.preventDefault(); setPhotoFile(null); setPhotoPreview(null) }}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white/80 hover:text-white flex items-center justify-center text-sm"
                    >✕</button>
                    <div className="absolute bottom-2 left-2 text-xs text-white/50 bg-black/40 px-2 py-0.5 rounded-lg">
                      Нажмите для замены
                    </div>
                  </div>
                ) : (
                  <div className="w-full rounded-xl border-2 border-dashed border-white/10 hover:border-white/20 transition-colors flex flex-col items-center justify-center gap-2 text-white/30 hover:text-white/50"
                    style={{ height: 130 }}>
                    <span className="text-3xl">📷</span>
                    <span className="text-xs">Нажмите для выбора фото</span>
                  </div>
                )}
              </label>
            </div>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Название *</label>
              <input
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="Например: боксёрские перчатки 12oz"
                style={inputStyle}
              />
            </div>

            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Описание</label>
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                rows={3}
                placeholder="Размер, производитель, причина продажи, особенности..."
                style={{ ...inputStyle, resize: 'vertical' as const }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Категория *</label>
                <select value={form.category} onChange={e => set('category', e.target.value)} style={selectStyle}>
                  <option value="" style={{ background: '#1a1a1e' }}>— выберите —</option>
                  {CATEGORIES.map(c => (
                    <option key={c} value={c} style={{ background: '#1a1a1e' }}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Состояние</label>
                <select value={form.condition} onChange={e => set('condition', e.target.value)} style={selectStyle}>
                  {CONDITIONS.map(c => (
                    <option key={c.value} value={c.value} style={{ background: '#1a1a1e' }}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Цена + валюта */}
            <div>
              <label className="text-white/35 text-xs mb-1.5 block">Цена</label>
              <div className="flex gap-2">
                <select
                  value={form.currency}
                  onChange={e => set('currency', e.target.value)}
                  style={{ ...selectStyle, width: 'auto', minWidth: 130 }}
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code} style={{ background: '#1a1a1e' }}>{c.symbol} {c.code}</option>
                  ))}
                </select>
                <input
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={e => set('price', e.target.value)}
                  placeholder="0 = бесплатно"
                  style={{ ...inputStyle, flex: 1 }}
                />
              </div>
              <label className="flex items-center gap-3 cursor-pointer mt-3">
                <div
                  onClick={() => set('price_negotiable', !form.price_negotiable)}
                  className="w-10 h-6 rounded-full relative transition-colors flex-none"
                  style={{ background: form.price_negotiable ? '#FFD700' : 'rgba(255,255,255,0.1)' }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full transition-all"
                    style={{ left: form.price_negotiable ? '22px' : '4px' }}
                  />
                </div>
                <span className="text-white/55 text-sm">Торг уместен</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Город</label>
                <input
                  value={form.city}
                  onChange={e => set('city', e.target.value)}
                  placeholder=""
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Страна</label>
                <input
                  value={form.country}
                  onChange={e => set('country', e.target.value)}
                  placeholder=""
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Телефон</label>
                <input
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder=""
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="text-white/35 text-xs mb-1.5 block">Telegram</label>
                <input
                  value={form.telegram}
                  onChange={e => set('telegram', e.target.value)}
                  placeholder="@username"
                  style={inputStyle}
                />
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={saving || !form.title.trim() || !form.category}
              className="w-full py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 disabled:opacity-40"
              style={{ background: '#FFD700' }}
            >
              {saving ? 'Публикуем...' : 'Опубликовать объявление'}
            </button>
          </div>
        )}

        {/* Пусто */}
        {!loading && listings.length === 0 && !adding && (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
            <p className="text-5xl mb-3">🏷</p>
            <p className="text-white/30 text-sm mb-2">Вы ещё ничего не продаёте</p>
            <p className="text-white/20 text-xs">Разместите объявление — его увидят все посетители маркета</p>
          </div>
        )}

        {/* Активные */}
        {active.length > 0 && (
          <div className="space-y-2 mb-6">
            {active.map(l => (
              <ListingRow
                key={l.id}
                listing={l}
                onToggle={() => toggleActive(l.id, l.is_active)}
                onDelete={() => handleDelete(l.id)}
                onImageUpload={(file) => handleImageUpload(l.id, file)}
                uploading={uploadingId === l.id}
                fileRef={(el) => { fileRefs.current[l.id] = el }}
              />
            ))}
          </div>
        )}

        {/* Снятые с продажи */}
        {inactive.length > 0 && (
          <div>
            <p className="text-white/20 text-xs tracking-widest uppercase mb-3">Снятые с продажи</p>
            <div className="space-y-2 opacity-50">
              {inactive.map(l => (
                <ListingRow
                  key={l.id}
                  listing={l}
                  onToggle={() => toggleActive(l.id, l.is_active)}
                  onDelete={() => handleDelete(l.id)}
                  onImageUpload={(file) => handleImageUpload(l.id, file)}
                  uploading={uploadingId === l.id}
                  fileRef={(el) => { fileRefs.current[l.id] = el }}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

function ListingRow({ listing, onToggle, onDelete, onImageUpload, uploading, fileRef }: {
  listing: Listing
  onToggle: () => void
  onDelete: () => void
  onImageUpload: (file: File) => void
  uploading: boolean
  fileRef: (el: HTMLInputElement | null) => void
}) {
  const price = formatPrice(listing.price, listing.currency ?? 'USD', listing.price_negotiable)

  return (
    <div
      className="rounded-xl border border-white/7 px-4 py-3 flex items-center gap-3"
      style={{ background: 'rgba(255,255,255,0.02)' }}
    >
      {/* Фото */}
      <label className="relative flex-shrink-0 cursor-pointer group">
        <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center text-2xl bg-white/5">
          {listing.image_url
            ? <img src={listing.image_url} alt="" className="w-full h-full object-cover" />
            : '📦'
          }
          {uploading && (
            <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-white text-xs">📷</span>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) onImageUpload(f) }}
        />
      </label>

      <div className="flex-1 min-w-0">
        <Link
          href={`/market/${listing.id}`}
          className="text-white font-semibold text-sm hover:text-yellow-300 transition-colors line-clamp-1"
        >
          {listing.title}
        </Link>
        <p className="text-white/30 text-xs mt-0.5">
          {listing.category}
          {listing.city && <span className="ml-2">· {listing.city}</span>}
          <span className="ml-2 text-yellow-400/70">{price}</span>
        </p>
      </div>

      <button
        onClick={onToggle}
        className="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg transition-all"
        style={{
          background: listing.is_active ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.05)',
          color: listing.is_active ? '#00C896' : 'rgba(255,255,255,0.3)',
          border: `1px solid ${listing.is_active ? 'rgba(0,200,150,0.2)' : 'rgba(255,255,255,0.08)'}`,
        }}
      >
        {listing.is_active ? 'Активно' : 'Снято'}
      </button>

      <button
        onClick={onDelete}
        className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white/20 hover:text-red-400/70 hover:bg-red-400/10 transition-all text-sm"
      >
        ✕
      </button>
    </div>
  )
}

function formatPrice(price: number | null, currency: string, negotiable: boolean) {
  if (!price) return negotiable ? 'Договорная' : 'Бесплатно'
  const cur = CURRENCIES.find(c => c.code === currency)
  const sym = cur?.symbol ?? currency
  return `${sym}${new Intl.NumberFormat('en').format(price)}`
}
