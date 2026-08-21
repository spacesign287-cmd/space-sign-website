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
  Cloud,
  Users,
  Clock,
  Sparkles,
  Database,
} from 'lucide-react';

const featuresList: { id: string; title: string; blurb: string; icon: any }[] = [
  {
    id: 'ai-insights',
    title: 'AI驱动的自动化',
    blurb: '自动提取条款、检测风险并支持工作流，使团队行动更快。',
    icon: Zap,
  },
  {
    id: 'enterprise-security',
    title: '企业安全和合规',
    blurb: '加密、基于角色的访问、保留策略和防篡改日志。',
    icon: Shield,
  },
  {
    id: 'integrations',
    title: '深度集成',
    blurb: 'CRM、存储和工作流平台的原生连接器——即插即用同步。',
    icon: Cloud,
  },
  {
    id: 'scalability',
    title: '扩展和可靠性',
    blurb: '专为团队和高容量工作流设计，具有SLA级别的可靠性。',
    icon: Database,
  },
  {
    id: 'ux',
    title: '现代、快速的用户体验',
    blurb: '直观的撰写、快速的签署流程和移动优先的体验。',
    icon: Sparkles,
  },
  {
    id: 'support',
    title: '专业支持和入职',
    blurb: '客户成功、模板和专业服务以加速部署。',
    icon: Users,
  },
];

type CompetitorKey = 'spacesign' | 'docusign' | 'adobesign' | 'hellosign';
type ComparisonRow = { dimension: string } & Record<CompetitorKey, string>;

const competitorColumns: { key: CompetitorKey; label: string; accent?: string }[] = [
  { key: 'spacesign', label: 'SpaceSign', accent: 'bg-indigo-600' },
  { key: 'docusign', label: 'DocuSign' },
  { key: 'adobesign', label: 'Adobe Sign' },
  { key: 'hellosign', label: 'HelloSign' },
];

const comparisonRows: ComparisonRow[] = [
  {
    dimension: '核心优势',
    spacesign: 'AI驱动的文档智能与无缝电子签名',
    docusign: '具有全面合规功能的行业领导者',
    adobesign: '与Adobe生态系统和PDF工具集成',
    hellosign: '用于快速签名的简单、用户友好的界面',
  },
  {
    dimension: '定价模式',
    spacesign: '免费增值，透明、实惠的层级',
    docusign: '复杂的分层定价，隐藏费用',
    adobesign: '基于订阅，通常与Adobe产品捆绑',
    hellosign: '简单定价，免费层级限制',
  },
  {
    dimension: '目标用户',
    spacesign: '中小企业到需要AI自动化的企业团队',
    docusign: '大型企业和受监管行业',
    adobesign: '创意专业人士和文档密集型工作流',
    hellosign: '小型团队和自由职业者',
  },
  {
    dimension: '设置和入职',
    spacesign: '🚀 即时设置，引导式入职',
    docusign: '复杂设置，需要IT参与',
    adobesign: '如果您有Adobe帐户则容易，否则复杂',
    hellosign: '简单快速上手',
  },
  {
    dimension: 'AI功能',
    spacesign: '高级AI聊天、分析和自动化',
    docusign: '用于表单填写和路由的基本AI',
    adobesign: '用于文档识别和工作流的AI',
    hellosign: '有限的AI，主要是手动流程',
  },
  {
    dimension: '最适合...',
    spacesign: '希望更智能、更快的文档工作流的团队',
    docusign: '需要最大合规性和功能的组织',
    adobesign: '已经在Adobe生态系统中的用户',
    hellosign: '复杂性最小的简单用例',
  },
];

const aiComparisonRows: ComparisonRow[] = [
  {
    dimension: '文档聊天',
    spacesign: '带有引用、工作区上下文和可共享线程的原生副驾驶',
    docusign: '具有有限AI的基本聊天功能',
    adobesign: '与Adobe Sensei AI集成以提供基本协助',
    hellosign: '无AI聊天功能',
  },
  {
    dimension: '文档分析',
    spacesign: '条款提取、风险标记、自动发送给所有者的续订见解',
    docusign: '具有CLM功能的高级分析（高级版）',
    adobesign: 'AI驱动的文档识别和表单填写',
    hellosign: '基本模板分析',
  },
  {
    dimension: '与分析聊天',
    spacesign: '对具有可审计历史记录的AI发现进行后续问题',
    docusign: '高级层级中有限的对话AI',
    adobesign: '基本AI工作流和建议',
    hellosign: '无',
  },
  {
    dimension: '搜索结果突出显示',
    spacesign: '存储库搜索显示即时关键字命中 + AI摘要',
    docusign: '具有过滤器和标记的高级搜索',
    adobesign: 'Adobe集成的跨文档搜索',
    hellosign: '仅基本关键字搜索',
  },
];

