import JapaneseESignature from '@/components/japanese/eSignature';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/products/e-signature',
        languages: {
            'en': 'https://space-sign.ai/electronic-signature-software',
            'de': 'https://space-sign.ai/de/elektronische-signatur-software',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/electronic-signature-software',
        },
    },
    title: '電子署名・PDF署名ツール | SpaceSign',
    description: '手書き署名ジェネレーターでデジタル署名をオンラインで作成。署名を描いて、PDFに安全にオンラインで署名。企業向けの法的な電子署名ソリューション。',
    keywords: '手書き署名ジェネレーター, 署名を描く, オンラインでPDFに署名, 電子署名, デジタル署名メーカー',
    };

export default function JapaneseESignaturePage() {
    return <JapaneseESignature />;
}
