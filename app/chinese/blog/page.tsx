import type { Metadata } from 'next';
import BlogListing from '@/components/chinese/BlogListing';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/blog',
        languages: {
            'en': 'https://space-sign.ai/blog',
            'de': 'https://space-sign.ai/de/blog',
            'ja': 'https://space-sign.ai/ja-jp/blog',
            'zh': 'https://space-sign.ai/chinese/blog',
            'x-default': 'https://space-sign.ai/blog',
        },
    },
  title: '博客 | Space Sign - 电子签名见解和最佳实践',
  description: '探索有关数字签名、文档自动化、合规性以及AI如何改变协议工作流程的最新见解。提示、指南和行业新闻。',
  keywords: '电子签名博客, 数字签名技巧, 文档自动化, 电子签名指南, 合同管理, 合规最佳实践, AI文档签署',
  };

export default function ChineseBlogPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <BlogListing />
    </main>
  );
}

