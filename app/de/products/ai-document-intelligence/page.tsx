import AIDocumentIntelligence from '@/components/german/AIDocumentIntelligence';

export const metadata = {
    alternates: {
        canonical: '/de/products/ai-document-intelligence',
        languages: {
            'en': 'https://space-sign.ai/products/ai-document-intelligence',
            'de': 'https://space-sign.ai/de/products/ai-document-intelligence',
            'ja': 'https://space-sign.ai/ja-jp/products/ai-document-intelligence',
            'zh': 'https://space-sign.ai/chinese/products/ai-document-intelligence',
            'x-default': 'https://space-sign.ai/products/ai-document-intelligence',
        },
    },
    title: 'KI-Dokumentenintelligenz | Space Sign',
    description: 'Fortschrittliche KI-gestützte Dokumentenanalyse. Metadaten extrahieren, mit Dokumenten chatten und Verträge automatisch analysieren.',
};

export default function GermanAIDocumentIntelligencePage() {
    return <AIDocumentIntelligence />;
}
