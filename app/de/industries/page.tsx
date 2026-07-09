import type { Metadata } from 'next';
import IndustriesList from '@/components/IndustriesList';

export const metadata: Metadata = {
    alternates: {
        canonical: '/de/industries',
        languages: {
            'en': 'https://space-sign.ai/industries',
            'de': 'https://space-sign.ai/de/industries',
            'ja': 'https://space-sign.ai/ja-jp/industries',
            'zh': 'https://space-sign.ai/chinese/industries',
            'x-default': 'https://space-sign.ai/industries',
        },
    },
    title: 'Branchen | Space Sign',
    description:
        'Erfahren Sie, wie Space Sign maßgeschneiderte E-Signatur-Lösungen für jede Branche bereitstellt, vom Gesundheitswesen bis Immobilien.',
    };

const industriesItems = [
    {
        name: 'Buchhaltung & Steuern',
        href: '/de/industries/accounting-and-tax',
        slug: 'accounting-and-tax',
        description: 'Zeit sparen und Compliance-Anforderungen unterstützen.',
    },
    {
        name: 'Bauwesen',
        href: '/de/industries/construction',
        slug: 'construction',
        description: 'Digitale Vertragsworkflows aufbauen.',
    },
    {
        name: 'Bildung',
        href: '/de/industries/education',
        slug: 'education',
        description: 'Papierkram für Studenten und Mitarbeiter beschleunigen.',
    },
    {
        name: 'Regierung',
        href: '/de/industries/government',
        slug: 'government',
        description: 'Bürgererfahrungen neu gestalten.',
    },
    {
        name: 'Gesundheitswesen',
        href: '/de/industries/healthcare',
        slug: 'healthcare',
        description: 'Nahtlose Patientenerfahrungen im gesamten Versorgungsprozess.',
    },
    {
        name: 'IT/Betrieb',
        href: '/de/industries/it-operations',
        slug: 'it-operations',
        description: 'In Technologie investieren für die Zukunft.',
    },
    {
        name: 'Rechtswesen',
        href: '/de/industries/legal',
        slug: 'legal',
        description: 'Organisationen mit nahtlosen digitalen Verträgen unterstützen.',
    },
    {
        name: 'Life Sciences',
        href: '/de/industries/life-sciences',
        slug: 'life-sciences',
        description: 'Compliance-Verpflichtungen effizient erfüllen.',
    },
    {
        name: 'Non-Profit',
        href: '/de/industries/nonprofit',
        slug: 'nonprofit',
        description: 'Wirkung mit automatisierten Prozessen beschleunigen.',
    },
    {
        name: 'Immobilien',
        href: '/de/industries/real-estate',
        slug: 'real-estate',
        description: 'Alle Immobilientransaktionen an einem Ort verwalten.',
    },
    {
        name: 'Transport',
        href: '/de/industries/transportation',
        slug: 'transportation',
        description: 'Logistik und Betrieb vereinfachen.',
    },
    {
        name: 'Infrastruktur',
        href: '/de/industries/infrastructure',
        slug: 'infrastructure',
        description: 'Infrastrukturprojekte effizient aufbauen und verwalten.',
    },
    {
        name: 'Verteidigung',
        href: '/de/industries/defense',
        slug: 'defense',
        description: 'Verteidigungsoperationen sicher optimieren.',
    },
    {
        name: 'Marine',
        href: '/de/industries/marine',
        slug: 'marine',
        description: 'Maritime Operationen mit digitalen Lösungen durchführen.',
    },
    {
        name: 'Öl & Gas',
        href: '/de/industries/oil-and-gas',
        slug: 'oil-and-gas',
        description: 'Energiebranche-Operationen optimieren.',
    },
    {
        name: 'Gastgewerbe',
        href: '/de/industries/hospitality',
        slug: 'hospitality',
        description: 'Gästeerfahrungen mit nahtlosen Workflows verbessern.',
    },
    {
        name: 'Versicherung',
        href: '/de/industries/insurance',
        slug: 'insurance',
        description: 'Versicherungsbranche mit digitalen Verträgen transformieren.',
    },
    {
        name: 'Beschaffung',
        href: '/de/industries/procurement',
        slug: 'procurement',
        description: 'Source-to-Pay-Prozesse transformieren.',
    },
];

export default function GermanIndustriesPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 pt-24 pb-12 md:pt-32 md:pb-20">
                {/* Titel */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
                        <svg className="h-4 w-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="text-sm font-semibold text-purple-600">Branchenlösungen</span>
                    </div>
                    <h1 className="mb-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                        Lösungen für{' '}
                        <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            jede Branche
                        </span>
                    </h1>
                    <p className="text-lg text-gray-600">
                        Space Sign ist entwickelt, um die einzigartigen Herausforderungen und Compliance-Anforderungen Ihrer Branche zu erfüllen. Entdecken Sie, wie wir Ihre Verträge vereinfachen können.
                    </p>
                </div>

                <IndustriesList industries={industriesItems} />
            </div>
        </main>
    );
}
