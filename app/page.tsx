import Features from '@/components/FeaturesSection'
import FeaturesShowcase from '@/components/FeaturesShowcase'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import IntegrationSignature from '@/components/IntegrationSignature'
import FAQ from '@/components/SpaceSignFAQ'
import AILayerShowcase from '@/components/AILayerShowcase'
import BrandFAQ from '@/components/BrandFAQ'
import EnglishWrapper from '@/components/EnglishWrapper'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Best Electronic Signature Software for Business | SpaceSign',
  description: 'The leading digital signature software for enterprise & SMBs. Secure online contract signing made easy. Start your free trial of the best eSignature platform.',
  // Best practice: duplicate this for OpenGraph (social media)
  openGraph: {
    title: 'Best Electronic Signature Software for Business | SpaceSign',
    description: 'The leading digital signature software for enterprise & SMBs. Secure online contract signing made easy.',
  },
  alternates: {
    canonical: '/',
  },
  keywords: [
    'e-signature',
    'digital signature',
    'electronic signature',
    'document signing',
    'online signature',
    'Space Sign',
    'secure signing',
    'digital signing platform',
    'esign software',
    'contract signing',
    'paperless signing',
    'remote signing',
    'legally binding signatures',
    'workflow automation',
    'document management',
    'free e-signature trial',
  ],
}

export default function Home() {
  return (
    <EnglishWrapper>
      <main className="overflow-x-hidden">
        <section className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4">
          <Hero/>
          <BrandFAQ/>
          <FeaturesShowcase/>
          <Features/>
          <IntegrationSignature/>
          <AILayerShowcase
            title="SpacE-Sign AI for every agreement"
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
    </EnglishWrapper>
  )
}