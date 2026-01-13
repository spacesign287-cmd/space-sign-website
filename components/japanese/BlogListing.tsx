'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock, ArrowRight, Tag, TrendingUp, BookOpen, Zap, Shield, Code, Building2, Scale, Users, FileText, Globe, Cpu, Lock, Workflow, Database, Cloud, Smartphone, PenTool } from 'lucide-react';

// ブログ記事データ
const blogPosts = [
    {
        id: 1,
        slug: 'why-open-source-e-signatures-matter',
        title: 'オープンソース電子署名が企業セキュリティに重要な理由',
        excerpt: 'なぜ先進企業がプロプライエタリソリューションではなくオープンソースの電子署名プラットフォームを選ぶのかを解説。透明性、監査可能性、真のデータ主権について学びましょう。',
        category: 'セキュリティ',
        categoryColor: 'bg-red-100 text-red-700',
        author: 'Sarah Chen',
        authorRole: 'セキュリティアーキテクト',
        date: '2026年1月8日',
        readTime: '8分で読める',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
        featured: true,
        tags: ['オープンソース', 'セキュリティ', 'エンタープライズ', 'コンプライアンス'],
        icon: Shield,
    },
    {
        id: 2,
        slug: 'ai-document-analysis-future',
        title: 'AIドキュメント分析が契約レビューを革新する方法',
        excerpt: 'AI駆動のドキュメント分析は、数時間ではなく数秒で契約をレビューできます。Space SignのAIがリスクを自動識別し、重要条項を抽出し、改善を提案する方法をご紹介。',
        category: 'AI・テクノロジー',
        categoryColor: 'bg-purple-100 text-purple-700',
        author: 'Dr. Michael Ross',
        authorRole: 'AI研究責任者',
        date: '2026年1月6日',
        readTime: '12分で読める',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        featured: true,
        tags: ['AI', '機械学習', '契約分析', '自動化'],
        icon: Cpu,
    },
    {
        id: 3,
        slug: 'self-hosting-guide-docker',
        title: '完全ガイド：Dockerで電子署名プラットフォームをセルフホスト',
        excerpt: '10分以内に自社インフラにSpace Signをデプロイするステップバイステップチュートリアル。完全なデータ制御とGDPRコンプライアンスが必要な組織に最適。',
        category: 'チュートリアル',
        categoryColor: 'bg-blue-100 text-blue-700',
        author: 'Alex Kumar',
        authorRole: 'DevOpsエンジニア',
        date: '2026年1月4日',
        readTime: '15分で読める',
        image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
        featured: false,
        tags: ['セルフホスト', 'Docker', 'チュートリアル', 'DevOps'],
        icon: Database,
    },
    {
        id: 4,
        slug: 'eidas-esign-compliance-2026',
        title: '2026年のeIDASとESIGNコンプライアンス：知っておくべきこと',
        excerpt: '電子署名規制の複雑な世界をナビゲート。この包括的なガイドは、eIDAS（EU）、ESIGN法（米国）、UETA、新興のグローバル標準をカバー。',
        category: 'コンプライアンス',
        categoryColor: 'bg-green-100 text-green-700',
        author: 'Jennifer Walsh',
        authorRole: '法務コンプライアンス責任者',
        date: '2026年1月2日',
        readTime: '10分で読める',
        image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
        featured: false,
        tags: ['コンプライアンス', 'eIDAS', 'ESIGN', '法律', '規制'],
        icon: Scale,
    },
    {
        id: 5,
        slug: 'docusign-alternative-comparison',
        title: 'Space Sign vs DocuSign vs Adobe Sign：2026年比較',
        excerpt: 'トップ電子署名プラットフォームの正直で詳細な比較。オープンソースの透明性、AI機能、セルフホスト機能でSpace Signがどう優れているかをご覧ください。',
        category: '比較',
        categoryColor: 'bg-orange-100 text-orange-700',
        author: 'David Park',
        authorRole: 'プロダクトアナリスト',
        date: '2025年12月28日',
        readTime: '14分で読める',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        featured: true,
        tags: ['比較', 'DocuSign', 'Adobe Sign', '機能'],
        icon: TrendingUp,
    },
    {
        id: 6,
        slug: 'legal-validity-esignatures-construction',
        title: '建設業における電子署名の法的有効性：2026年完全ガイド',
        excerpt: '電子署名は建設契約、変更注文、先取特権放棄に法的拘束力があるのか？建設専門家のためのESIGN法、UETA、州固有規制の包括的分析。',
        category: '業界',
        categoryColor: 'bg-amber-100 text-amber-700',
        author: 'Marcus Sullivan',
        authorRole: '建設法務顧問',
        date: '2026年1月10日',
        readTime: '14分で読める',
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
        featured: true,
        tags: ['建設', '法律', 'コンプライアンス', '契約', '変更注文'],
        icon: Building2,
    },
    {
        id: 7,
        slug: 'automating-change-orders-construction',
        title: '建設変更注文の自動化：管理時間を80%削減',
        excerpt: '変更注文の署名を追いかけるのをやめましょう。リーディング請負業者がAI駆動電子署名で変更注文ワークフローを自動化し、承認時間を数日から数時間に短縮する方法をご紹介。',
        category: '業界',
        categoryColor: 'bg-amber-100 text-amber-700',
        author: 'Rachel Martinez',
        authorRole: '建設テクノロジースペシャリスト',
        date: '2026年1月10日',
        readTime: '12分で読める',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
        featured: true,
        tags: ['建設', '自動化', '変更注文', 'ワークフロー', '効率化'],
        icon: Workflow,
    },
    {
        id: 8,
        slug: 'api-integration-best-practices',
        title: '電子署名API統合：開発者ベストプラクティス',
        excerpt: 'Space SignのREST APIをアプリケーションに統合する方法を学びましょう。コード例、webhookハンドリング、エラー管理戦略を含みます。',
        category: '開発者',
        categoryColor: 'bg-indigo-100 text-indigo-700',
        author: 'Emma Rodriguez',
        authorRole: 'シニアデベロッパー',
        date: '2025年12月24日',
        readTime: '18分で読める',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
        featured: false,
        tags: ['API', '開発者', '統合', 'コード', 'REST'],
        icon: Code,
    },
];

