'use client'

import dynamic from 'next/dynamic'

const FullMap = dynamic(() => import('./FullMap'), { ssr: false })

interface MapOrg {
  id: string
  name: string
  type: string
  city: string
  lat: number
  lng: number
  services: { title: string; category: string }[]
}

export default function FullMapSection({ orgs }: { orgs: MapOrg[] }) {
  return <FullMap orgs={orgs} />
}
