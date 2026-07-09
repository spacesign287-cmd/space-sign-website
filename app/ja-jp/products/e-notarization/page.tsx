import type { Metadata } from 'next';
import Link from 'next/link';
import { FileCheck, Shield, Video, Clock, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/products/e-notarization',
        languages: {
            'en': 'https://space-sign.ai/online-notary-services',
            'de': 'https://space-sign.ai/de/online-notar-dienste',
            'ja': 'https://space-sign.ai/ja-jp/products/e-notarization',
            'zh': 'https://space-sign.ai/chinese/products/e-notarization',
            'x-default': 'https://space-sign.ai/online-notary-services',
        },
    },
    title: '電子公証 | Space Sign',
    description: 'Space Signの電子公証サービスをご覧ください。重要な文書に安全で法的拘束力のあるリモート公証を提供します。',
    };

export default function JapaneseENotarizationPage() {
    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* Hero */}
            <section className="pt-28 pb-12 md:pt-32 md:pb-16">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                            <FileCheck className="h-4 w-4 text-purple-700" />
                            <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                                電子公証
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                            リモート電子公証サービス
                        </h1>

                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                            どこからでも安全で法的拘束力のある公証を取得。ビデオ通話を通じて認定公証人と接続し、数分で文書を公証します。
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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Video className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">ビデオ公証</h3>
                            <p className="text-gray-600">認定公証人とのライブビデオセッションで、リアルタイムの身元確認と文書検証。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Shield className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">法的コンプライアンス</h3>
                            <p className="text-gray-600">すべての主要な法域でのリモート公証規制に完全準拠。</p>
                        </div>
                        <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg">
                            <Clock className="h-12 w-12 text-purple-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">24時間365日利用可能</h3>
                            <p className="text-gray-600">いつでもどこでも公証。オフィスへの移動は不要です。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        今すぐ電子公証を始めましょう
                    </h2>
                    <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                        オフィスに行く手間なく、数分で文書を公証できます。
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
