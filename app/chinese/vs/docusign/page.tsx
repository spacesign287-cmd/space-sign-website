import type { Metadata } from 'next';
import DocuSignComparisonChinese from '@/components/chinese/DocuSignComparison';

export const metadata: Metadata = {
  title: 'Space Sign vs DocuSign | 更好的AI，更低的成本',
  description: 'Space Sign与DocuSign对比：更好的AI功能，更低的价格。了解为什么企业正在从DocuSign切换到Space Sign。',
  keywords: 'space sign vs docusign, docusign替代品, 更便宜的电子签名, docusign比较',
  alternates: {
    canonical: '/chinese/vs/docusign',
  },
};

export default function ChineseVsDocuSignPage() {
  return (
    <main className="min-h-screen">
      <DocuSignComparisonChinese />
    </main>
  );
}
