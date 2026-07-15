'use client'

import dynamic from 'next/dynamic'

const ProvidersMap = dynamic(() => import('./ProvidersMap'), { ssr: false })

interface OrgMapSectionProps {
  orgs: { id: string; name: string; lat: number; lng: number; type: string }[]
}

export default function OrgMapSection({ orgs }: OrgMapSectionProps) {
  if (orgs.length === 0) return null
  return <ProvidersMap orgs={orgs} />
}
