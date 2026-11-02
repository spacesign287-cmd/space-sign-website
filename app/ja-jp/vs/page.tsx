import type { Metadata } from 'next';
import Comparison from '@/components/chinese/comparison';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/vs',
        languages: {
            'en': 'https://space-sign.ai/compare',
            'de': 'https://space-sign.ai/de/vs',
            'ja': 'https://space-sign.ai/ja-jp/vs',
            'zh': 'https://space-sign.ai/chinese/vs',
            'x-default': 'https://space-sign.ai/compare',
        },
    },
    title: 'Space Sign vs 他のプラットフォーム | 機能比較',
    description: 'Space SignとDocuSign、Adobe Sign、HelloSignを比較。詳細な機能、価格、AI機能の比較をご覧ください。Space Signが現代のビジネスに最適な電子署名ソリューションである理由をご確認ください。',
    keywords: 'Space Sign vs DocuSign, Space Sign vs Adobe Sign, 電子署名比較, ドキュメント署名プラットフォーム比較, 最高の電子署名ソリューション, AI電子署名比較',
    };

export default function JapaneseComparisonPage() {
    return <Comparison />;
}
