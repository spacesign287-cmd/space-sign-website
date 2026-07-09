import Comparison from '@/components/german/comparison';

export const metadata = {
    alternates: {
        canonical: '/de/vs',
        languages: {
            'en': 'https://space-sign.ai/vs',
            'de': 'https://space-sign.ai/de/vs',
            'ja': 'https://space-sign.ai/ja-jp/vs',
            'zh': 'https://space-sign.ai/chinese/vs',
            'x-default': 'https://space-sign.ai/vs',
        },
    },
    title: 'E-Signatur-Vergleich | Space Sign',
    description: 'Vergleichen Sie Space Sign mit anderen E-Signatur-Plattformen. Sehen Sie, wie wir uns von DocuSign, Adobe Sign und anderen abheben.',
};

export default function GermanVSPage() {
    return <Comparison />;
}
