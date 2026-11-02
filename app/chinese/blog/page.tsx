import type { Metadata } from 'next';
import Link from 'next/link';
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
      <section className="container mx-auto max-w-4xl px-6 pb-16">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">More guides</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link href="/chinese/blog/self-hosting-guide-docker" className="rounded-xl border border-gray-200 bg-white p-5 font-semibold text-purple-700 hover:border-purple-300 hover:bg-purple-50">
            Self-hosting guide with Docker
          </Link>
          <Link href="/chinese/blog/why-open-source-e-signatures-matter" className="rounded-xl border border-gray-200 bg-white p-5 font-semibold text-purple-700 hover:border-purple-300 hover:bg-purple-50">
            Why open-source e-signatures matter
          </Link>
        </div>
      </section>
    </main>
  );
}

