'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  HardHat,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Infrastructure() {
  const aiFeatures = [
    {
      icon: HardHat,
      title: '智能项目文档',
      description:
        'AI 自动化项目文档的创建、审查和批准——从招标到建筑蓝图。',
      color: 'from-green-600 to-emerald-700',
    },
    {
      icon: Brain,
      title: 'AI 驱动的合规跟踪',
      description:
        '自动验证是否符合监管标准、安全规范和环境协议。',
      color: 'from-slate-600 to-green-600',
    },
    {
      icon: Shield,
      title: '安全合同管理',
      description:
        '通过 AI 驱动的审计跟踪、电子签名安全性和版本控制的审批确保完全可追溯性。',
      color: 'from-emerald-600 to-green-700',
    },
    {
      icon: Zap,
      title: '自动化工作流程路由',
      description:
        '自动将项目文档分配给承包商、工程师和审计员，以实现即时协作。',
      color: 'from-slate-700 to-emerald-600',
    },
  ];

  const aiInAction = [
    {
      title: '建筑和工程',
      items: [
        'AI 自动生成合同和工作订单',
        '承包商和供应商的智能电子签名路由',
        '带数据验证的自动化进度报告',
        '安全认证的合规检查',
      ],
    },
    {
      title: '基础设施项目',
      items: [
        'AI 分析项目时间表和风险',
        '自动跟踪文档版本和状态',
        '审批和检查的数字审计日志',
        '到期许可证和截止日期的智能警报',
      ],
    },
    {
      title: '政府和公共工程',
      items: [
        '招标和投标的透明电子签名工作流程',
        'AI 验证供应商文档和资格',
        '项目和检查报告的安全存档',
        '由 AI 驱动的政策和合规自动化',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5">
                <Building className="h-4 w-4 text-green-700" />
                <span className="text-xs font-bold text-green-700 uppercase tracking-wide">
                  SpaceSign 基础设施
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                  AI 文档签署
                </span>{' '}
                基础设施 | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 为基础设施和建筑行业打造的智能自动化简化项目审批、合规检查和文档。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-green-700 hover:to-slate-800 hover:shadow-lg"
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
                  src="/images/infrastructure.png"
                  alt="AI 基础设施和建筑自动化"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-green-700" />
              <span className="text-sm font-semibold text-green-700">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                AI 自动化
              </span>
              更智能地建设
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              自动化基础设施工作流程——从合规和合同到检查和进度跟踪。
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
                  className="cursor-pointer rounded-xl border border-green-200 bg-white p-6 shadow-md transition-all hover:border-green-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-slate-700 to-green-600 bg-clip-text text-transparent">
                基础设施项目
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 SpaceSign 如何转变基础设施文档、安全合规和协作工作流程。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-green-700" />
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
