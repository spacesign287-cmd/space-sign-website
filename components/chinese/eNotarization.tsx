'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Video,
  Lock,
  CheckCircle,
  FileText,
  Users,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/chinese/Integrations';
import AILayerShowcase from '@/components/chinese/AILayerShowcase';

export default function ChineseENotarization() {
  const features = [
    {
      icon: Video,
      title: '远程公证会话',
      description:
        '通过实时音频/视频进行安全的实时公证，并记录证据以实现完全的法律合规性。',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Shield,
      title: '防篡改记录',
      description:
        '每次公证都包括加密封印和可审计日志，因此文档保持可证明未更改。',
      color: 'from-slate-700 to-blue-700',
    },
    {
      icon: Lock,
      title: '身份验证',
      description:
        '多因素签署者验证（ID检查、知识检查、生物识别选项）以满足司法管辖区规则。',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Zap,
      title: '自动化公证工作流程',
      description:
        '将文档路由到公证人，安排会话，并自动发出已完成的公证包。',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const steps = [
    {
      title: '安排和验证',
      desc: '选择会话时间，在会话开始前通过安全检查验证签署者身份。',
      icon: Clock,
    },
    {
      title: '实时公证',
      desc: '加入包含视频、签署者和公证人在场的实时公证会话——包括录音和审计跟踪。',
      icon: Video,
    },
    {
      title: '盖章和交付',
      desc: '文档被盖章、加时间戳并交付给所有各方。存储在安全保险库中或导出。',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* 英雄区 */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Video className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                  SpaceSign 电子公证
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                远程公证文档——安全、合规且简单
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                用符合法律标准的远程体验取代缓慢的面对面公证。验证身份、记录会话并交付防篡改文档——一切都在一个平台上。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  <Sparkles className="h-4 w-4" />
                  免费开始
                </Link>
                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  查看价格
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <Image
                src="/images/e-notarization-hero.png"
                alt="电子公证界面"
                width={600}
                height={450}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 功能特性 */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              为什么选择 SpaceSign 电子公证？
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              安全、合规且快速——无需前往公证处。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 工作流程 */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              三步完成公证
            </h2>
            <p className="text-lg text-gray-600">
              快速、简单、合法有效。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-indigo-100 mb-4">
                  <step.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI展示 */}
      <AILayerShowcase
        title="智能公证辅助"
        description="AI驱动的文档分析帮助您在公证前识别潜在问题，确保流程顺畅。"
        bullets={[
          '自动检测文档中的异常条款。',
          '智能提醒缺失的签名字段。',
          '实时验证文档完整性。',
        ]}
        align="right"
      />

      {/* 集成 */}
      <Integrations />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-sky-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            准备好使用远程公证了吗？
          </h2>
          <p className="text-lg text-indigo-100 mb-8">
            随时随地为您的文档进行安全、合规的公证。
          </p>
          <Link
            href="https://sign.spaceaiapp.com/signin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-lg font-semibold text-indigo-600 shadow-lg hover:bg-gray-50 transition-colors"
          >
            <Sparkles className="h-5 w-5" />
            免费开始
          </Link>
        </div>
      </section>
    </div>
  );
}
