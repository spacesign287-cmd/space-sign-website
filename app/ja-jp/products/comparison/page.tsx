import type { Metadata } from 'next';
import Comparison from '@/components/chinese/comparison';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/products/comparison',
        languages: {
            'en': 'https://space-sign.ai/products/comparison',
            'de': 'https://space-sign.ai/de/products/comparison',
            'ja': 'https://space-sign.ai/ja-jp/products/comparison',
            'zh': 'https://space-sign.ai/chinese/products/comparison',
            'x-default': 'https://space-sign.ai/products/comparison',
        },
    },
    title: '電子署名プラットフォーム比較 | SpaceSign',
    description: '主要な電子署名ソリューションを比較。SpaceSign vs DocuSign vs Adobe Sign。機能、価格、セキュリティの詳細な比較。',
    };

export default function JapaneseComparisonPage() {
    // Using Chinese comparison component temporarily - would need full Japanese translation
    return <Comparison />;
}
