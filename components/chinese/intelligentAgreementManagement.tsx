'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AILayerShowcase from '@/components/chinese/AILayerShowcase';
import {
  Brain,
  Zap,
  FileText,
  Shield,
  CheckCircle,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/chinese/Integrations';

export default function IntelligentAgreementManagement() {
  const features = [
    {
      icon: Brain,
      title: 'AI驱动的文档智能',
      description:
        '自动提取条款、义务、日期和风险，使团队花时间对见解采取行动而不是搜索它们。',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Zap,
      title: '自动化生命周期编排',
      description:
        '将发现转化为行动：路由审批、触发续订并创建任务——全部自动化且可审计。',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: '模板和条款库',
      description:
        '使用可重用的模板和条款片段标准化语言，以降低风险并加快撰写速度。',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Shield,
      title: '治理和合规',
      description:
        '应用保留规则、审批门控和修订控制，使协议遵循内部和监管政策。',
      color: 'from-slate-700 to-blue-700',
    },
  ];

  const benefits = [
    {
      title: '更快的审查',
      text: '通过AI突出显示和基于角色的工作队列缩短审查时间——更快地签署协议。',
      icon: CheckCircle,
    },
    {
      title: '降低风险',
      text: '在非标准条款、隐藏义务和缺失审批成为问题之前检测它们。',
      icon: Shield,
    },
    {
      title: '降低成本',
      text: '自动化重复任务、提醒和续订，以减少手动工作和管理支出。',
      icon: Zap,
    },
  ];

  const steps = [
    {
      title: '接收',
      desc: '从存储库、电子邮件或上传导入合同——系统对其进行规范化和索引。',
      icon: FileText,
    },
    {
      title: '分析',
      desc: 'AI读取义务、日期和风险，并为审查者呈现最重要的项目。',
      icon: Brain,
    },
    {
      title: '行动和自动化',
      desc: '创建审批流程、续订和义务作为自动化任务和通知。',
      icon: Zap,
    },
  ];

  const faq = [
    {
      q: '什么是智能协议管理（IAM）？',
      a: 'IAM结合AI、自动化和治理来管理完整的合同生命周期——从起草和审查到签署、存储和续订。它将协议从静态文件转变为可操作的业务工作流。',
    },
    {
      q: 'AI如何改进合同审查？',
      a: 'AI突出显示关键条款、提取日期和义务、标记风险语言并建议标准替换，使审查者专注于决策而不是搜索文档。',
    },
    {
      q: 'IAM安全且合规吗？',
      a: '是的。SpaceSign应用传输和静态加密、基于角色的访问控制、防篡改审计跟踪和可配置的保留策略，以满足法律和监管要求。',
    },
    {
      q: 'IAM可以连接到我们的系统吗？',
      a: 'SpaceSign与CRM、文档存储和工作流平台集成。您可以通过预构建的连接器或我们的API同步元数据、推送已签名的PDF并触发业务流程。',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Brain className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">SpaceSign IAM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                智能协议管理——将合同转化为成果
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                使用AI查找重要内容、自动化大规模行动和治理降低风险。SpaceSign IAM加速交易、降低成本并保持法律团队的控制。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  免费试用IAM
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  计划和定价
                </Link>
              </div>

              {/* benefit micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="rounded-2xl p-4 bg-white border border-gray-100 shadow-sm flex gap-3 items-start"
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-50 to-white">
                        <Icon className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{b.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{b.text}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/iam2.png"
                  alt="智能协议管理预览"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div
                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">AI在几秒钟内突出显示</div>
                    <div className="text-xs text-gray-500 mt-1">自动提取条款、义务和续订日期，使团队行动更快。</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/chinese/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    查看计划
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="可以回答的文档智能"
        description="合同到达时立即运行文档分析，通过文档聊天探索每个见解，通过聊天与分析继续深入挖掘，并在全局搜索中使用AI突出显示呈现结果。"
        variant="dark"
        align="left"
        bullets={[
          '安全性继承IAM访问控制和不可变审计跟踪。',
          '响应引用基础条款，因此法律可以信任每个摘要。',
        ]}
        className="mt-0"
      />

      {/* SHOWCASE SECTION */}
      <section className="py-12 bg-gradient-to-br from-indigo-50 to-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">真实的AI交互</span>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                体验AI驱动文档智能的力量
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                想象一下像与法律专家交谈一样与您的合同聊天。我们的AI实时分析文档，提取关键条款、义务和风险，同时即时回答您的问题。此屏幕截图显示了一个实时交互，其中AI识别关键续订日期、标记潜在问题并提供可操作的见解——所有这些都来自简单的对话。
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">即时见解</div>
                    <div className="text-sm text-gray-600">无需手动审查即可获得复杂问题的答案。</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">风险检测</div>
                    <div className="text-sm text-gray-600">自动突出显示非标准条款和隐藏义务。</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">效率提升</div>
                    <div className="text-sm text-gray-600">借助AI辅助，将审查时间从数小时减少到数分钟。</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <Image
                  src="/images/showcase.jpg"
                  alt="AI与合同文档聊天 - 展示智能协议管理的有效性"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE (Fixed) */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">体验工作流程</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              观看我们的智能表单如何简化文档处理和自动化。
            </p>
          </div>
          <div className="flex justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-4xl border border-gray-100">
              <video
                className="w-full h-auto object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/gifs/sign.mp4" type="video/mp4" />
                您的浏览器不支持视频标签。
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-10 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">IAM为您的业务做什么</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              结合智能、流程自动化和治理，消除手动瓶颈并降低法律风险。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm"
                >
                  <div className={`rounded-lg p-2.5 bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 max-w-lg">{f.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IAM IN ACTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">智能协议管理在3个步骤中的工作原理</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">从接收到行动——一个简单、可审计的流程。</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }} className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2.5">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{s.title}</h4>
                  <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">常见问题</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">关于智能协议管理的常见问题。</p>
          </div>

          <div className="space-y-3">
            {faq.map((f, i) => (
              <motion.div
                layout
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                key={f.q}
                className="rounded-lg border border-gray-100 bg-white shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-content-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-4 text-left"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{f.q}</div>
                  </div>

                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="text-gray-400"
                    aria-hidden
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      id={`faq-content-${i}`}
                      key={`content-${i}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="px-4 pb-4 text-gray-600 text-sm"
                    >
                      <div className="pt-2">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS & TRUST */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">集成和信任</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">将IAM连接到您的系统并保持治理完整。</p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">准备好让合同为您的业务服务了吗？</h3>
                <p className="mt-2 text-white/90">开始免费试用、预订演示或探索计划以了解IAM如何加速您的协议。</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  免费开始
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  查看定价
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
