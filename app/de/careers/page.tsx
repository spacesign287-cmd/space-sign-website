import Careers from '@/components/german/careers';

export const metadata = {
    alternates: {
        canonical: '/de/careers',
        languages: {
            'en': 'https://space-sign.ai/careers',
            'de': 'https://space-sign.ai/de/careers',
            'ja': 'https://space-sign.ai/ja-jp/careers',
            'zh': 'https://space-sign.ai/chinese/careers',
            'x-default': 'https://space-sign.ai/careers',
        },
    },
    title: 'Karriere | Space Sign',
    description: 'Werden Sie Teil des Space Sign Teams. Entdecken Sie offene Stellen und helfen Sie uns, die Zukunft der digitalen Signaturen zu gestalten.',
};

export default function GermanCareersPage() {
    return <Careers />;
}
