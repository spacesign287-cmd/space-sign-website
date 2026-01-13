'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Signature,
    CheckCircle,
    Lock,
    Zap,
    FileText,
    Users,
    Sparkles,
    Clock,
    Shield,
} from 'lucide-react';

export default function JapaneseESignature() {
    const features = [
        {
            icon: Signature,
            title: '手書き署名ジェネレーターとPDF署名',
            description:
                '高度な手書き署名ジェネレーターでデジタル署名をオンラインで作成。すべてのデバイスで法的拘束力と監査対応を備え、即座に署名を描いてPDFに署名できます。',
            color: 'from-purple-600 to-indigo-600',
        },
        {
            icon: Lock,
            title: 'エンタープライズグレードのセキュリティ',
            description:
                '暗号化、改ざん防止監査証跡、高度な署名者認証ですべての契約を保護します。',
            color: 'from-sky-600 to-blue-700',
        },
        {
            icon: Zap,
            title: '自動化された承認ワークフロー',
            description:
                '条件付きルーティング、リマインダー、自動化されたステップを作成し、手動作業を減らして契約をより速く処理します。',
            color: 'from-emerald-500 to-teal-500',
        },
        {
            icon: FileText,
            title: 'テンプレートと一括送信',
            description:
                '繰り返し使用する契約のテンプレートを保存し、1回の操作で複数の受信者に送信できます。',
            color: 'from-pink-500 to-rose-500',
        },
    ];

    const steps = [
        {
            title: '準備',
            desc: '契約をアップロードまたは作成し、数秒でフィールドと受信者を追加します。',
            icon: FileText,
        },
        {
            title: '送信',
            desc: 'メール、SMS、または直接リンクで送信—受信者はどのデバイスでも署名できます。',
            icon: Sparkles,
        },
        {
            title: '完了',
            desc: '署名済み、タイムスタンプ付き、監査可能な文書を受け取り、保管または処理の準備完了。',
            icon: CheckCircle,
        },
    ];

    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* ヒーローセクション */}
            <section className="pt-28 pb-12 md:pt-32 md:pb-16">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-10 items-center lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                        >
                            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                                <Signature className="h-4 w-4 text-purple-700" />
                                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                                    SpaceSign 電子署名
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                                電子署名・PDF署名ソフトウェア | SpaceSign
                            </h1>

                            <p className="text-lg text-gray-600 max-w-2xl mb-6">
                                高度な手書き署名ジェネレーターでデジタル署名を作成。即座に署名を描いてPDFにオンラインで署名。現代のビジネスのための法的な電子署名—高速、安全、完全に監査可能。
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noreferrer"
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

                            {/* 利点カード */}
                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Zap className="h-6 w-6 text-emerald-500" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">自動化承認</div>
                                            <div className="text-xs text-gray-500">スマートルーティングとリマインダーで手動ステップを削減。</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">テンプレートを試して、2分で最初の契約を送信。</div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.05 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Lock className="h-6 w-6 text-sky-600" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">エンタープライズセキュリティ</div>
                                            <div className="text-xs text-gray-500">暗号化、監査証跡、署名者認証。</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">ビジネスと法的ニーズに準拠—設定可能な認証オプション。</div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.55, delay: 0.1 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Users className="h-6 w-6 text-violet-600" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">技術スタックに統合</div>
                                            <div className="text-xs text-gray-500">CRM、ストレージ、ワークフローツールと統合。</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">事前構築コネクタと強力なAPIでデータを流動させます。</div>
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/esign1.png"
                                    alt="モバイルとデスクトップでドキュメントに署名する人"
                                    width={900}
                                    height={600}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                            </div>

                            <motion.div
                                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.55, duration: 0.45 }}
                            >
                                <div className="flex items-start gap-4">
                                    <Shield className="h-6 w-6 text-purple-600 mt-1" />
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">署名インサイトと監査</div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            改ざん防止監査証跡、署名者IP、デバイスメタデータ、ダウンロード可能な証明書を受け取り—すべての契約を検証可能に保ちます。
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Link
                                        href="/ja-jp/pricing"
                                        className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50 transition shadow-sm"
                                    >
                                        プランを見る
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 仕組み */}
            <section className="py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                            3ステップで署名
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            準備から完了まで、プロセス全体がシンプルで高速です。
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative rounded-2xl p-6 bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                                >
                                    <div className="absolute -top-4 left-6">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            {index + 1}
                                        </div>
                                    </div>

                                    <Icon className="h-12 w-12 text-purple-600 mb-4 mt-2" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-600">{step.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 機能詳細 */}
            <section className="py-16 bg-white">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                            パワフルな機能、シンプルな体験
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            契約を高速かつ安全に処理するために必要なすべてが揃っています。
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="rounded-2xl p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                                >
                                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        契約プロセスを加速する準備はできましたか？
                    </h2>
                    <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                        今すぐ始めて、数分で最初の契約を送信しましょう。クレジットカードは不要です。
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            href="https://sign.spaceaiapp.com/signin"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            無料で始める
                            <Sparkles className="h-4 w-4" />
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
