'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Anchor,
  Shield,
  FileCheck,
  Brain,
  Waves,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Marine() {
  const aiFeatures = [
    {
      icon: Anchor,
      title: '数字船舶文档',
      description:
        'AI 自动化航行报告、证书和合规表格——简化港口清关和检查。',
      color: 'from-blue-800 to-cyan-700',
    },
    {
      icon: Brain,
      title: 'AI 驱动的合规检查',
      description:
        '在审计之前自动检测缺失数据、过期许可或不合规的船舶记录。',
      color: 'from-cyan-600 to-blue-700',
    },
    {
      icon: Shield,
      title: '海事安全和数据完整性',
      description:
        '端到端加密文档管理确保整个船队的安全性、真实性和可追溯性。',
      color: 'from-blue-700 to-slate-800',
    },
    {
      icon: Zap,
      title: '智能工作流程自动化',
      description:
        '实时自动将货物清单、船员文件和审批路由到正确的当局。',
      color: 'from-cyan-700 to-blue-800',
    },
  ];

  const aiInAction = [
    {
      title: '船队运营',
      items: [
        'AI 组织和跟踪船舶文档',
        '船员入职和许可的智能审批',
        '证书续订的预测警报',
        '航行前的自动化合规验证',
      ],
    },
    {
      title: '港口和物流',
      items: [
        '港口入境许可的数字提交',
        'AI 自动验证货物和海关表格',
        '清单和交货订单的电子签名审批',
        '全球航线的实时状态跟踪',
      ],
    },
    {
      title: '海事合规和安全',
      items: [
        'AI 审计安全检查和维护记录',
        '自动检测过时的许可证和过期日志',
        '船舶文件的集中存储',
        '当局和检查员的自动化数字签名',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1.5">
                <Waves className="h-4 w-4 text-cyan-700" />
                <span className="text-xs font-bold text-cyan-700 uppercase tracking-wide">
                  SpaceSign 海洋行业
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                  AI 文档签署
                </span>{' '}
                海洋行业 | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 的 AI 驱动数字签署平台简化海事工作流程、自动化船舶文档并确保监管合规。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-800 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-900 hover:to-cyan-700 hover:shadow-lg"
                >
                  免费开始
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/chinese/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                >
                  申请演示
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/marine.png"
                  alt="AI 驱动的海事文档管理"
                  width={700}
                  height={500}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-cyan-700" />
              <span className="text-sm font-semibold text-cyan-700">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                AI 智能
              </span>
              革新海洋运营
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              使用安全的 AI 驱动文档管理自动化船队、港口和货物工作流程。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer rounded-xl border border-cyan-200 bg-white p-6 shadow-md transition-all hover:border-cyan-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI 在{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                海洋运营
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 SpaceSign 如何为海洋运营的每个层面带来自动化和合规性。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiInAction.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-cyan-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Integrations />
    </div>
  );
}
