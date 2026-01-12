'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Education() {
  const aiFeatures = [
    {
      icon: Brain,
      title: '智能文档处理',
      description:
        'AI 自动提取和验证学生信息，将手动数据输入减少 90%。',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Zap,
      title: '智能工作流程自动化',
      description:
        '自动将注册表格、许可单和行政文件路由到正确的利益相关者。',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'FERPA 合规变得简单',
      description:
        'AI 驱动的合规监控确保所有文档符合 FERPA 要求和机构政策。',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FileCheck,
      title: '预测性文档洞察',
      description:
        '获取 AI 驱动的签署模式、瓶颈和完成率洞察，以优化您的流程。',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const aiInAction = [
    {
      title: '学生注册',
      items: [
        'AI 即时验证学生信息',
        '从以前的提交中自动填充表格',
        '智能路由到注册处和财务援助',
        '为学生和家长提供实时状态更新',
      ],
    },
    {
      title: '教职员工入职',
      items: [
        '使用 AI 自动生成合同',
        '基于角色的智能文档分配',
        '认证的合规验证',
        '背景调查集成和跟踪',
      ],
    },
    {
      title: '行政流程',
      items: [
        'AI 驱动的审批工作流程',
        '自动政策合规检查',
        '智能提醒和截止日期管理',
        '带警报的预算审批自动化',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5">
                <GraduationCap className="h-4 w-4 text-purple-600" />
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                  SpaceSign 教育
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  智能文档签署
                </span>{' '}
                教育
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                简化工作流程、自动化审批并利用 AI 洞察减少文书工作，让您的员工专注于提供卓越的教育。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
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
                  src="/images/education.png"
                  alt="教育中的 AI 文档签署"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI 功能
              </span>
              改变教育
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              使用先进的 AI 技术自动化、加速和分析。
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
                  className="cursor-pointer rounded-xl border border-purple-200 bg-white p-6 shadow-md transition-all hover:border-purple-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                校园
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              探索 AI 如何提高不同角色和部门的生产力。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-purple-600" />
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
