import Features from '@/components/FeaturesSection'
import FeaturesShowcase from '@/components/FeaturesShowcase'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import IntegrationSignature from '@/components/IntegrationSignature'
import FAQ from '@/components/SpaceSignFAQ'
import AILayerShowcase from '@/components/AILayerShowcase'
import BrandFAQ from '@/components/BrandFAQ'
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
        <BrandFAQ/>
        <FeaturesShowcase/>
        <Features/>
        <IntegrationSignature/>
        <AILayerShowcase
          title="AI copilots for every agreement"
          description="Document Chat, clause analysis, conversational follow-ups, and repository search highlighting now ship inside SpaceSign so teams move from upload to answer in seconds."
          bullets={[
            'Securely reference every message with audit-ready citations.',
            'Surface blockers before handoffs with automated risk insights.',
            'Launch the AI experience directly from any deal room or template.',
          ]}
          align="left"
        />
        <Integrations/>
        <FAQ/>
      </section>
    </main>
  )
}