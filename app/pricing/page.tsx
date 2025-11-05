import Pricing from '@/components/PricingSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Choose the perfect Space Sign plan for your business. Transparent pricing with no hidden fees.',
  alternates: {
    canonical: '/pricing',
  },
}

export default function PricingPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <Pricing />
    </main>
  )
}