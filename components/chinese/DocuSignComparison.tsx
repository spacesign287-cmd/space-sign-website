'use client';
import React, { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Check,
    X,
    Star,
    Shield,
    Zap,
    DollarSign,
    Users,
    Clock,
    Sparkles,
    TrendingDown,
    Award,
    ArrowRight,
    MessageSquare,
    FileSearch,
    Workflow,
    Lock,
} from 'lucide-react';

interface FeatureComparison {
    feature: string;
    spacesign: boolean | string;
    docusign: boolean | string;
    highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
    { feature: 'AI文档对话', spacesign: true, docusign: false, highlight: true },
    { feature: 'AI风险检测', spacesign: true, docusign: '仅限高级版', highlight: true },
    { feature: 'AI合同分析', spacesign: true, docusign: '有限', highlight: true },
    { feature: '对话式AI助手', spacesign: true, docusign: false, highlight: true },
    { feature: '高级文档搜索', spacesign: true, docusign: true },
    { feature: '电子签名', spacesign: true, docusign: true },
    { feature: '电子公证', spacesign: true, docusign: '有限' },
    { feature: '移动应用', spacesign: true, docusign: true },
    { feature: 'API和集成', spacesign: true, docusign: true },
    { feature: '审计跟踪', spacesign: true, docusign: true },
    { feature: '模板', spacesign: '无限', docusign: '层级限制' },
    { feature: '批量发送', spacesign: true, docusign: '仅限高级版' },
    { feature: '自定义品牌', spacesign: true, docusign: '仅限商业版+' },
    { feature: 'HIPAA合规', spacesign: true, docusign: true },
    { feature: 'SOC 2 Type II', spacesign: true, docusign: true },
    { feature: 'eIDAS合规', spacesign: true, docusign: true },
    { feature: '免费计划', spacesign: '是 - 慷慨', docusign: false },
    { feature: '透明定价', spacesign: true, docusign: false },
    { feature: '无隐藏费用', spacesign: true, docusign: false },
    { feature: '设置时间', spacesign: '< 5分钟', docusign: '数天到数周' },
];

const pricingComparison = [
    {
        tier: '免费计划',
        spacesign: '$0/月 - 5份文档',
        docusign: '不可用',
        savings: '免费开始',
    },
    {
        tier: '专业版',
        spacesign: '$15/用户/月',
        docusign: '$25-$40/用户/月',
        savings: '节省40-60%',
    },
    {
        tier: '商业版',
        spacesign: '$30/用户/月',
        docusign: '$65+/用户/月',
        savings: '节省54%+',
    },
    {
        tier: '企业版',
        spacesign: '定制（有竞争力）',
        docusign: '定制（高价）',
        savings: '更好谈判',
    },
];

const whySwitchReasons = [
    {
        icon: DollarSign,
        title: '节省40-60%成本',
        description: '以DocuSign价格的一小部分获得更多功能。无隐藏费用，透明定价，慷慨的免费层级。',
        color: 'emerald',
    },
    {
        icon: Sparkles,
        title: '内置高级AI',
        description: '文档对话、风险检测和AI分析包含在每个计划中——不锁定在高级层级。',
        color: 'indigo',
    },
    {
        icon: Clock,
        title: '几分钟部署，而非数周',
        description: '无需复杂的IT设置。注册，邀请团队，开始签名。入职是即时的，不是一个项目。',
        color: 'blue',
    },
    {
        icon: Users,
        title: '为现代团队设计',
        description: '您的团队会真正使用的直观界面。无需大量培训。移动优先体验。',
        color: 'purple',
    },
    {
        icon: Shield,
        title: '企业级安全',
        description: '相同的合规标准（HIPAA、SOC 2、eIDAS），没有企业复杂性或价格标签。',
        color: 'red',
    },
    {
        icon: TrendingDown,
        title: '无供应商锁定',
        description: '轻松迁移，随时导出数据，如有需要可以切换回来。我们每天都在赢得您的业务。',
        color: 'orange',
    },
];

