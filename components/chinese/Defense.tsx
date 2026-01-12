'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  FileCheck,
  Brain,
  Radar,
  Lock,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Defense() {
  const aiFeatures = [
    {
      icon: Shield,
      title: '端到端安全文档签署',
      description:
        '军用级加密和 AI 验证保护机密文件，确保零数据泄露。',
      color: 'from-slate-800 to-blue-900',
    },
    {
      icon: Brain,
      title: '工作流程中的 AI 威胁检测',
      description:
        'AI 实时监控文档流，检测异常、未经授权的访问和潜在的网络威胁。',
      color: 'from-blue-700 to-slate-900',
    },
    {
      icon: Lock,
      title: '访问控制和许可自动化',
      description:
        '智能访问系统确保只有授权人员才能查看、签署或批准国防相关文件。',
      color: 'from-gray-700 to-blue-700',
    },
    {
      icon: Zap,
      title: '智能任务工作流程自动化',
      description:
        '通过 AI 驱动的路由和决策自动化简化审批、维护日志和采购。',
      color: 'from-blue-900 to-slate-800',
    },
  ];

  const aiInAction = [
    {
      title: '安全操作和任务文档',
      items: [
        'AI 在访问前验证机密许可级别',
        '操作指令和任务计划的智能路由',
        '现场命令的数字签名验证',
        '自动跟踪文档修订和安全日志',
      ],
    },
    {
      title: '采购和国防物流',
      items: [
        '供应商审批的 AI 驱动审计跟踪',
        'RFP、RFQ 和招标的自动化工作流程',
        '供应链的实时可见性',
        '合规和采购截止日期的智能警报',
      ],
    },
    {
      title: '合规和情报',
      items: [
        'AI 扫描文档以发现敏感数据泄露',
        '自动化保密协议和合规验证',
        '具有不可变区块链记录的安全归档',
        '由 AI 驱动的国防级政策执行',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= 英雄部分 ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* 左侧内容 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                <Radar className="h-4 w-4 text-blue-800" />
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                  SpaceSign 国防
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                  安全电子签名和 AI 自动化
                </span>{' '}
                国防行动
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 的 AI 驱动平台保护、自动化和加速国防文档——专为安全性、精确性和合规性而设计。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-900 to-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-950 hover:to-slate-800 hover:shadow-lg"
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

            {/* 右侧图片 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/defense.png"
                  alt="国防的 AI 驱动安全文档管理"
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

      {/* ================= AI 功能 ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-blue-800" />
              <span className="text-sm font-semibold text-blue-800">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                AI 智能
              </span>
              加强国家安全
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              自动化并保护国防文档，同时保持对机密数据和操作完整性的完全控制。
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
                  className="cursor-pointer rounded-xl border border-blue-200 bg-white p-6 shadow-md transition-all hover:border-blue-300 hover:shadow-lg"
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

      {/* ================= AI 实际应用 ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI 在{' '}
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                国防系统
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 SpaceSign 如何增强国防组织的安全性、精确性和协作。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-800" />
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
