'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const CATEGORIES = [
  'Обувь', 'Одежда', 'Экипировка', 'Инвентарь', 'Протеин', 'Добавки',
  'Аминокислоты', 'Витамины', 'Аксессуары', 'Тренажеры', 'Защита',
  'Гейнер', 'Жиросжигатели', 'Предтреник', 'Другое',
]

const CAT_ICONS: Record<string, string> = {
  'Обувь': '👟', 'Одежда': '👕', 'Экипировка': '🏋️', 'Инвентарь': '⚽',
  'Протеин': '💊', 'Добавки': '⚗️', 'Аминокислоты': '🧬', 'Витамины': '🌿',
  'Аксессуары': '🎒', 'Тренажеры': '🏃', 'Защита': '🛡', 'Гейнер': '💪',
  'Жиросжигатели': '🔥', 'Предтреник': '⚡', 'Другое': '📦',
}

type Shop = { id: string; name: string; type: string }
type Product = {
  id: string; name: string; description: string | null
  category: string; price: number | null; currency: string
  in_stock: boolean; org_id: string; image_url: string | null
}

const EMPTY_FORM = { name: '', description: '', category: 'Протеин', price: '', currency: 'RUB', in_stock: true }

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
  color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box',
}

export default function DashboardProductsPage() {
  const router = useRouter()
  const csvRef = useRef<HTMLInputElement>(null)

  const [shops, setShops] = useState<Shop[]>([])
  const [selectedShop, setSelectedShop] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState(EMPTY_FORM)
  const [adding, setAdding] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [uploadingId, setUploadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [csvImporting, setCsvImporting] = useState(false)
  const [csvCount, setCsvCount] = useState<number | null>(null)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/auth/login'); return }
      setUserId(data.user.id)
      const { data: orgs } = await supabase
        .from('organizations').select('id, name, type')
        .eq('user_id', data.user.id)
        .in('type', ['Спортивный магазин', 'Магазин спортивного питания'])
        .order('name')
      if (orgs) {
        setShops(orgs)
        if (orgs.length > 0) setSelectedShop(orgs[0].id)
      }
    })
  }, [router])

  useEffect(() => {
    if (selectedShop) loadProducts()
  }, [selectedShop])

  async function loadProducts() {
    const supabase = createClient()
    const { data } = await supabase.from('products').select('*').eq('org_id', selectedShop).order('created_at', { ascending: false })
    setProducts(data ?? [])
  }

  async function handleAdd() {
    if (!form.name.trim() || !selectedShop) return
    setSaving(true); setError(null)
    const supabase = createClient()
    const { error: err } = await supabase.from('products').insert({
      org_id: selectedShop, name: form.name.trim(),
      description: form.description.trim() || null, category: form.category,
      price: form.price ? parseFloat(form.price) : null,
      currency: form.currency, in_stock: form.in_stock,
    })
    setSaving(false)
    if (err) { setError(err.message); return }
    setForm(EMPTY_FORM); setAdding(false); loadProducts()
  }

  async function handleEdit(product: Product) {
    setEditId(product.id)
    setEditForm({
      name: product.name, description: product.description ?? '',
      category: product.category, price: product.price?.toString() ?? '',
      currency: product.currency, in_stock: product.in_stock,
    })
  }

  async function handleSaveEdit() {
    if (!editId) return
    setSaving(true)
    const supabase = createClient()
    await supabase.from('products').update({
      name: editForm.name.trim(), description: editForm.description.trim() || null,
      category: editForm.category, price: editForm.price ? parseFloat(editForm.price) : null,
      currency: editForm.currency, in_stock: editForm.in_stock,
    }).eq('id', editId)
    setSaving(false); setEditId(null); loadProducts()
  }

  async function handleDelete(id: string) {
    setDeletingId(id)
    const supabase = createClient()
    await supabase.from('products').delete().eq('id', id)
    setDeletingId(null)
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  async function toggleStock(p: Product) {
    const supabase = createClient()
    await supabase.from('products').update({ in_stock: !p.in_stock }).eq('id', p.id)
    setProducts(prev => prev.map(x => x.id === p.id ? { ...x, in_stock: !x.in_stock } : x))
  }

  async function handleImageUpload(productId: string, file: File) {
    setUploadingId(productId)
    const supabase = createClient()
    const ext = file.name.split('.').pop()
    const path = `${productId}.${ext}`
    const { error: upErr } = await supabase.storage.from('products').upload(path, file, { upsert: true })
    if (!upErr) {
      const { data: urlData } = supabase.storage.from('products').getPublicUrl(path)
      await supabase.from('products').update({ image_url: urlData.publicUrl }).eq('id', productId)
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, image_url: urlData.publicUrl } : p))
    }
    setUploadingId(null)
  }

  function handleCsvImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file || !selectedShop) return
    setCsvImporting(true)
    const reader = new FileReader()
    reader.onload = async (ev) => {
      const text = ev.target?.result as string
      const lines = text.split('\n').filter(l => l.trim())
      const header = lines[0].toLowerCase()
      const isHeader = header.includes('name') || header.includes('название')
      const rows = isHeader ? lines.slice(1) : lines

      const supabase = createClient()
      let count = 0
      for (const row of rows) {
        const cols = row.split(',').map(c => c.trim().replace(/^["']|["']$/g, ''))
        if (!cols[0]) continue
        const [name, description, category, priceStr] = cols
        await supabase.from('products').insert({
          org_id: selectedShop,
          name: name || 'Товар',
          description: description || null,
          category: CATEGORIES.includes(category) ? category : 'Другое',
          price: priceStr ? parseFloat(priceStr) : null,
          currency: 'RUB', in_stock: true,
        })
        count++
      }
      setCsvCount(count)
      setCsvImporting(false)
      loadProducts()
      setTimeout(() => setCsvCount(null), 3000)
    }
    reader.readAsText(file, 'utf-8')
    e.target.value = ''
  }

  function formatPrice(price: number | null, currency: string) {
    if (!price) return null
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
  }

  if (shops.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <p className="text-5xl mb-4">🛍</p>
          <h2 className="text-white font-black text-xl mb-3">Нет магазинов</h2>
          <p className="text-white/35 text-sm mb-6">Сначала добавьте организацию с типом «Спортивный магазин»</p>
          <Link href="/dashboard/organization/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-black hover:opacity-90"
            style={{ background: '#FFD700' }}>
            + Добавить магазин
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-white/30 hover:text-white/60 text-sm transition-colors">← Кабинет</Link>
          <span className="text-white/15">/</span>
          <h1 className="text-white font-black text-xl">Товары магазина</h1>
        </div>

        {/* Выбор магазина */}
        {shops.length > 1 && (
          <div className="flex gap-2 flex-wrap mb-6">
            {shops.map(s => (
              <button key={s.id} onClick={() => setSelectedShop(s.id)}
                className="px-4 py-2 rounded-xl border text-sm font-semibold transition-all"
                style={{
                  borderColor: selectedShop === s.id ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.1)',
                  background: selectedShop === s.id ? 'rgba(255,215,0,0.08)' : 'transparent',
                  color: selectedShop === s.id ? '#FFD700' : 'rgba(255,255,255,0.45)',
                }}>
                {s.type === 'Магазин спортивного питания' ? '💊' : '🛍'} {s.name}
              </button>
            ))}
          </div>
        )}

        {/* Тулбар */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          <p className="text-white/30 text-sm flex-1">{products.length} товаров</p>

          {/* CSV импорт */}
          <input ref={csvRef} type="file" accept=".csv,.txt" onChange={handleCsvImport} className="hidden" />
          <button onClick={() => csvRef.current?.click()} disabled={csvImporting}
            className="px-3 py-2 rounded-xl border border-white/12 text-xs text-white/45 hover:text-white/70 hover:border-white/22 transition-all disabled:opacity-40">
            {csvImporting ? '⏳ Импорт...' : csvCount !== null ? `✓ Добавлено ${csvCount}` : '📥 CSV импорт'}
          </button>

          <button onClick={() => setAdding(a => !a)}
            className="px-4 py-2 rounded-xl text-sm font-bold text-black hover:opacity-90 transition-opacity"
            style={{ background: '#FFD700' }}>
            {adding ? '✕ Отмена' : '+ Добавить товар'}
          </button>
        </div>

        {/* CSV подсказка */}
        <div className="text-xs text-white/20 mb-4 leading-relaxed">
          CSV формат: <span className="text-white/35">название, описание, категория, цена</span> (одна строка = один товар)
        </div>

        {/* Форма добавления */}
        {adding && (
          <div className="rounded-2xl border border-yellow-400/15 p-5 mb-6 space-y-4" style={{ background: 'rgba(255,215,0,0.04)' }}>
            <h3 className="text-white font-bold text-base">Новый товар</h3>
            {error && <p className="text-red-400/70 text-xs">{error}</p>}
            <ProductForm form={form} setForm={setForm} />
            <button onClick={handleAdd} disabled={saving || !form.name.trim()}
              className="w-full py-3 rounded-xl font-bold text-sm text-black hover:opacity-90 disabled:opacity-40"
              style={{ background: '#FFD700' }}>
              {saving ? 'Сохраняем...' : 'Добавить товар'}
            </button>
          </div>
        )}

        {/* Пусто */}
        {products.length === 0 && !adding && (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
            <p className="text-5xl mb-3">📦</p>
            <p className="text-white/30 text-sm">Добавьте первый товар или импортируйте из CSV</p>
          </div>
        )}

        {/* Список товаров */}
        <div className="space-y-2">
          {products.map(product => (
            <div key={product.id}>
              {/* Строка товара */}
              <div className="rounded-xl border border-white/7 px-4 py-3 flex items-center gap-3 transition-all"
                style={{ background: editId === product.id ? 'rgba(255,215,0,0.03)' : 'rgba(255,255,255,0.02)', borderColor: editId === product.id ? 'rgba(255,215,0,0.2)' : undefined }}>

                {/* Фото */}
                <label className="relative flex-shrink-0 cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center text-xl"
                    style={{ background: product.image_url ? undefined : 'rgba(255,215,0,0.08)' }}>
                    {product.image_url
                      ? <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                      : CAT_ICONS[product.category] ?? '📦'}
                    {uploadingId === product.id && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                        <span className="inline-block w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs">📷</span>
                  </div>
                  <input type="file" accept="image/*" className="hidden"
                    onChange={e => { const f = e.target.files?.[0]; if (f) handleImageUpload(product.id, f) }} />
                </label>

                <div className="flex-1 min-w-0">
                  <Link href={`/shops/products/${product.id}`}
                    className="text-white font-semibold text-sm hover:text-yellow-300 transition-colors line-clamp-1">
                    {product.name}
                  </Link>
                  <p className="text-white/25 text-xs mt-0.5">
                    {product.category}
                    {product.price && <span className="ml-2 text-white/40">{formatPrice(product.price, product.currency)}</span>}
                  </p>
                </div>

                {/* Наличие */}
                <button onClick={() => toggleStock(product)}
                  className="text-xs font-bold px-2.5 py-1 rounded-lg transition-all flex-shrink-0"
                  style={{
                    background: product.in_stock ? 'rgba(0,200,150,0.1)' : 'rgba(255,255,255,0.05)',
                    color: product.in_stock ? '#00C896' : 'rgba(255,255,255,0.3)',
                    border: `1px solid ${product.in_stock ? 'rgba(0,200,150,0.2)' : 'rgba(255,255,255,0.08)'}`,
                  }}>
                  {product.in_stock ? '✓' : '✗'}
                </button>

                {/* Редактировать */}
                <button onClick={() => editId === product.id ? setEditId(null) : handleEdit(product)}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white/25 hover:text-yellow-400/70 hover:bg-yellow-400/10 transition-all text-sm">
                  ✏
                </button>

                {/* Удалить */}
                <button onClick={() => handleDelete(product.id)} disabled={deletingId === product.id}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white/20 hover:text-red-400/70 hover:bg-red-400/10 transition-all text-sm disabled:opacity-40">
                  ✕
                </button>
              </div>

              {/* Форма редактирования */}
              {editId === product.id && (
                <div className="rounded-b-xl border border-t-0 border-yellow-400/15 px-4 pb-4 pt-3 space-y-3" style={{ background: 'rgba(255,215,0,0.03)' }}>
                  <ProductForm form={editForm} setForm={setEditForm} compact />
                  <div className="flex gap-2">
                    <button onClick={handleSaveEdit} disabled={saving}
                      className="flex-1 py-2 rounded-xl font-bold text-sm text-black hover:opacity-90 disabled:opacity-40"
                      style={{ background: '#FFD700' }}>
                      {saving ? 'Сохраняем...' : 'Сохранить'}
                    </button>
                    <button onClick={() => setEditId(null)}
                      className="px-4 py-2 rounded-xl text-sm text-white/40 hover:text-white/70 border border-white/10 transition-all">
                      Отмена
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductForm({ form, setForm, compact }: {
  form: typeof EMPTY_FORM
  setForm: React.Dispatch<React.SetStateAction<typeof EMPTY_FORM>>
  compact?: boolean
}) {
  return (
    <div className="space-y-3">
      <div>
        {!compact && <label className="text-white/35 text-xs mb-1.5 block">Название *</label>}
        <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          placeholder="Название товара" style={inputStyle} />
      </div>
      {!compact && (
        <div>
          <label className="text-white/35 text-xs mb-1.5 block">Описание</label>
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="Краткое описание..." rows={2} style={{ ...inputStyle, resize: 'vertical' as const }} />
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <div>
          {!compact && <label className="text-white/35 text-xs mb-1.5 block">Категория</label>}
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={inputStyle}>
            {['Протеин', 'Добавки', 'Аминокислоты', 'Витамины', 'Предтреник', 'Гейнер', 'Жиросжигатели',
              'Обувь', 'Одежда', 'Экипировка', 'Инвентарь', 'Аксессуары', 'Тренажеры', 'Защита', 'Другое']
              .map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          {!compact && <label className="text-white/35 text-xs mb-1.5 block">Цена (руб.)</label>}
          <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
            placeholder="Цена" style={inputStyle} />
        </div>
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <div onClick={() => setForm(f => ({ ...f, in_stock: !f.in_stock }))}
          className="w-10 h-6 rounded-full transition-colors flex-shrink-0 relative"
          style={{ background: form.in_stock ? '#00C896' : 'rgba(255,255,255,0.1)' }}>
          <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-transform"
            style={{ left: form.in_stock ? '22px' : '4px' }} />
        </div>
        <span className="text-white/55 text-sm">В наличии</span>
      </label>
    </div>
  )
}

