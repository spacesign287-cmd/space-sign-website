import Features from '@/components/FeaturesSection'
import FeaturesShowcase from '@/components/FeaturesShowcase'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import IntegrationSignature from '@/components/IntegrationSignature'
import FAQ from '@/components/SpaceSignFAQ'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SPACE-SIGN',
  description: 'Space Sign - The most secure and user-friendly digital e-signature platform. Sign documents electronically with confidence.',
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <section className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4">
        <Hero/>
        <FeaturesShowcase/>
        <Features/>
        <IntegrationSignature/>
        <Integrations/>
        <FAQ/>
      </section>
    </main>
  )
}