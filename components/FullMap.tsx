'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'

export interface MapOrg {
  id: string
  name: string
  type: string
  city: string
  country?: string
  lat: number
  lng: number
  phone?: string | null
  services: { title: string; category: string }[]
  avgRating?: number | null
  ratingCount?: number
}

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

function getColor(org: MapOrg) {
  return categoryColors[org.services[0]?.category] ?? '#E53935'
}

function makeIcon(leaflet: any, color: string, active = false) {
  if (active) {
    return leaflet.divIcon({
      html: `<div style="position:relative;width:32px;height:32px">
        <div style="
          position:absolute;inset:0;border-radius:50%;
          background:${color}44;
          animation:kp-ping 1.4s cubic-bezier(0,0,0.2,1) infinite;
        "></div>
        <div style="
          position:absolute;inset:6px;border-radius:50%;
          background:${color};
          border:2.5px solid white;
          box-shadow:0 0 0 3px ${color}88, 0 4px 14px rgba(0,0,0,0.6);
        "></div>
      </div>`,
      className: '',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    })
  }
  return leaflet.divIcon({
    html: `<div style="
      background:${color};
      width:13px;height:13px;
      border-radius:50%;
      border:2px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.4);
    "></div>`,
    className: '',
    iconSize: [13, 13],
    iconAnchor: [6, 6],
  })
}

function starsHtml(avg: number | null | undefined, count: number | undefined): string {
  const n = count ?? 0
  if (!avg || n === 0) {
    return '<div style="color:rgba(255,255,255,0.7);font-size:10px;margin-bottom:8px">Нет оценок</div>'
  }
  const rounded = Math.round(avg)
  const stars = Array.from({ length: 5 }, (_, i) =>
    `<span style="color:${i < rounded ? '#FFD700' : 'rgba(255,255,255,0.3)'}">★</span>`
  ).join('')
  const word = n === 1 ? 'оценка' : n >= 2 && n <= 4 ? 'оценки' : 'оценок'
  return `<div style="display:flex;align-items:center;gap:5px;margin-bottom:8px">
    <div style="font-size:15px;letter-spacing:1px">${stars}</div>
    <span style="color:rgba(255,255,255,0.7);font-size:11px">${avg.toFixed(1)} · ${n} ${word}</span>
  </div>`
}

function buildPopupHtml(org: MapOrg) {
  const color = getColor(org)
  const servicesHtml = org.services.slice(0, 3).map(s => {
    const c = categoryColors[s.category] ?? '#78909C'
    return `<span style="background:${c}22;color:${c};padding:2px 7px;border-radius:5px;font-size:10px;font-weight:700;white-space:nowrap">${s.title}</span>`
  }).join('')

  const orgIcon =
    org.type === 'Спортивная секция' ? '🏃'
    : org.type === 'Образовательный центр' ? '📚'
    : org.type === 'Творческая студия' ? '🎨'
    : org.type === 'Репетитор' ? '✏️'
    : org.type === 'Детский клуб' ? '🎈' : '⭐'

  return `
    <div style="min-width:200px;max-width:240px;font-family:'Nunito',sans-serif">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <div style="width:34px;height:34px;border-radius:10px;background:${color}22;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">${orgIcon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:800;font-size:13px;color:#fff;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${org.name}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.65);margin-top:2px">${org.city}${org.country ? `, ${org.country}` : ''}</div>
        </div>
      </div>
      ${starsHtml(org.avgRating, org.ratingCount)}
      ${servicesHtml ? `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:${org.phone ? '10px' : '0'}">${servicesHtml}</div>` : ''}
      ${org.phone ? `<a href="tel:${org.phone}" style="display:flex;align-items:center;gap:6px;color:#FFD700;font-size:13px;font-weight:800;text-decoration:none;margin-top:2px" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
        <span style="font-size:14px">📞</span>${org.phone}
      </a>` : ''}
    </div>
  `
}

interface Props {
  orgs: MapOrg[]
  highlightedId?: string | null
  onHover?: (org: MapOrg | null) => void
  onClickMarker?: (org: MapOrg) => void
}

export default function FullMap({ orgs, highlightedId, onHover, onClickMarker }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const leafletRef = useRef<any>(null)
  const markersRef = useRef<Map<string, { marker: any; color: string }>>(new Map())
  const firstFitRef = useRef(false)

  // Инициализация карты — один раз
  useEffect(() => {
    if (!containerRef.current) return

    import('leaflet').then((L) => {
      if (!containerRef.current || mapRef.current) return
      const leaflet = L.default ?? L
      leafletRef.current = leaflet

      const map = leaflet.map(containerRef.current!, {
        center: [55.75, 37.62],
        zoom: 4,
        zoomControl: false,
      })

      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
      }).addTo(map)

      mapRef.current = map
      setTimeout(() => map.invalidateSize(), 150)
      setTimeout(() => map.invalidateSize(), 500)
    })

    return () => {
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null }
      markersRef.current.clear()
      firstFitRef.current = false
    }
  }, [])

  // Обновление маркеров при изменении списка организаций
  useEffect(() => {
    if (!mapRef.current || !leafletRef.current) return
    const leaflet = leafletRef.current
    const map = mapRef.current

    // Удаляем старые маркеры
    markersRef.current.forEach(({ marker }) => marker.remove())
    markersRef.current.clear()

    // Добавляем новые
    orgs.forEach((org) => {
      const color = getColor(org)
      const isActive = org.id === highlightedId

      const marker = leaflet.marker([org.lat, org.lng], {
        icon: makeIcon(leaflet, color, isActive),
      }).addTo(map)

      marker.bindPopup(buildPopupHtml(org), {
        closeButton: false,
        className: 'sportik-popup',
        offset: leaflet.point(0, -8),
        autoPan: false,
      })

      marker.on('mouseover', () => { marker.openPopup(); onHover?.(org) })
      marker.on('mouseout',  () => { marker.closePopup(); onHover?.(null) })
      marker.on('click',     () => { marker.closePopup(); onClickMarker?.(org) })

      markersRef.current.set(org.id, { marker, color })
    })

    // fitBounds только при первой загрузке
    if (!firstFitRef.current && orgs.length > 0) {
      firstFitRef.current = true
      if (orgs.length === 1) {
        map.setView([orgs[0].lat, orgs[0].lng], 13)
      } else {
        map.fitBounds(orgs.map(o => [o.lat, o.lng] as [number, number]), { padding: [50, 50] })
      }
    }
  }, [orgs])

  // Подсветка + панорамирование к выбранному маркеру
  useEffect(() => {
    if (!leafletRef.current) return
    const leaflet = leafletRef.current
    markersRef.current.forEach(({ marker, color }, id) => {
      const isActive = id === highlightedId
      marker.setIcon(makeIcon(leaflet, color, isActive))
      if (isActive && mapRef.current) {
        const latlng = marker.getLatLng()
        mapRef.current.panTo([latlng.lat, latlng.lng], { animate: true, duration: 0.5 })
      }
    })
  }, [highlightedId])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
    </div>
  )
}
