'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'

export interface MapPickerHandle {
  moveTo: (lat: number, lng: number) => void
}

interface MapPickerProps {
  lat: number | null
  lng: number | null
  onChange: (lat: number, lng: number) => void
}

const MapPicker = forwardRef<MapPickerHandle, MapPickerProps>(function MapPicker({ lat, lng, onChange }, ref) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markerRef = useRef<any>(null)
  const leafletRef = useRef<any>(null)

  useImperativeHandle(ref, () => ({
    moveTo(newLat: number, newLng: number) {
      const map = mapRef.current
      const L = leafletRef.current
      if (!map || !L) return
      map.setView([newLat, newLng], 14)
      if (markerRef.current) {
        markerRef.current.setLatLng([newLat, newLng])
      } else {
        const icon = L.divIcon({
          html: `<div style="background:#FFD700;width:18px;height:18px;border-radius:50%;border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.5)"></div>`,
          className: '',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        })
        markerRef.current = L.marker([newLat, newLng], { icon }).addTo(map)
      }
    },
  }))

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    import('leaflet').then((L) => {
      if (!containerRef.current || mapRef.current) return

      const leaflet = L.default ?? L
      leafletRef.current = leaflet

      const map = leaflet.map(containerRef.current!, {
        center: [lat ?? 55.75, lng ?? 37.62],
        zoom: lat ? 13 : 4,
      })

      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
      }).addTo(map)

      const markerIcon = leaflet.divIcon({
        html: `<div style="background:#FFD700;width:18px;height:18px;border-radius:50%;border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.5)"></div>`,
        className: '',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      })

      if (lat && lng) {
        markerRef.current = leaflet.marker([lat, lng], { icon: markerIcon }).addTo(map)
      }

      map.on('click', (e: any) => {
        const { lat: clickLat, lng: clickLng } = e.latlng
        if (markerRef.current) {
          markerRef.current.setLatLng([clickLat, clickLng])
        } else {
          markerRef.current = leaflet.marker([clickLat, clickLng], { icon: markerIcon }).addTo(map)
        }
        onChange(
          Math.round(clickLat * 1000000) / 1000000,
          Math.round(clickLng * 1000000) / 1000000,
        )
      })

      mapRef.current = map
      setTimeout(() => map.invalidateSize(), 150)
    })

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        markerRef.current = null
        leafletRef.current = null
      }
    }
  }, [])

  return (
    <div>
      <div
        ref={containerRef}
        style={{ height: 260, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}
      />
      <p className="text-xs text-white/25 mt-2">Кликните на карту, чтобы отметить расположение</p>
    </div>
  )
})

export default MapPicker
