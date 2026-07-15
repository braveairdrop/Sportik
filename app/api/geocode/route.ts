import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')
  if (!q) return NextResponse.json({ error: 'No query' }, { status: 400 })

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=1&accept-language=ru`
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Sportik/1.0 (sportik.app)' },
    })
    const data = await res.json()
    if (!data.length) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    const { lat, lon, display_name } = data[0]
    return NextResponse.json({ lat: parseFloat(lat), lng: parseFloat(lon), display_name })
  } catch {
    return NextResponse.json({ error: 'Geocoding failed' }, { status: 500 })
  }
}
