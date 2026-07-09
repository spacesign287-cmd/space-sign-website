import type { Metadata } from 'next';
import JapaneseEnterprisePage from '@/components/japanese/EnterprisePage';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/enterprise',
        languages: {
            'en': 'https://space-sign.ai/enterprise',
            'de': 'https://space-sign.ai/de/enterprise',
            'ja': 'https://space-sign.ai/ja-jp/enterprise',
            'zh': 'https://space-sign.ai/chinese/enterprise',
            'x-default': 'https://space-sign.ai/enterprise',
        },
    },
    title: 'エンタープライズソリューション | Space Sign',
    description: '複雑なコンプライアンス要件を持つ大規模組織向けの完全カスタマイズ電子署名とドキュメント管理ソリューション。専任サポート、高度な統合、エンタープライズグレードのセキュリティ。',
    };

export default function JapaneseEnterprisePageRoute() {
    return <JapaneseEnterprisePage />;
}
