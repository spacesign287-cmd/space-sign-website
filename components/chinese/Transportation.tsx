'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  Clock,
  Briefcase,
  Sparkles,
  CheckCircle,
  Truck,
  ClipboardList,
} from 'lucide-react';
import Integrations from '../Integrations';

export default function Transportation() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'AI 驱动的运输合同',
      description:
        '使用 AI 生成、审查和优化运输协议——从承运人合同到物流协议——将手动起草减少 80%。',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: ShieldCheck,
      title: '合规和安全',
      description:
        '通过 AI 驱动的审计跟踪和版本控制,确保所有协议符合运输法规和安全标准。',
      color: 'from-emerald-500 to-green-500',
    },
    {
      icon: Clock,
      title: '加速运营',
      description:
        '通过自动化协议路由和批准加速运输操作,减少延迟并最大化效率。',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Truck,
      title: '物流协作',
      description:
        '在单一平台中统一承运人、托运人和经纪人,实现高效协作和数据透明度。',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const aiInAction = [
    {
      title: '货运和物流',
      items: [
        '基于 AI 的承运人协议生成',
        '运输和装运合同自动化',
        'AI 驱动的路线优化和跟踪',
        '实时协作和调度',
      ],
    },
    {
      title: '舰队管理',
      items: [
        'AI 审查的车辆租赁和购买协议',
        '维护和服务合同',
        '驾驶员协议和合规',
        '燃料和供应商合同',
      ],
    },
    {
      title: '合规和保险',
      items: [
        'AI 驱动的监管合规文档',
        '保险和责任协议',
        '安全协议和培训合同',
        '审计跟踪和报告',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  SpaceSign 运输
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                  智能运输
                </span>{' '}
                协议 | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                SPACESIGN 自动化运输协议——从货运合同到车队管理——使用 AI 驱动的文档和合规工作流程。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-indigo-600 hover:shadow-lg"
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
                  src="/images/transportation.png"
                  alt="运输的 AI 驱动协议自动化"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">AI 增强功能</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              增强运输工作流程，{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                安全可靠
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              通过智能协议自动化加速运输运营。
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

      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              运输团队如何使用{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解运输和物流公司如何使用 SpaceSign 的智能协议自动化加速运营。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-600" />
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
