import GermanHero from '@/components/german/Hero';
import GermanFeatures from '@/components/german/FeaturesSection';
import GermanFeaturesShowcase from '@/components/german/FeaturesShowcase';
import GermanIntegrations from '@/components/german/Integrations';
import GermanIntegrationSignature from '@/components/german/IntegrationSignature';
import GermanFAQ from '@/components/german/SpaceSignFAQ';
import GermanAILayerShowcase from '@/components/german/AILayerShowcase';
import GermanBrandFAQ from '@/components/german/BrandFAQ';
import GlobalPresence from '@/components/GlobalPresence';
import EnterpriseTrustBar from '@/components/EnterpriseTrustBar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/de',
        languages: {
            'en': 'https://space-sign.ai',
            'de': 'https://space-sign.ai/de',
            'ja': 'https://space-sign.ai/ja-jp',
            'zh': 'https://space-sign.ai/chinese',
            'x-default': 'https://space-sign.ai',
        },
    },
  title: 'KI-Vertragsanalyse & Elektronische Signatur-Plattform',
  description: 'Revolutionäre KI-gestützte Vertragsintelligenz und digitale Signaturplattform. Erkennen Sie Risiken, analysieren Sie Klauseln und signieren Sie sicher in einem Arbeitsbereich. Kostenlose Testversion verfügbar.',
  openGraph: {
    title: 'KI-Vertragsanalyse & Elektronische Signatur-Plattform',
    description: 'Revolutionäre KI-gestützte Vertragsintelligenz und digitale Signaturplattform. Erkennen Sie Risiken, analysieren Sie Klauseln und signieren Sie sicher in einem Arbeitsbereich.',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'de_DE',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 1200,
        height: 630,
        alt: 'SpaceSign KI-Vertragsanalyse-Plattform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KI-Vertragsanalyse & Elektronische Signatur-Plattform',
    description: 'Revolutionäre KI-gestützte Vertragsintelligenz und digitale Signaturplattform. Kostenlose Testversion verfügbar.',
    images: ['/images/icononly_transparent_nobuffer.png'],
    creator: '@spacesign',
    site: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': 160,
    },
  },
  category: 'Business Software',
  classification: 'KI-Vertragsanalyse und Elektronische Signatur-Plattform',
  keywords: [
    // Primäre Hochabsicht-Keywords
    'KI Vertragsanalyse Software',
    'elektronische signatur plattform',
    'digitale signatur software',
    'vertragsverwaltungssystem',
    'dokumentenautomatisierung',
    // KI-fokussierte Keywords
    'KI dokumentenintelligenz',
    'vertragsrisikoerkennung',
    'klauselextraktion software',
    'KI vertragsüberprüfung automatisierung',
    'dokumenten chat KI',
    // E-Signatur-Begriffe
    'elektronische signatur lösung',
    'digitale vertragssignierung',
    'sichere online signaturen',
    'automatisierter dokumenten-workflow',
    // Marken- und Wettbewerbsbegriffe
    'SpaceSign',
    'Space Sign KI',
    'vertragsintelligenz plattform',
    'KI-gestützte e-signatur',
  ],
};

export default function GermanHomePage() {
  return (
    <main className="overflow-x-hidden">
      {/* Hero-Bereich mit KI-Vertragsanalyse & E-Signaturen */}
      <section 
        className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4"
        role="banner"
        aria-label="SpaceSign KI-Vertragsanalyse und Elektronische Signatur-Plattform"
      >
        <GermanHero />
        
        {/* Markenvertrauen-Bereich */}
        <aside aria-label="Markenpartnerschaften und FAQ">
          <GermanBrandFAQ />
        </aside>
        
        {/* Produktfunktionen-Showcase */}
        <section aria-label="KI-gestützte Funktionen-Showcase">
          <GermanFeaturesShowcase />
        </section>
        
        {/* Kernplattform-Funktionen */}
        <section aria-label="Vertragsverwaltung und Signatur-Funktionen">
          <GermanFeatures />
        </section>
        
        {/* Integration-Fähigkeiten */}
        <section aria-label="Integration und Signatur-Lösungen">
          <GermanIntegrationSignature />
        </section>
        
        {/* KI-Intelligenz-Plattform */}
        <section aria-label="KI-Vertragsanalyse-Fähigkeiten">
          <GermanAILayerShowcase
            title="SpacE-Sign KI für jede Vereinbarung"
            description="Dokumenten-Chat, Klauselanalyse, Konversations-Nachverfolgung und Repository-Suche mit Hervorhebung sind jetzt in SpaceSign integriert, damit Teams in Sekunden vom Upload zur Antwort gelangen."
            bullets={[
              'Referenzieren Sie jede Nachricht sicher mit prüfbereiten Zitaten.',
              'Identifizieren Sie Blocker vor Übergaben mit automatisierten Risikoeinblicken.',
              'Starten Sie das KI-Erlebnis direkt aus jedem Deal-Raum oder jeder Vorlage.',
            ]}
            align="left"
          />
        </section>
        
        {/* Drittanbieter-Integrationen */}
        <section aria-label="Software-Integrationen und Partnerschaften">
          <GermanIntegrations />
        </section>
        
        {/* Enterprise Deployment, Support & Security */}
        <EnterpriseTrustBar locale="de" />

        {/* Global Presence Section */}
        <GlobalPresence locale="de" />
        
        {/* Häufig gestellte Fragen */}
        <section aria-label="Häufig gestellte Fragen zu SpaceSign">
          <GermanFAQ />
        </section>
      </section>
    </main>
  );
}
