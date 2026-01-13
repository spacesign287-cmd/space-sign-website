'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
    Building2,
    Users,
    Shield,
    Server,
    DollarSign,
    Headphones,
    CheckCircle,
    ArrowRight,
    Sparkles,
    Globe,
    Lock,
    Zap,
    TrendingUp,
} from 'lucide-react';

export default function JapaneseEnterprisePage() {
    const features = [
        {
            icon: Users,
            title: '専任アカウントマネージャー',
            description: 'ビジネスを理解し、スムーズな導入と継続的なサポートを保証する専任のエンタープライズサクセスマネージャーを配置。',
            color: 'from-blue-500 to-cyan-500',
        },
        {
            icon: TrendingUp,
            title: '高度なIAM統合',
            description: '既存のアイデンティティおよびアクセス管理システムとシームレスに統合し、エンタープライズグレードのセキュリティとコンプライアンスを実現。',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: Server,
            title: 'オンプレミス展開オプション',
            description: '最大限の制御、セキュリティ、データレジデンシー要件への準拠のために、自社インフラストラクチャにSpace Signをデプロイ。',
            color: 'from-green-500 to-teal-500',
        },
        {
            icon: DollarSign,
            title: '従量制課金',
            description: '使用量に基づく柔軟な料金モデルで、大量処理企業には大幅な割引を提供。',
            color: 'from-orange-500 to-red-500',
        },
        {
            icon: Headphones,
            title: '24時間365日プレミアムサポート',
            description: '専用エンタープライズサポートチャネルと保証された応答時間による24時間体制の技術サポート。',
            color: 'from-indigo-500 to-purple-500',
        },
    ];

    const benefits = [
        {
            icon: Shield,
            title: 'エンタープライズグレードセキュリティ',
            description: '銀行レベルの暗号化、SOC 2準拠、高度なセキュリティ機能で機密文書を保護。',
        },
        {
            icon: Globe,
            title: 'グローバルコンプライアンス',
            description: 'GDPR、HIPAA、グローバルな業界固有規制を含む国際基準に準拠。',
        },
        {
            icon: Zap,
            title: 'スケーラブルなパフォーマンス',
            description: '数百万のドキュメントを処理し、高可用性とビジネス成長に合わせたパフォーマンスを実現。',
        },
        {
            icon: Lock,
            title: '高度なガバナンス',
            description: '完全な監査証跡、保持ポリシー、ワークフロー制御で規制コンプライアンスを実現。',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-28 pb-20">
                <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
                <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-6"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-4 py-2">
                                <Building2 className="h-5 w-5 text-purple-400" />
                                <span className="text-sm font-semibold text-purple-300">エンタープライズソリューション</span>
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="mb-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
                        >
                            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                大規模組織
                            </span>
                            向けの<br />完全カスタムソリューション
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mb-8 text-xl text-gray-300 max-w-3xl mx-auto"
                        >
                            エンタープライズグレードの電子署名と契約管理ソリューションでドキュメントワークフローを変革。複雑なコンプライアンス要件、大量処理、ミッションクリティカルな運用を持つ組織向けに設計。
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link
                                href="/ja-jp/request-a-demo"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:scale-105 transition-transform"
                            >
                                エンタープライズデモを予約
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link
                                href="tel:+6586111900"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
                            >
                                <Headphones className="h-5 w-5" />
                                エンタープライズチームに連絡
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* WHY ENTERPRISE */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            なぜSpace Signエンタープライズなのか？
                        </h2>
                        <p className="text-lg text-gray-600">
                            大規模組織は独自の課題に直面しています。私たちのエンタープライズソリューションは、これらの課題に直接対応するために構築されており、ビジネスに必要なセキュリティ、スケーラビリティ、サポートを提供します。
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                                >
                                    <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-3">
                                        <Icon className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SHOWCASE IMAGES */}
            <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            エンタープライズ機能の実際をご覧ください
                        </h2>
                        <p className="text-lg text-gray-600">
                            最先端のインターフェースが複雑なドキュメントワークフローをシームレスで直感的な体験に変えます。
                        </p>
                    </div>

                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* First Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="group"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                                <Image
                                    src="/images/enterprise.png"
                                    alt="署名フィールドが表示されたSpace Signエンタープライズインターフェース"
                                    width={600}
                                    height={400}
                                    className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="mt-6 text-center">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    ドラッグ＆ドロップ署名マジック
                                </h3>
                                <p className="text-gray-600">
                                    ドキュメント署名の未来を体験：革新的なドラッグ＆ドロップインターフェースで署名フィールド、テキストボックス、インタラクティブ要素を簡単に配置。数千の文書を瞬時の精度で処理。
                                </p>
                            </div>
                        </motion.div>

                        {/* Second Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="group"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                                <Image
                                    src="/images/enterprise2.png"
                                    alt="利用可能なフォームフィールドが表示されたSpace Signエンタープライズインターフェース"
                                    width={600}
                                    height={400}
                                    className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="mt-6 text-center">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    究極のフォームフィールドライブラリ
                                </h3>
                                <p className="text-gray-600">
                                    包括的なフィールドライブラリで無限の可能性を解放：スマートテキスト入力、動的ドロップダウン、インテリジェントチェックボックス、カスタム検証ルール。企業の独自ニーズに適応するフォームを構築。
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            エンタープライズ専用機能
                        </h2>
                        <p className="text-lg text-gray-600">
                            エンタープライズプランには、ミッションクリティカルなドキュメント管理に必要なすべてと、大規模運用向けに設計された独自の機能が含まれています。
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-2">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-purple-500 to-pink-500"></div>
                                    <div className="relative z-10">
                                        <div className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} p-4 mb-6`}>
                                            <Icon className="h-8 w-8 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                        <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">
                            エンタープライズドキュメントワークフローを変革する準備はできましたか？
                        </h2>
                        <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                            ミッションクリティカルなドキュメント管理ニーズのためにSpace Signを信頼する世界のリーディング組織に加わりましょう。
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/ja-jp/request-a-demo"
                                className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-purple-600 shadow-lg hover:scale-105 transition-transform"
                            >
                                <Sparkles className="h-5 w-5" />
                                エンタープライズデモを取得
                            </Link>
                            <Link
                                href="tel:+6586111900"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
                            >
                                <Headphones className="h-5 w-5" />
                                +65 8611 1900 に電話
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
