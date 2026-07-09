import type { Metadata } from 'next';
import DocuSignComparisonChinese from '@/components/chinese/DocuSignComparison';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/vs/docusign',
        languages: {
            'en': 'https://space-sign.ai/vs/docusign',
            'de': 'https://space-sign.ai/de/vs/docusign',
            'ja': 'https://space-sign.ai/ja-jp/vs/docusign',
            'zh': 'https://space-sign.ai/chinese/vs/docusign',
            'x-default': 'https://space-sign.ai/vs/docusign',
        },
    },
  title: 'Space Sign vs DocuSign | 更好的AI，更低的成本',
  description: 'Space Sign与DocuSign对比：更好的AI功能，更低的价格。了解为什么企业正在从DocuSign切换到Space Sign。',
  keywords: 'space sign vs docusign, docusign替代品, 更便宜的电子签名, docusign比较',
  };

export default function ChineseVsDocuSignPage() {
  return (
    <main className="min-h-screen">
      <DocuSignComparisonChinese />
    </main>
  );
}
