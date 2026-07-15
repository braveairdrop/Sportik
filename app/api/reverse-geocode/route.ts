import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat')
  const lng = req.nextUrl.searchParams.get('lng')
  if (!lat || !lng) return NextResponse.json({ error: 'No coordinates' }, { status: 400 })

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=ru`
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Sportik/1.0 (sportik.app)' },
    })
    const data = await res.json()
    const addr = data.address ?? {}
    const city = addr.city ?? addr.town ?? addr.village ?? addr.county ?? addr.state ?? null
    return NextResponse.json({ city, country: addr.country ?? null })
  } catch {
    return NextResponse.json({ error: 'Reverse geocoding failed' }, { status: 500 })
  }
}
