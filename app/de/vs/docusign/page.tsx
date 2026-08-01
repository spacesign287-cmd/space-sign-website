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
    title: 'Space Sign vs DocuSign: Kosten, KI & Sicherheit im Vergleich | 2026',
    description: 'Vergleichen Sie Space Sign vs DocuSign – Preise, KI-Funktionen und Sicherheit. Erfahren Sie, warum Teams zu uns wechseln. Kostenloser Test.',
};

export default function GermanDocuSignComparisonPage() {
    return <DocuSignComparison />;
}
