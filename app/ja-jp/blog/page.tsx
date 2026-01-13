import type { Metadata } from 'next';
import JapaneseBlogListing from '@/components/japanese/BlogListing';

export const metadata: Metadata = {
    title: 'ブログ | Space Sign - 電子署名のインサイトとベストプラクティス',
    description: 'デジタル署名、ドキュメント自動化、コンプライアンス、AIが契約ワークフローをどう変革するかについての最新インサイトを探索。ヒント、ガイド、業界ニュース。',
    keywords: '電子署名ブログ, デジタル署名のコツ, ドキュメント自動化, 電子署名ガイド, 契約管理, コンプライアンスベストプラクティス, AI文書署名',
    alternates: {
        canonical: '/ja-jp/blog',
    },
};

export default function JapaneseBlogPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <JapaneseBlogListing />
        </main>
    );
}
