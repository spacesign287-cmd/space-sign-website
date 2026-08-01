import Comparison from '@/components/german/comparison';

export const metadata = {
    alternates: {
        canonical: '/de/vs',
        languages: {
            'en': 'https://space-sign.ai/compare',
            'de': 'https://space-sign.ai/de/vs',
            'ja': 'https://space-sign.ai/ja-jp/vs',
            'zh': 'https://space-sign.ai/chinese/vs',
            'x-default': 'https://space-sign.ai/compare',
        },
    },
    title: 'E-Signatur-Vergleich: Space Sign vs DocuSign, Adobe Sign & PandaDoc',
    description: 'Vergleichen Sie Space Sign mit DocuSign, Adobe Sign und PandaDoc – Preise, KI-Funktionen und Sicherheit. Kostenloser Test.',
};

export default function GermanVSPage() {
    return <Comparison />;
}
