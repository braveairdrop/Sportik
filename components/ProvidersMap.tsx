'use client'

import { useEffect, useRef } from 'react'

interface MapOrg {
  id: string
  name: string
  lat: number
  lng: number
  type: string
}

export default function ProvidersMap({ orgs }: { orgs: MapOrg[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    import('leaflet').then((L) => {
      if (!containerRef.current || mapRef.current) return

      const leaflet = L.default ?? L

      const map = leaflet.map(containerRef.current!, {
        center: [55.75, 37.62],
        zoom: 5,
      })

      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
      }).addTo(map)

      const markerIcon = leaflet.divIcon({
        html: `<div style="background:#FFD700;width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.5)"></div>`,
        className: '',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      })

      orgs.forEach((org) => {
        leaflet
          .marker([org.lat, org.lng], { icon: markerIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:sans-serif;min-width:140px">
              <b style="display:block;margin-bottom:4px">${org.name}</b>
              <span style="color:#888;font-size:12px">${org.type}</span><br>
              <a href="/providers/${org.id}" style="color:#FFD700;font-size:12px;margin-top:6px;display:inline-block">Подробнее →</a>
            </div>`,
            { maxWidth: 200 }
          )
      })

      if (orgs.length === 1) {
        map.setView([orgs[0].lat, orgs[0].lng], 13)
      } else if (orgs.length > 1) {
        map.fitBounds(orgs.map((o) => [o.lat, o.lng] as [number, number]), { padding: [40, 40] })
      }

      mapRef.current = map
    })

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [orgs])

  return (
    <div
      ref={containerRef}
      style={{ height: 380, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}
    />
  )
}