const categories = [
    { name: 'すべての記事', icon: BookOpen, count: blogPosts.length },
    { name: 'AI・テクノロジー', icon: Zap, count: blogPosts.filter(p => p.category === 'AI・テクノロジー').length },
    { name: 'セキュリティ', icon: Shield, count: blogPosts.filter(p => p.category === 'セキュリティ').length },
    { name: 'コンプライアンス', icon: Scale, count: blogPosts.filter(p => p.category === 'コンプライアンス').length },
    { name: '開発者', icon: Code, count: blogPosts.filter(p => p.category === '開発者').length },
    { name: '業界', icon: Building2, count: blogPosts.filter(p => p.category === '業界').length },
    { name: 'チュートリアル', icon: BookOpen, count: blogPosts.filter(p => p.category === 'チュートリアル').length },
    { name: '比較', icon: TrendingUp, count: blogPosts.filter(p => p.category === '比較').length },
];

export default function JapaneseBlogListing() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('すべての記事');

    const featuredPosts = blogPosts.filter(post => post.featured);

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = selectedCategory === 'すべての記事' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                {/* Floating Elements */}
                <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

                <div className="container relative z-10 mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
                            <BookOpen className="h-4 w-4" />
                            <span>Space Signブログ</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            モダンな文書ワークフローの
                            <br />
                            <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                                インサイトとベストプラクティス
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
                            電子署名、AIドキュメント分析、コンプライアンス、安全な契約ワークフロー構築に関する専門家ガイド。業界リーダーから学びましょう。
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="記事、トピック、タグを検索..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Pills */}
            <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
                <div className="container mx-auto max-w-7xl px-6 py-4">
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category.name}
                                onClick={() => setSelectedCategory(category.name)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${selectedCategory === category.name
                                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                                        : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700'
                                    }`}
                            >
                                <category.icon className="h-4 w-4" />
                                {category.name}
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCategory === category.name ? 'bg-white/20' : 'bg-gray-200'
                                    }`}>
                                    {category.count}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            {selectedCategory === 'すべての記事' && searchQuery === '' && (
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto max-w-7xl px-6">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium">
                                <TrendingUp className="h-4 w-4" />
                                注目記事
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Main Featured Post */}
                            <div className="lg:col-span-2">
                                <Link href={`/ja-jp/blog/${featuredPosts[0]?.slug}`} className="group block">
                                    <div className="relative overflow-hidden rounded-2xl aspect-[16/9] shadow-xl">
                                        <img
                                            src={featuredPosts[0]?.image}
                                            alt={featuredPosts[0]?.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10"></div>

                                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${featuredPosts[0]?.categoryColor} mb-4`}>
                                                {featuredPosts[0]?.category}
                                            </span>
                                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors">
                                                {featuredPosts[0]?.title}
                                            </h2>
                                            <p className="text-gray-300 mb-4 line-clamp-2">
                                                {featuredPosts[0]?.excerpt}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {featuredPosts[0]?.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {featuredPosts[0]?.readTime}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>

                            {/* Side Featured Posts */}
                            <div className="space-y-6">
                                {featuredPosts.slice(1, 3).map((post) => (
                                    <Link key={post.id} href={`/ja-jp/blog/${post.slug}`} className="group block">
                                        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                                            <div className="relative h-32 overflow-hidden">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                                            </div>
                                            <div className="p-5">
                                                <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${post.categoryColor} mb-3`}>
                                                    {post.category}
                                                </span>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                                                    {post.title}
                                                </h3>
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {post.date}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {post.readTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* All Posts Grid */}
            <section className="py-16">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {selectedCategory === 'すべての記事' ? '最新記事' : selectedCategory}
                            <span className="text-gray-500 font-normal text-lg ml-2">({filteredPosts.length})</span>
                        </h2>
                    </div>

                    {filteredPosts.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredPosts.map((post) => (
                                <Link key={post.id} href={`/ja-jp/blog/${post.slug}`} className="group">
                                    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                                        <div className="relative aspect-[16/10] overflow-hidden">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor} backdrop-blur-sm`}>
                                                {post.category}
                                            </span>
                                            <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                {post.icon && <post.icon className="h-5 w-5 text-purple-600" />}
                                            </div>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                                                {post.excerpt}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {post.tags.slice(0, 3).map((tag) => (
                                                    <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs">
                                                        <Tag className="h-3 w-3" />
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                                                        <Users className="h-4 w-4 text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{post.author}</p>
                                                        <p className="text-xs text-gray-500">{post.authorRole}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right text-xs text-gray-500">
                                                    <p>{post.date}</p>
                                                    <p>{post.readTime}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                                <Search className="h-10 w-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">記事が見つかりません</h3>
                            <p className="text-gray-600 mb-6">検索またはフィルターを調整してお探しのコンテンツを見つけてください。</p>
                            <button
                                onClick={() => { setSearchQuery(''); setSelectedCategory('すべての記事'); }}
                                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
                            >
                                フィルターをクリア
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
                <div className="container mx-auto max-w-4xl px-6 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
                        <Zap className="h-4 w-4" />
                        <span>最新情報を入手</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        最新の電子署名インサイトを取得
                    </h2>
                    <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
                        10,000人以上のプロフェッショナルと一緒に、ドキュメント自動化、コンプライアンス更新、AI駆動ワークフロー戦略のヒントを毎週受け取りましょう。
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                        <input
                            type="email"
                            placeholder="メールアドレスを入力"
                            className="flex-1 px-6 py-4 rounded-full bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
                        />
                        <button
                            type="submit"
                            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                        >
                            購読する
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </form>

                    <p className="text-sm text-purple-300 mt-4">
                        スパムなし、いつでも配信停止可能。<Link href="/ja-jp/termspolicy/privacypolicy" className="underline hover:text-white">プライバシーポリシー</Link>をお読みください
                    </p>
                </div>
            </section>

            {/* Popular Topics */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">人気のトピック</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['電子署名', 'AIドキュメント分析', 'セルフホスト', 'コンプライアンス', 'API統合', 'HIPAA', 'eIDAS', 'DocuSign代替', 'オープンソース', 'セキュリティ', 'テンプレート', '自動化', '建設', '不動産', 'ヘルスケア', 'リーガルテック', '変更注文'].map((topic) => (
                            <button
                                key={topic}
                                onClick={() => setSearchQuery(topic)}
                                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-all duration-300 shadow-sm"
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
