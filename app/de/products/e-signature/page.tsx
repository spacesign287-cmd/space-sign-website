import ESignature from '@/components/german/eSignature';

export const metadata = {
    alternates: {
        canonical: '/de/products/e-signature',
        languages: {
            'en': 'https://space-sign.ai/products/e-signature',
            'de': 'https://space-sign.ai/de/products/e-signature',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/products/e-signature',
        },
    },
    title: 'E-Signatur | Space Sign',
    description: 'Sichere, rechtsgültige elektronische Signaturen mit Space Sign. Dokumente von überall senden, signieren und verwalten mit KI-gestützter Automatisierung.',
};

export default function GermanESignaturePage() {
    return <ESignature />;
}
