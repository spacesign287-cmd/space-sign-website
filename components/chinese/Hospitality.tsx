'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Hotel,
  Shield,
  FileCheck,
  Brain,
  Zap,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Hospitality() {
  const aiFeatures = [
    {
      icon: Users,
      title: '智能客人入职',
      description:
        'AI 简化客人注册、身份验证和表格签署，实现无缝入住体验。',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Brain,
      title: 'AI 驱动的运营管理',
      description:
        '实时自动化多个部门的预订确认、协议和服务审批。',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Shield,
      title: '安全的供应商和 HR 文档',
      description:
        '使用完整的数据安全性数字管理员工合同、供应商协议和合规表格。',
      color: 'from-yellow-600 to-orange-600',
    },
    {
      icon: Zap,
      title: '酒店业的工作流程自动化',
      description:
        '使用 AI 驱动的效率自动路由采购、维护和客人请求的审批。',
      color: 'from-orange-600 to-yellow-500',
    },
  ];

  const aiInAction = [
    {
      title: '客人服务和运营',
      items: [
        'AI 即时验证客人表格和身份证明',
        '自动化客房预订和同意书管理',
        '入住、水疗或旅游预订的即时电子签名',
        '客人文档趋势的 AI 驱动洞察',
      ],
    },
    {
      title: '员工和供应商管理',
      items: [
        '新员工的自动化入职工作流程',
        'HR 审批的智能文档路由',
        '供应商和合作伙伴的数字合同管理',
        '更新和合规认证的 AI 提醒',
      ],
    },
    {
      title: '合规和行政',
      items: [
        'AI 检查安全和卫生文档',
        '所有许可证和许可的集中存储库',
        '即将进行的检查或更新的智能警报',
        '法律和运营合规的完整审计跟踪',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5">
                <Hotel className="h-4 w-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                  SpaceSign 酒店业
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  AI 电子签名和工作流程自动化
                </span>{' '}
                酒店业
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 的 AI 驱动文档管理平台数字化客人服务、自动化后台运营并确保所有部门的合规性。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-700 hover:to-orange-700 hover:shadow-lg"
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
                  src="/images/hospitality.png"
                  alt="酒店业的 AI 文档签署"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                AI 功能
              </span>
              提高酒店效率
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              使用智能文档管理自动化客人服务、管理员工工作流程并简化合规性。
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
                  className="cursor-pointer rounded-xl border border-amber-200 bg-white p-6 shadow-md transition-all hover:border-amber-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                酒店运营
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 SpaceSign 如何帮助酒店和度假村为员工和客人提供无缝、无纸化体验。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-amber-700" />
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
