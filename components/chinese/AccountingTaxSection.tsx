'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileSignature,
  Shield,
  Clock,
  Users,
  Sparkles,
  CheckCircle,
  FolderSearch,
  Briefcase,
} from 'lucide-react';
import Integrations from '../Integrations';

export default function AccountingTax() {
  const aiFeatures = [
    {
      icon: Clock,
      title: '在时间紧迫时实现必要速度',
      description:
        '传输税务和财务文件进行数字签名，消除耗时的任务和复杂性。更快完成文件周转，让您优先处理客户交付成果。',
      color: 'from-indigo-500 to-blue-600',
    },
    {
      icon: Shield,
      title: '履行安全和监管义务',
      description:
        'SpaceSign 符合严格的国际安全框架，提供强大的身份验证、详细的审计跟踪和内置身份验证，以确保完全合规。',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Users,
      title: '提供现代化客户体验',
      description:
        '标准化您的客户入职和签署工作流程，更多地专注于咨询和客户关系，同时减少管理开销。',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: FolderSearch,
      title: 'AI 驱动的搜索和分析',
      description:
        '利用智能自动化和 AI 洞察，轻松跟踪、组织和增强您的会计和税务文件。',
      color: 'from-indigo-500 to-violet-600',
    },
  ];

  const aiInAction = [
    {
      title: '客户参与',
      items: [
        '业务协议',
        '业务连续性合同',
        '保密协议',
        '费用表',
      ],
    },
    {
      title: '客户服务',
      items: [
        '结案报告',
        '审计确认',
        '授权文件',
        '商业实体组建',
        '账单和付款处理',
      ],
    },
    {
      title: '招聘和团队入职',
      items: [
        '雇佣提案',
        '自由职业者合同',
        '背景验证授权',
        '税务文件',
        '政策确认',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                  SpaceSign 会计和税务
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                  AI 电子签名
                </span>{' '}
                会计和税务 | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 简化会计和税务工作流程。通过 AI 驱动的自动化、分析和完全合规，安全地发送、签署和管理文件。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-indigo-700 hover:to-blue-700 hover:shadow-lg"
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
                  src="/images/accounting.png"
                  alt="会计和税务专业人员的 AI 驱动文件签署"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5">
              <FileSignature className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-600">
                AI 增强功能
              </span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              增强现代工作流程，{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                安全可靠
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              消除瓶颈，确保合规性，通过自动化和 AI 分析提高生产力。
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
                  className="cursor-pointer rounded-xl border border-indigo-200 bg-white p-6 shadow-md transition-all hover:border-indigo-300 hover:shadow-lg"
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
              会计和税务公司如何{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                使用 SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              从客户入职到合规报告，SpaceSign 使专业人士能够自动化和优化每个步骤。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Integrations/>
    </div>
  );
}
