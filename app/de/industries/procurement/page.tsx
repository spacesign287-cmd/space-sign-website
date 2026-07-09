import Procurement from '@/components/german/Procurement';

export const metadata = {
    alternates: {
        canonical: '/de/industries/procurement',
        languages: {
            'en': 'https://space-sign.ai/industries/procurement',
            'de': 'https://space-sign.ai/de/industries/procurement',
            'ja': 'https://space-sign.ai/ja-jp/industries/procurement',
            'zh': 'https://space-sign.ai/chinese/industries/procurement',
            'x-default': 'https://space-sign.ai/industries/procurement',
        },
    },
    title: 'Beschaffung | Space Sign',
    description: 'E-Signatur-Lösungen für Beschaffungsteams. Lieferantenverträge, Bestellungen und Beschaffungsdokumente optimieren.',
};

export default function GermanProcurementPage() {
    return <Procurement />;
}
