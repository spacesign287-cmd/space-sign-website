import EnterprisePage from '@/components/german/EnterprisePage';

export const metadata = {
    alternates: {
        canonical: '/de/enterprise',
        languages: {
            'en': 'https://space-sign.ai/enterprise',
            'de': 'https://space-sign.ai/de/enterprise',
            'ja': 'https://space-sign.ai/ja-jp/enterprise',
            'zh': 'https://space-sign.ai/chinese/enterprise',
            'x-default': 'https://space-sign.ai/enterprise',
        },
    },
    title: 'Enterprise | Space Sign',
    description: 'Enterprise E-Signatur-Lösungen mit erweiterten Sicherheitsfunktionen, benutzerdefinierten Integrationen, dedizierten Support und unbegrenzter Skalierbarkeit.',
};

export default function GermanEnterprisePage() {
    return <EnterprisePage />;
}
