import type { Metadata } from 'next';
import Comparison from '@/components/chinese/comparison';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/vs',
        languages: {
            'en': 'https://space-sign.ai/compare',
            'de': 'https://space-sign.ai/de/vs',
            'ja': 'https://space-sign.ai/ja-jp/vs',
            'zh': 'https://space-sign.ai/chinese/vs',
            'x-default': 'https://space-sign.ai/compare',
        },
    },
  title: 'Space Sign vs 其他平台 | 功能对比',
  description: '比较Space Sign与DocuSign、Adobe Sign和HelloSign。查看详细的功能、定价和AI功能对比。了解为什么Space Sign是现代企业的最佳电子签名解决方案。',
  keywords: 'Space Sign vs DocuSign, Space Sign vs Adobe Sign, 电子签名对比, 文档签署平台对比, 最佳电子签名解决方案, AI电子签名对比',
  };

export default function ChineseComparisonPage() {
  return <Comparison />;
}
