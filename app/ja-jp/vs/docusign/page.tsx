import type { Metadata } from 'next';
import DocuSignComparisonChinese from '@/components/chinese/DocuSignComparison';

export const metadata: Metadata = {
    title: 'Space Sign vs DocuSign | 詳細比較',
    description: 'Space SignとDocuSignの包括的な比較。機能、価格、セキュリティ、AI機能を比較し、あなたのビジネスに最適な電子署名ソリューションを見つけてください。',
    keywords: 'Space Sign vs DocuSign, DocuSign代替, 電子署名比較, 電子署名プラットフォーム',
    alternates: {
        canonical: '/ja-jp/vs/docusign',
    },
};

export default function JapaneseDocusignComparisonPage() {
    return <DocuSignComparisonChinese />;
}
