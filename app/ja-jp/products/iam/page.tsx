import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Workflow, Clock, BarChart3, Shield, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/products/iam',
        languages: {
            'en': 'https://space-sign.ai/products/iam',
            'de': 'https://space-sign.ai/de/products/iam',
            'ja': 'https://space-sign.ai/ja-jp/products/iam',
            'zh': 'https://space-sign.ai/chinese/products/iam',
            'x-default': 'https://space-sign.ai/products/iam',
        },
    },
    title: 'インテリジェント契約管理 | Space Sign',
    description: 'Space Signのインテリジェント契約管理ソリューションをご覧ください。合理化された契約ライフサイクル管理と強化されたドキュメントワークフローを実現します。',
    };

export default function JapaneseIamPage() {
    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* Hero */}
            <section className="pt-28 pb-12 md:pt-32 md:pb-16">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                            <Workflow className="h-4 w-4 text-purple-700" />
                            <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                                契約管理
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                            インテリジェント契約管理
                        </h1>

                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                            契約のライフサイクル全体を一元管理。作成から署名、更新、アーカイブまで、すべてを効率化します。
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
                            <FileText className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">一元化リポジトリ</h3>
                            <p className="text-gray-600">すべての契約を一箇所で安全に保管・検索。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Workflow className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">自動化ワークフロー</h3>
                            <p className="text-gray-600">承認フローを自動化し、手動作業を削減。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Clock className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">更新アラート</h3>
                            <p className="text-gray-600">契約の期限切れや更新を自動通知。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <BarChart3 className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">分析とレポート</h3>
                            <p className="text-gray-600">契約ステータスと傾向を可視化。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        契約管理を効率化しましょう
                    </h2>
                    <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                        インテリジェントな契約管理で、時間を節約し、リスクを低減します。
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
