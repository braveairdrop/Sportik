import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Спортивное питание',
  description: 'Научная база знаний: протеин, креатин, витамины, добавки — исследования ISSN, NIH, Harvard. Актуально 2024–2025',
}

export default function NutritionLayout({ children }: { children: React.ReactNode }) {
  return children
}
