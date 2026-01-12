'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Signature,
  CheckCircle,
  Lock,
  Zap,
  FileText,
  Users,
  Sparkles,
  Clock,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/chinese/Integrations';
import AILayerShowcase from '@/components/chinese/AILayerShowcase';

export default function ChineseESignature() {
  const features = [
    {
      icon: Signature,
      title: '手写签名生成器和PDF签署',
      description:
        '使用我们先进的手写签名生成器在线创建数字签名。即时绘制签名并签署PDF——在所有设备上具有法律效力和审计准备。',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Lock,
      title: '企业级安全',
      description:
        '加密、防篡改审计跟踪和高级签署者身份验证，以保护每一份协议。',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Zap,
      title: '自动化审批工作流程',
      description:
        '创建条件路由、提醒和自动化步骤，使协议以更少的手动工作更快地流转。',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: '模板和批量发送',
      description:
        '为可重复的协议保存模板，并通过单个操作发送给多个收件人。',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const steps = [
    {
      title: '准备',
      desc: '上传或构建您的协议，在几秒钟内添加字段和收件人。',
      icon: FileText,
    },
    {
      title: '发送',
      desc: '通过电子邮件、短信或直接链接发送——收件人可在任何设备上签署。',
      icon: Sparkles,
    },
    {
      title: '完成',
      desc: '接收已签署、带时间戳和可审计的文档，准备存储或处理。',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* 英雄区域 */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Signature className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  SpaceSign 电子签名
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                电子签名和PDF签署软件 | SpaceSign
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                使用我们先进的手写签名生成器创建数字签名。即时绘制签名并在线签署PDF。适用于现代企业的合法电子签名——快速、安全且完全可审计。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  免费开始
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  查看计划和价格
                </Link>
              </div>

              {/* 优势卡片 */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Zap className="h-6 w-6 text-emerald-500" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">自动化审批</div>
                      <div className="text-xs text-gray-500">通过智能路由和提醒减少手动步骤。</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">试用模板，在2分钟内发送您的第一份协议。</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Lock className="h-6 w-6 text-sky-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">企业级安全</div>
                      <div className="text-xs text-gray-500">加密、审计跟踪和签署者验证。</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">符合业务和法律需求——可配置的认证选项。</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Users className="h-6 w-6 text-violet-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">集成到您的技术栈</div>
                      <div className="text-xs text-gray-500">与CRM、存储和工作流工具集成。</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">预构建的连接器和强大的API以保持数据流动。</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/esign1.png"
                  alt="在移动设备和桌面上签署文档的人"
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
                  <Shield className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">签署洞察和审计</div>
                    <div className="text-xs text-gray-500 mt-1">
                      接收防篡改审计跟踪、签署者IP和设备元数据以及可下载的证书——保持每份协议可验证。
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/chinese/pricing"
                    className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50 transition shadow-sm"
                  >
                    查看计划
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 工作原理 */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              三步签署
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从准备到完成，整个流程简单快速。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative rounded-2xl p-6 bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="absolute -top-4 left-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  <Icon className="h-12 w-12 text-purple-600 mb-4 mt-2" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 功能详情 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              强大的功能，简单的体验
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              您需要的一切，让协议快速、安全地流转。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI展示 */}
      <AILayerShowcase
        title="每份协议都有SpaceSign AI"
        description="文档聊天、条款分析、对话式跟进和存储库搜索突出显示现在都内置在SpaceSign中，因此团队可以在几秒钟内从上传到获得答案。"
        bullets={[
          '通过审计就绪的引用安全地引用每条消息。',
          '在交接前通过自动化风险洞察发现阻碍。',
          '直接从任何交易室或模板启动AI体验。',
        ]}
        align="left"
      />

      {/* 集成 */}
      <Integrations />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            准备加速您的协议流程了吗？
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            立即开始，几分钟内发送您的第一份协议。不需要信用卡。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:scale-[1.02] transition-transform"
            >
              免费开始
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/chinese/request-a-demo"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              预约演示
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
