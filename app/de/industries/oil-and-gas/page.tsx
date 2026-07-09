import OilandGas from '@/components/german/OilandGas';

export const metadata = {
    alternates: {
        canonical: '/de/industries/oil-and-gas',
        languages: {
            'en': 'https://space-sign.ai/industries/oil-and-gas',
            'de': 'https://space-sign.ai/de/industries/oil-and-gas',
            'ja': 'https://space-sign.ai/ja-jp/industries/oil-and-gas',
            'zh': 'https://space-sign.ai/chinese/industries/oil-and-gas',
            'x-default': 'https://space-sign.ai/industries/oil-and-gas',
        },
    },
    title: 'Öl & Gas | Space Sign',
    description: 'E-Signatur-Lösungen für die Öl- und Gasindustrie. Pachtverträge, Sicherheitsdokumente und Lieferantenverträge optimieren.',
};

export default function GermanOilAndGasPage() {
    return <OilandGas />;
}