export default function Comparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-24 pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-3 rounded-full bg-indigo-50 px-3 py-1.5 mb-4">
                <Star className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700 uppercase">为什么选择SpaceSign</span>
              </div>

              <h1 className="bg-gradient-to-r from-slate-700 to-purple-800 bg-clip-text text-transparent text-4xl sm:text-5xl font-extrabold mb-4">
                更智能的选择——更快、更安全、更简单
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                SpaceSign结合现代用户体验、AI合同智能和企业治理，使您的法律、采购和销售团队完成协议——没有通常的摩擦。
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow hover:scale-[1.01] transition-transform"
                >
                  开始免费试用
                </Link>

                <Link href="/chinese/pricing" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition">
                  查看定价
                </Link>

                <Link href="/chinese/alternatives" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition">
                  查看替代方案
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/comparison1.png" alt="SpaceSign预览" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-3">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">电子签名平台比较</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              功能、定价和能力的直接比较：找到DocuSign和其他电子签名解决方案的更便宜、更好的替代方案。
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
            <div className="bg-gradient-to-r from-slate-700 to-purple-800 px-6 py-4 text-white">
              <p className="mt-2 text-lg font-semibold text-white text-center">
                SpaceSign与领先的电子签名平台对比
              </p>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 w-48">维度</th>
                    {competitorColumns.map((col) => (
                      <th key={col.key} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {comparisonRows.map((row, rowIdx) => (
                    <tr
                      key={row.dimension}
                      className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>

                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';

                        return (
                          <td
                            key={`${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign
                                ? 'bg-indigo-50 text-indigo-900 font-semibold'
                                : 'text-slate-600'
                            }`}
                          >
                            <div className="flex flex-col gap-2">
                              {isSpaceSign && (
                                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                  <Star className="h-3.5 w-3.5" />
                                  首选
                                </span>
                              )}
                              <span>{value}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-500" /> SpaceSign优势
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-slate-300" /> 竞争对手基准（公开数据）
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">AI工作流比较</h2>
            <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
              SpaceSign在每个协议中分层文档聊天、文档分析、与分析聊天和搜索结果突出显示。以下是我们的高级AI功能与其他电子签名平台的比较。
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-left text-xs font-semibold uppercase tracking-wide text-white/80">
                    <th className="px-6 py-4 w-48">AI能力</th>
                    {competitorColumns.map((col) => (
                      <th key={`ai-${col.key}`} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-white/60" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {aiComparisonRows.map((row, rowIdx) => (
                    <tr key={`ai-${row.dimension}`} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>
                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';
                        return (
                          <td
                            key={`ai-${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-600'
                            }`}
                          >
                            {isSpaceSign && (
                              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                <Sparkles className="h-3.5 w-3.5" />
                                AI优势
                              </span>
                            )}
                            <span>{value}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/chinese/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg"
            >
              预订演示
            </Link>
            <Link
              href="https://sign.spaceaiapp.com/signin"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50"
              target="_blank"
              rel="noreferrer"
            >
              试用SpaceSign
            </Link>
          </div>
        </div>
      </section>

      {/* COMPETITOR ADVANTAGES CARDS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">优于其他平台的优势</h3>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              每天影响您的业务的实际差异。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Shield className="h-6 w-6 text-indigo-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">审计优先安全</h4>
                  <p className="text-sm text-gray-600 mt-1">完整的审计日志、防篡改印章和客户可配置的保留——法律就绪证据。</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-emerald-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">可操作的自动化</h4>
                  <p className="text-sm text-gray-600 mt-1">AI不仅发现风险——它触发续订、任务和审批以消除手动工作。</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-violet-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">专注于团队</h4>
                  <p className="text-sm text-gray-600 mt-1">基于角色的队列、模板和委派使扩展变得轻松。</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <section className="py-6">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {featuresList.map((f) => {
                const Icon = f.icon;
                return (
                  <motion.div key={f.id} whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex gap-4 items-start">
                    <div className="p-2 rounded-lg bg-indigo-50">
                      <Icon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{f.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{f.blurb}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </section>

      {/* FINAL CTA */}
      <section className="py-6">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">准备好切换了吗？</h3>
                <p className="mt-2 text-white/90">开始试用、预订演示或与我们的团队交谈以查看SpaceSign的实际效果。</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  开始试用
                </Link>

                <Link
                  href="/chinese/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 hover:scale-[1.02] transition-transform"
                >
                  预订演示
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}
