import type { Metadata } from 'next';
import JapaneseEnterprisePage from '@/components/japanese/EnterprisePage';

export const metadata: Metadata = {
    title: 'エンタープライズソリューション | Space Sign',
    description: '複雑なコンプライアンス要件を持つ大規模組織向けの完全カスタマイズ電子署名とドキュメント管理ソリューション。専任サポート、高度な統合、エンタープライズグレードのセキュリティ。',
    alternates: {
        canonical: '/ja-jp/enterprise',
    },
};

export default function JapaneseEnterprisePageRoute() {
    return <JapaneseEnterprisePage />;
}
