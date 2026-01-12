import type { Metadata } from 'next';
import Comparison from '@/components/chinese/comparison';

export const metadata: Metadata = {
  title: '#1 Space Sign vs Docusign & 替代方案 | 更便宜更好的电子签名解决方案',
  description: '寻找Docusign竞争对手？比较Space Sign与Docusign、Adobe Sign和其他电子签名平台。发现更便宜的替代方案、更好的功能，以及为什么团队选择Space Sign进行安全的文档签署。',
  keywords: 'docusign价格, docusign替代品, docusign竞争对手, 比docusign更好, docusign更便宜的替代品',
  alternates: {
    canonical: '/chinese/products/comparison',
  },
};

export default function ChineseComparisonPage() {
  return <Comparison />;
}
