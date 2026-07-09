import type { Metadata } from 'next';
import Link from 'next/link';
import { Brain, FileSearch, MessageSquare, GitCompare, Shield, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/products/ai-document-intelligence',
        languages: {
            'en': 'https://space-sign.ai/products/ai-document-intelligence',
            'de': 'https://space-sign.ai/de/products/ai-document-intelligence',
            'ja': 'https://space-sign.ai/ja-jp/products/ai-document-intelligence',
            'zh': 'https://space-sign.ai/chinese/products/ai-document-intelligence',
            'x-default': 'https://space-sign.ai/products/ai-document-intelligence',
        },
    },
    title: 'AIドキュメントインテリジェンス | SpaceSign - PACE AI搭載',
    description: 'どんなドキュメントでもアップロードすると、PACE AIがメタデータを抽出、条項を分析、契約と対話、95%以上の精度でバージョンを比較します。ドキュメントの差分、義務、リスクを即座に確認。',
    keywords: 'aiドキュメント分析, ドキュメントとチャット, メタデータ抽出, aiドキュメント比較, 契約インテリジェンス, ドキュメントai, pace ai, 条項抽出, ドキュメントインサイト',
    };

export default function JapaneseAIDocumentIntelligencePage() {
    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* Hero */}
            <section className="pt-28 pb-12 md:pt-32 md:pb-16">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                            <Brain className="h-4 w-4 text-purple-700" />
                            <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                                PACE AI搭載
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                            AIドキュメントインテリジェンス
                        </h1>

                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                            どんなドキュメントでもアップロードすると、PACE AIがメタデータを抽出、条項を分析、契約と対話、バージョンを比較します。95%以上の精度で即座にインサイトを取得。
                        </p>

                        <div className="flex flex-wrap gap-3 justify-center">
                            <Link
                                href="https://sign.spaceaiapp.com/signin"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                            >
                                無料で始める
                                <Sparkles className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/ja-jp/pricing"
                                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                            >
                                プランと料金を見る
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <FileSearch className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">スマート抽出</h3>
                            <p className="text-gray-600">キー条項、日付、当事者、義務を自動抽出。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <MessageSquare className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">ドキュメントと対話</h3>
                            <p className="text-gray-600">自然言語で質問し、契約内容について即座に回答を取得。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <GitCompare className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">バージョン比較</h3>
                            <p className="text-gray-600">ドキュメントバージョン間の変更を視覚的に比較・追跡。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Shield className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">リスク分析</h3>
                            <p className="text-gray-600">潜在的なリスクや問題のある条項を自動識別。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        AIでドキュメント分析を加速
                    </h2>
                    <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                        数時間かかっていた契約レビューを数分に短縮。PACE AIの力を体験してください。
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            href="https://sign.spaceaiapp.com/signin"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            無料で始める
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/ja-jp/request-a-demo"
                            className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                        >
                            デモを予約
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
