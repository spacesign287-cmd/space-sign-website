'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AILayerShowcase from '@/components/chinese/AILayerShowcase';
import {
  Building2,
  Users,
  Shield,
  Server,
  DollarSign,
  Headphones,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Globe,
  Lock,
  Zap,
  TrendingUp,
} from 'lucide-react';

export default function EnterprisePage() {
  const features = [
    {
      icon: Users,
      title: '专属客户经理',
      description: '获得一位了解您的业务并确保顺利实施和持续支持的个人企业成功经理。',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: '高级IAM集成',
      description: '与您现有的身份和访问管理系统无缝集成，实现企业级安全和合规。',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Server,
      title: '本地部署选项',
      description: '在您自己的基础设施上部署Space Sign，以实现最大控制、安全和数据驻留要求的合规性。',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: DollarSign,
      title: '基于使用量的定价',
      description: '基于您的使用量的灵活定价模式，为大批量企业提供显著折扣。',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Headphones,
      title: '24/7/365高级支持',
      description: '全天候技术支持，专用企业支持渠道和有保证的响应时间。',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: '企业级安全',
      description: '银行级加密、SOC 2合规性和高级安全功能保护您的敏感文档。',
    },
    {
      icon: Globe,
      title: '全球合规',
      description: '满足包括GDPR、HIPAA和全球行业特定法规在内的国际标准。',
    },
    {
      icon: Zap,
      title: '可扩展性能',
      description: '处理数百万文档，高可用性和随业务增长的性能。',
    },
    {
      icon: Lock,
      title: '高级治理',
      description: '全面的审计跟踪、保留策略和工作流控制，实现完全的监管合规。',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-28 pb-20">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-4 py-2">
                <Building2 className="h-5 w-5 text-purple-400" />
                <span className="text-sm font-semibold text-purple-300">企业解决方案</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
            >
              为{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                大型组织
              </span>
              {' '}量身定制的全面解决方案
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-xl text-gray-300 max-w-3xl mx-auto"
            >
              使用企业级电子签名和协议管理解决方案转变您的文档工作流。专为具有复杂合规需求、高容量处理和关键任务运营的组织而设计。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/chinese/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:scale-105 transition-transform"
              >
                安排企业演示
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                联系企业团队
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY ENTERPRISE */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              为什么选择Space Sign企业版？
            </h2>
            <p className="text-lg text-gray-600">
              大型组织面临独特的挑战。我们的企业解决方案专为直接应对这些挑战而构建，提供您的业务所需的安全性、可扩展性和支持。
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-3">
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE IMAGES */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              体验企业级功能的实际应用
            </h2>
            <p className="text-lg text-gray-600">
              了解我们的尖端界面如何将复杂的文档工作流转变为无缝、直观的体验。
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* First Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise.png"
                  alt="Space Sign企业界面显示签名字段"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  拖放签名魔法
                </h3>
                <p className="text-gray-600">
                  见证文档签名的未来：使用我们革命性的拖放界面轻松放置签名字段、文本框和交互元素。以闪电般的精度处理数千份文档。
                </p>
              </div>
            </motion.div>

            {/* Second Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise2.png"
                  alt="Space Sign企业界面显示可用表单字段"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  终极表单字段库
                </h3>
                <p className="text-gray-600">
                  使用我们全面的字段库释放无限可能性：智能文本输入、动态下拉菜单、智能复选框和自定义验证规则。构建适应您企业独特需求的表单。
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="每个工作流的企业AI层"
        description="文档聊天使业务部门保持一致，文档分析为治理仪表板提供信息，与分析聊天加速升级，搜索结果突出显示为风险团队提供即时证明——所有这些都在SpaceSign内部。"
        align="left"
        bullets={[
          '将AI权限映射到您现有的IAM组并保留可审计日志。',
          '通过API/webhook公开AI发现，使下游系统保持同步。',
        ]}
        className="bg-gray-50"
      />

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              企业专属功能
            </h2>
            <p className="text-lg text-gray-600">
              我们的企业计划包括关键任务文档管理所需的一切，以及专为大规模运营设计的独家功能。
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-purple-500 to-pink-500"></div>
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} p-4 mb-6`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              准备好转变您的企业文档工作流了吗？
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              加入全球领先组织的行列，他们信任Space Sign满足其关键任务文档管理需求。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/chinese/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-purple-600 shadow-lg hover:scale-105 transition-transform"
              >
                <Sparkles className="h-5 w-5" />
                获取企业演示
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                致电 +65 8611 1900
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
