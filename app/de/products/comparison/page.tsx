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
    title: 'Produktvergleich | Space Sign',
    description: 'Vergleichen Sie Space Sign mit anderen E-Signatur- und digitalen Notarisierungslösungen. Sehen Sie, wie wir uns von der Konkurrenz abheben.',
};

export default function GermanComparisonPage() {
    return <Comparison />;
}
