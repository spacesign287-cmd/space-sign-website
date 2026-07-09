import ENotarization from '@/components/german/eNotarization';

export const metadata = {
    alternates: {
        canonical: '/de/products/e-notarization',
        languages: {
            'en': 'https://space-sign.ai/products/e-notarization',
            'de': 'https://space-sign.ai/de/products/e-notarization',
            'ja': 'https://space-sign.ai/ja-jp/products/e-notarization',
            'zh': 'https://space-sign.ai/chinese/products/e-notarization',
            'x-default': 'https://space-sign.ai/products/e-notarization',
        },
    },
    title: 'E-Notarisierung | Space Sign',
    description: 'Digitale Notarisierungsdienste mit Space Sign. Dokumente bequem und sicher online notariell beglaubigen lassen.',
};

export default function GermanENotarizationPage() {
    return <ENotarization />;
}
