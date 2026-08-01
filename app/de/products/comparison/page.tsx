import Comparison from '@/components/german/comparison';

export const metadata = {
    alternates: {
        canonical: '/de/products/comparison',
        languages: {
            'en': 'https://space-sign.ai/products/comparison',
            'de': 'https://space-sign.ai/de/products/comparison',
            'ja': 'https://space-sign.ai/ja-jp/products/comparison',
            'zh': 'https://space-sign.ai/chinese/products/comparison',
            'x-default': 'https://space-sign.ai/products/comparison',
        },
    },
    title: 'Space Sign vs DocuSign & Alternativen | Günstigere E-Signatur-Lösung',
    description: 'Vergleichen Sie Space Sign vs DocuSign, Adobe Sign und PandaDoc – Funktionen, Preise und KI-Fähigkeiten. Kostenloser Test.',
};

export default function GermanComparisonPage() {
    return <Comparison />;
}
