import Pricing from '@/components/PricingSection'
import EnglishWrapper from '@/components/EnglishWrapper'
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
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Pricing />
      </main>
    </EnglishWrapper>
  )
}