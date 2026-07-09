import Hospitality from '@/components/german/Hospitality';

export const metadata = {
    alternates: {
        canonical: '/de/industries/hospitality',
        languages: {
            'en': 'https://space-sign.ai/industries/hospitality',
            'de': 'https://space-sign.ai/de/industries/hospitality',
            'ja': 'https://space-sign.ai/ja-jp/industries/hospitality',
            'zh': 'https://space-sign.ai/chinese/industries/hospitality',
            'x-default': 'https://space-sign.ai/industries/hospitality',
        },
    },
    title: 'Gastgewerbe | Space Sign',
    description: 'E-Signatur-Lösungen für Hotels und Gastronomie. Gästevereinbarungen, Veranstaltungsverträge und Lieferantendokumente optimieren.',
};

export default function GermanHospitalityPage() {
    return <Hospitality />;
}
