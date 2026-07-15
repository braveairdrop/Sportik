'use client'

import { useState, useEffect, useMemo } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { MapOrg } from '@/components/FullMap'

const FullMap = dynamic(() => import('@/components/FullMap'), { ssr: false })

const TABS = [
  { label: 'Все магазины', value: null as string | null, color: '#FFD700' },
  { label: '🛍 Спортивные', value: 'Спортивный магазин', color: '#FFD700' },
  { label: '💊 Питание', value: 'Магазин спортивного питания', color: '#00C896' },
]

type Shop = {
  id: string
  name: string
  type: string
  city: string
  country: string
  address: string | null
  phone: string | null
  website: string | null
  audience: string | null
  lat: number | null
  lng: number | null
  services: { title: string; category: string }[]
  avgRating: number | null
  ratingCount: number
}

function shopIcon(type: string) {
  return type === 'Магазин спортивного питания' ? '💊' : '🛍'
}
function shopColor(type: string) {
  return type === 'Магазин спортивного питания' ? '#00C896' : '#FFD700'
}
function plural(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return 'магазин'
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'магазина'
  return 'магазинов'
}

export default function ShopsPage() {
  const [allShops, setAllShops] = useState<Shop[]>([])
  const [tab, setTab] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [city, setCity] = useState('')

  useEffect(() => {
    ;(async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('organizations')
        .select('*, services(title, category), reviews(score)')
        .in('type', ['Спортивный магазин', 'Магазин спортивного питания'])
        .order('name')
      if (data) {
        setAllShops(data.map((o: any) => ({
          ...o,
          services: o.services ?? [],
          avgRating: o.reviews?.length
            ? o.reviews.reduce((s: number, r: any) => s + r.score, 0) / o.reviews.length
            : null,
          ratingCount: o.reviews?.length ?? 0,
        })))
      }
      setLoading(false)
    })()
  }, [])

  const filtered = useMemo(() => {
    let list = tab ? allShops.filter(s => s.type === tab) : allShops
    if (city.trim()) list = list.filter(s => s.city.toLowerCase().includes(city.toLowerCase()))
    return list
  }, [allShops, tab, city])

  const mapOrgs: MapOrg[] = useMemo(() =>
    filtered
      .filter(s => s.lat && s.lng)
      .map(s => ({
        id: s.id,
        name: s.name,
        type: s.type,
        city: s.city,
        country: s.country,
        lat: s.lat!,
        lng: s.lng!,
        phone: s.phone,
        services: s.services.length
          ? s.services
          : [{ title: s.type, category: 'Прочее' }],
        avgRating: s.avgRating,
        ratingCount: s.ratingCount,
      })),
  [filtered])

  const selected = filtered.find(s => s.id === selectedId) ?? null

  return (
    <div style={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>

      {/* Топбар */}
      <div style={{
        padding: '10px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(15,14,13,0.97)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
      }}>
        <Link href="/shops" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, textDecoration: 'none', flexShrink: 0 }}>
          ← Магазины
        </Link>

        <h1 style={{ color: '#fff', fontWeight: 900, fontSize: 16, margin: 0, flexShrink: 0 }}>
          Карта магазинов
        </h1>

        {/* Табы */}
        <div style={{ display: 'flex', gap: 6 }}>
          {TABS.map(t => (
            <button
              key={String(t.value)}
              onClick={() => setTab(t.value)}
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                border: '1px solid',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s',
                borderColor: tab === t.value ? `${t.color}55` : 'rgba(255,255,255,0.08)',
                background: tab === t.value ? `${t.color}14` : 'transparent',
                color: tab === t.value ? t.color : 'rgba(255,255,255,0.4)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Поиск по городу */}
        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="🏙 Город..."
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            color: '#fff',
            fontSize: 12,
            outline: 'none',
            width: 130,
          }}
        />

        <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.2)', fontSize: 11, flexShrink: 0 }}>
          {filtered.length} {plural(filtered.length)}
        </span>

        <Link
          href="/dashboard/organization/new"
          style={{
            padding: '5px 14px',
            borderRadius: 8,
            background: 'rgba(255,215,0,0.12)',
            border: '1px solid rgba(255,215,0,0.3)',
            color: '#FFD700',
            fontSize: 11,
            fontWeight: 700,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          + Добавить магазин
        </Link>
      </div>

      {/* Split */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Левая панель — список */}
        <div style={{
          width: 320,
          flexShrink: 0,
          overflowY: 'auto',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(12,11,10,0.98)',
        }}>
          {loading && (
            <div style={{ padding: 32, color: 'rgba(255,255,255,0.25)', fontSize: 13, textAlign: 'center' }}>
              Загрузка...
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>🛍</p>
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, lineHeight: 1.6 }}>
                Магазины не найдены.<br />
                <Link href="/dashboard/organization/new" style={{ color: '#FFD700', textDecoration: 'none' }}>
                  Добавьте первый →
                </Link>
              </p>
            </div>
          )}

          {filtered.map(shop => {
            const isSelected = shop.id === selectedId
            const color = shopColor(shop.type)
            return (
              <button
                key={shop.id}
                onClick={() => setSelectedId(isSelected ? null : shop.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  background: isSelected ? `${color}0e` : 'transparent',
                  borderLeft: `3px solid ${isSelected ? color : 'transparent'}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 24, flexShrink: 0, lineHeight: 1.2 }}>{shopIcon(shop.type)}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: '#fff', fontWeight: 800, fontSize: 13, margin: '0 0 3px', lineHeight: 1.3 }}>
                      {shop.name}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, margin: '0 0 6px' }}>
                      {shop.city}{shop.country ? `, ${shop.country}` : ''}
                    </p>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 5,
                        background: `${color}18`, color,
                      }}>
                        {shop.type}
                      </span>
                      {shop.audience && shop.audience !== 'Для всех' && (
                        <span style={{
                          fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 5,
                          background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.45)',
                        }}>
                          {shop.audience}
                        </span>
                      )}
                      {shop.avgRating && (
                        <span style={{ fontSize: 10, color: '#FFD700' }}>
                          ★ {shop.avgRating.toFixed(1)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {isSelected && (
                  <div style={{
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    {shop.address && (
                      <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, margin: '0 0 6px' }}>
                        📍 {shop.address}
                      </p>
                    )}
                    {shop.phone && (
                      <a href={`tel:${shop.phone}`} style={{ display: 'block', color: '#FFD700', fontSize: 12, fontWeight: 700, textDecoration: 'none', marginBottom: 4 }}>
                        📞 {shop.phone}
                      </a>
                    )}
                    {shop.website && (
                      <a href={shop.website} target="_blank" rel="noopener noreferrer"
                        style={{ display: 'block', color: '#00B4D8', fontSize: 11, textDecoration: 'none', marginBottom: 8 }}>
                        🌐 Перейти на сайт →
                      </a>
                    )}
                    <Link href={`/providers/${shop.id}`}
                      style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>
                      Открыть профиль →
                    </Link>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Правая панель — карта */}
        <div style={{ flex: 1 }}>
          <FullMap
            orgs={mapOrgs}
            highlightedId={selectedId}
            onClickMarker={org => setSelectedId(org.id === selectedId ? null : org.id)}
          />
        </div>
      </div>
    </div>
  )
}
