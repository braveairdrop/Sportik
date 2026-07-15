import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'
import FullMapSection from '@/components/FullMapSection'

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

export default async function MapPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  let orgs: any[] = []

  if (url && key) {
    const supabase = createClient(url, key)
    const { data } = await supabase
      .from('organizations')
      .select('id, name, type, city, lat, lng, services(title, category)')
      .not('lat', 'is', null)
      .not('lng', 'is', null)
    orgs = data ?? []
  }

  const categories = [...new Set(orgs.flatMap(o => o.services.map((s: any) => s.category)))]

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 65px)' }}>

      {/* Верхняя панель */}
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4 border-b border-white/8 flex-none"
        style={{ background: 'rgba(15,14,13,0.95)' }}>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-white/30 text-sm hover:text-white/60 transition-colors">← Главная</Link>
          <div>
            <h1 className="text-white font-bold text-base leading-tight">Карта организаций</h1>
            <p className="text-white/30 text-xs">{orgs.length} {orgs.length === 1 ? 'организация' : orgs.length < 5 ? 'организации' : 'организаций'} на карте</p>
          </div>
        </div>

        {/* Легенда */}
        <div className="hidden sm:flex items-center gap-3 flex-wrap">
          {Object.entries(categoryColors).slice(0, 6).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full border-2 border-white/40" style={{ background: color }} />
              <span className="text-xs text-white/40">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Карта — на весь экран */}
      <div className="flex-1 relative">
        {orgs.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="text-5xl opacity-30">🗺️</span>
            <p className="text-white/30 text-sm">Нет организаций с координатами</p>
            <p className="text-white/20 text-xs">При добавлении организации укажите адрес на карте</p>
          </div>
        ) : (
          <FullMapSection orgs={orgs} />
        )}
      </div>
    </div>
  )
}
