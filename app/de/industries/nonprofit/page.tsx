import Nonprofit from '@/components/german/Nonprofit';

export const metadata = {
    alternates: {
        canonical: '/de/industries/nonprofit',
        languages: {
            'en': 'https://space-sign.ai/industries/nonprofit',
            'de': 'https://space-sign.ai/de/industries/nonprofit',
            'ja': 'https://space-sign.ai/ja-jp/industries/nonprofit',
            'zh': 'https://space-sign.ai/chinese/industries/nonprofit',
            'x-default': 'https://space-sign.ai/industries/nonprofit',
        },
    },
    title: 'Non-Profit | Space Sign',
    description: 'E-Signatur-Lösungen für gemeinnützige Organisationen. Spendervereinbarungen, Freiwilligenformulare und Zuschussanträge optimieren.',
};

export default function GermanNonprofitPage() {
    return <Nonprofit />;
}
