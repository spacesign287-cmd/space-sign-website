import Infrastructure from '@/components/german/Infrastructure';

export const metadata = {
    alternates: {
        canonical: '/de/industries/infrastructure',
        languages: {
            'en': 'https://space-sign.ai/industries/infrastructure',
            'de': 'https://space-sign.ai/de/industries/infrastructure',
            'ja': 'https://space-sign.ai/ja-jp/industries/infrastructure',
            'zh': 'https://space-sign.ai/chinese/industries/infrastructure',
            'x-default': 'https://space-sign.ai/industries/infrastructure',
        },
    },
    title: 'Infrastruktur | Space Sign',
    description: 'E-Signatur-Lösungen für Infrastrukturprojekte. Bauverträge, Genehmigungen und Projektdokumentation effizient verwalten.',
};

export default function GermanInfrastructurePage() {
    return <Infrastructure />;
}