export default function DocuSignComparisonChinese(): JSX.Element {
    return (
        <div className="min-h-screen bg-white">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 pt-24 pb-20">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />

                <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
                            <Award className="h-4 w-4 text-yellow-400" />
                            <span className="text-sm font-semibold text-white">智能的DocuSign替代方案</span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Space Sign vs DocuSign：<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                                更好的AI，更低的成本
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                            获得企业级电子签名和高级AI文档智能，比DocuSign节省40-60%。
                            无隐藏费用。无复杂设置。只有强大、实惠的签名。
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <Link
                                href="https://sign.spaceaiapp.com/signin"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-105 transition-transform"
                            >
                                开始免费试用
                                <ArrowRight className="h-5 w-5" />
                            </Link>

                            <Link
                                href="/chinese/request-a-demo"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                            >
                                预约演示
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>无需信用卡</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>每月5份免费文档，永久有效</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="h-5 w-5 text-green-400" />
                                <span>5分钟内完成设置</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* PRICING COMPARISON */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">价格对比：节省40-60%</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            以更少的钱获得更多功能。无隐藏费用，无意外。
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-slate-800 to-indigo-900 text-white">
                                    <th className="px-6 py-4 text-left font-semibold">计划</th>
                                    <th className="px-6 py-4 text-left font-semibold">
                                        <div className="flex items-center gap-2">
                                            <Star className="h-5 w-5 text-yellow-400" />
                                            Space Sign
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left font-semibold">DocuSign</th>
                                    <th className="px-6 py-4 text-left font-semibold">您的节省</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {pricingComparison.map((row, idx) => (
                                    <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-6 py-5 font-semibold text-gray-900">{row.tier}</td>
                                        <td className="px-6 py-5 text-emerald-700 font-semibold bg-emerald-50">{row.spacesign}</td>
                                        <td className="px-6 py-5 text-gray-600">{row.docusign}</td>
                                        <td className="px-6 py-5">
                                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                                                <TrendingDown className="h-4 w-4" />
                                                {row.savings}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        * DocuSign定价基于2026年1月的公开费率。实际成本可能因附加组件和企业合同而异。
                    </p>
                </div>
            </section>

            {/* FEATURE COMPARISON TABLE */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">逐项功能对比</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            查看每个平台的确切功能。AI功能已突出显示。
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="px-6 py-4 text-left font-semibold">功能</th>
                                    <th className="px-6 py-4 text-center font-semibold">
                                        <div className="flex items-center justify-center gap-2">
                                            <Star className="h-5 w-5 text-yellow-400" />
                                            Space Sign
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {featureComparisonData.map((row, idx) => (
                                    <tr
                                        key={row.feature}
                                        className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${row.highlight ? 'border-l-4 border-l-indigo-500' : ''}`}
                                    >
                                        <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                            <div className="flex items-center gap-2">
                                                {row.highlight && <Sparkles className="h-4 w-4 text-indigo-600" />}
                                                {row.feature}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center bg-emerald-50">
                                            {typeof row.spacesign === 'boolean' ? (
                                                row.spacesign ? (
                                                    <Check className="h-6 w-6 text-emerald-600 mx-auto" />
                                                ) : (
                                                    <X className="h-6 w-6 text-gray-400 mx-auto" />
                                                )
                                            ) : (
                                                <span className="text-sm font-semibold text-emerald-700">{row.spacesign}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {typeof row.docusign === 'boolean' ? (
                                                row.docusign ? (
                                                    <Check className="h-6 w-6 text-gray-600 mx-auto" />
                                                ) : (
                                                    <X className="h-6 w-6 text-red-500 mx-auto" />
                                                )
                                            ) : (
                                                <span className="text-sm font-medium text-gray-600">{row.docusign}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-indigo-500" />
                            <span>AI驱动功能</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY SWITCH */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">为什么团队从DocuSign切换</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            公司迁移到Space Sign的真正原因。
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {whySwitchReasons.map((reason) => {
                            const Icon = reason.icon;
                            return (
                                <motion.div
                                    key={reason.title}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                                >
                                    <div className={`inline-flex p-3 rounded-xl bg-${reason.color}-100 mb-4`}>
                                        <Icon className={`h-7 w-7 text-${reason.color}-600`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* AI ADVANTAGE SECTION */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            AI差异：Space Sign走得更远
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            DocuSign的基本AI功能锁定在高级层级。Space Sign在每个计划中都包含高级AI。
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-8 border border-indigo-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-indigo-600">
                                    <MessageSquare className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">AI文档对话</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                用普通话询问合同问题。"终止条款是什么？"
                                "这什么时候续约？"获得即时、准确的答案。
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign：已包含</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <X className="h-5 w-5 text-red-600" />
                                <span className="font-medium text-gray-600">DocuSign：不可用</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 p-8 border border-cyan-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-cyan-600">
                                    <FileSearch className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">AI风险检测</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                在签署之前自动识别风险条款、不利条件和合规问题。
                                用每份合同保护您的业务。
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign：已包含</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <span className="h-5 w-5 text-orange-600 font-bold text-center">$</span>
                                <span className="font-medium text-gray-600">DocuSign：仅限高级层级</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 border border-purple-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-purple-600">
                                    <Workflow className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">AI合同分析</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                自动提取关键条款、义务、日期和当事方。将合同转化为
                                可搜索和管理的结构化数据。
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign：已包含</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <span className="h-5 w-5 text-yellow-600 font-bold text-center">~</span>
                                <span className="font-medium text-gray-600">DocuSign：有限/仅CLM</span>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 rounded-lg bg-emerald-600">
                                    <Lock className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">智能搜索和检索</h3>
                            </div>
                            <p className="text-gray-700 mb-4">
                                使用自然语言搜索立即找到任何合同或条款。"显示所有
                                Q2到期的NDA"——完成。
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-700">Space Sign：高级AI搜索</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <Check className="h-5 w-5 text-gray-400" />
                                <span className="font-medium text-gray-600">DocuSign：基本关键字搜索</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MIGRATION SECTION */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">从DocuSign轻松迁移</h2>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                        担心切换？我们让它变得轻松。导入您的模板，迁移您的文档，
                        几天而非几个月就能让您的团队上手。
                    </p>

                    <div className="grid gap-6 md:grid-cols-3 text-left mb-12">
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">步骤 1</div>
                            <h3 className="text-lg font-semibold mb-2">从DocuSign导出</h3>
                            <p className="text-gray-300 text-sm">从DocuSign下载您的模板和文档。</p>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">步骤 2</div>
                            <h3 className="text-lg font-semibold mb-2">导入到Space Sign</h3>
                            <p className="text-gray-300 text-sm">使用我们的迁移工具或在几分钟内手动导入。</p>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">步骤 3</div>
                            <h3 className="text-lg font-semibold mb-2">培训您的团队</h3>
                            <p className="text-gray-300 text-sm">直观的UI意味着最少的培训。立即开始签名。</p>
                        </div>
                    </div>

                    <Link
                        href="/chinese/request-a-demo"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-slate-900 hover:scale-105 transition-transform shadow-xl"
                    >
                        获取迁移帮助
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                        准备好在DocuSign上节省40-60%了吗？
                    </h2>
                    <p className="text-xl mb-8 text-white/90">
                        加入数百个切换到Space Sign的团队，获得更好的AI、更低的成本和更满意的用户。
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <Link
                            href="https://sign.spaceaiapp.com/signin"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-600 hover:scale-105 transition-transform shadow-2xl"
                        >
                            开始免费试用
                            <ArrowRight className="h-5 w-5" />
                        </Link>

                        <Link
                            href="/chinese/pricing"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                        >
                            查看定价
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>无需信用卡</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>随时取消</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-5 w-5" />
                            <span>包含迁移支持</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
