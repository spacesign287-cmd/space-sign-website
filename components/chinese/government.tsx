'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  FileText,
  Landmark,
  Zap,
  Lock,
  Brain,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Government() {
  const aiFeatures = [
    {
      icon: Shield,
      title: '政府工作流程的安全电子签名',
      description:
        '端到端加密和 AI 驱动的验证确保跨部门的真实性和合规性。',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: Brain,
      title: 'AI 驱动的文档分类',
      description:
        '自动识别、标记政策文件、招标和审批并将其路由到正确的部门。',
      color: 'from-green-600 to-green-700',
    },
    {
      icon: FileText,
      title: '自动化记录管理',
      description:
        'AI 维护安全的数字跟踪并对政府记录进行分类，以便轻松审计和合规检查。',
      color: 'from-purple-600 to-purple-700',
    },
    {
      icon: Zap,
      title: '工作流程自动化和透明度',
      description:
        '通过自动化路由、跟踪和跨部门协作的审批警报加速决策制定。',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const aiInAction = [
    {
      title: '公民服务',
      items: [
        'AI 验证申请和身份文件',
        '自动表格填充和验证',
        '智能路由到正确的部门',
        '为公民提供实时申请跟踪',
      ],
    },
    {
      title: '跨部门工作流程',
      items: [
        '数字审批链以加快许可',
        'AI 检测重复或冲突的提交',
        '带可追溯日志的安全数字签名',
        '用于性能跟踪的数据驱动洞察',
      ],
    },
    {
      title: '公共记录和合规',
      items: [
        'AI 驱动的合规和审计准备',
        '自动分类和标记记录',
        '加密确保文档机密性',
        '长期存储的自动归档',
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
                <Landmark className="h-4 w-4 text-blue-700" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  SpaceSign 政府
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                  安全智能文档签署
                </span>{' '}
                政府
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用专为政府机构设计的 AI 驱动电子签名工作流程简化管理、确保合规性并提高透明度。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-800 hover:to-green-700 hover:shadow-lg"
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
                  src="/images/government.png"
                  alt="AI 政府文档签署"
                  width={600}
                  height={600}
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
              <Lock className="h-4 w-4 text-blue-700" />
              <span className="text-sm font-semibold text-blue-700">AI 驱动</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              通过{' '}
              <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                AI 功能
              </span>
              赋能公共部门
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              安全自动化和洞察，实现更快、更智能、更透明的治理。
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
              AI 在{' '}
              <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                政府
              </span>
              中的应用
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 AI 如何增强治理、合规性和公民服务。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-700" />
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
