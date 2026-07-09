import DocuSignComparison from '@/components/german/DocuSignComparison';

export const metadata = {
    alternates: {
        canonical: '/de/vs/docusign',
        languages: {
            'en': 'https://space-sign.ai/vs/docusign',
            'de': 'https://space-sign.ai/de/vs/docusign',
            'ja': 'https://space-sign.ai/ja-jp/vs/docusign',
            'zh': 'https://space-sign.ai/chinese/vs/docusign',
            'x-default': 'https://space-sign.ai/vs/docusign',
        },
    },
    title: 'Space Sign vs DocuSign | Space Sign',
    description: 'Detaillierter Vergleich zwischen Space Sign und DocuSign. Bessere KI, niedrigere Kosten, Open-Source-Transparenz.',
};

export default function GermanDocuSignComparisonPage() {
    return <DocuSignComparison />;
}
