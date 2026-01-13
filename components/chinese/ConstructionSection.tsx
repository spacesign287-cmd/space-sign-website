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
  Layers,
  ClipboardList,
} from 'lucide-react';
import Integrations from '../Integrations';

export default function Construction() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'AI 驱动的合同自动化',
      description:
        '使用 AI 生成、审查和路由建筑协议——将手动起草和行政工作减少高达 80%。',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: ShieldCheck,
      title: '合规和风险管理',
      description:
        '通过 AI 驱动的审计跟踪和版本控制，确保所有合同符合地区法规和项目标准。',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: '加速审批',
      description:
        '简化多方利益相关者审批，加快项目时间表并减少昂贵的行政延误。',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Layers,
      title: '无缝文档协作',
      description:
        '在单一安全平台中统一建筑师、工程师和承包商，实现高效协作和数据透明度。',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const aiInAction = [
    {
      title: '投标和预施工',
      items: [
        '基于 AI 的投标提案生成',
        '承包商入职和保密协议自动化',
        '数字 RFP 审查和合规验证',
        '招标文件的实时协作',
      ],
    },
    {
      title: '项目执行',
      items: [
        '分包商协议和安全检查表',
        '变更订单跟踪和电子签名',
        '进度计费和发票验证',
        '事件报告和保险合规',
      ],
    },
    {
      title: '收尾和移交',
      items: [
        'AI 驱动的文档存档',
        '保修和维护文档',
        '性能报告自动化',
        '监管审计准备',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-orange-600" />
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">
                  SpaceSign 建筑行业
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                  AI 协议平台
                </span>{' '}
                建筑行业 | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                SPACESIGN 数字化合同、加快审批并确保建筑、工程和施工工作流程的合规性——从投标到项目收尾。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-orange-700 hover:to-red-600 hover:shadow-lg"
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
                  src="/images/construction.png"
                  alt="建筑的 AI 驱动合同自动化"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600">AI 增强功能</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              增强现代工作流程，{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                安全可靠
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              加快协议、加强合规性并优化协作——全部由 AI 驱动。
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
                  className="cursor-pointer rounded-xl border border-orange-200 bg-white p-6 shadow-md transition-all hover:border-orange-300 hover:shadow-lg"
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
              建筑团队如何使用{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              了解 AEC 组织如何使用 SpaceSign 的智能协议自动化加速运营。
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-orange-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 资源部分 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              建筑行业资源
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              关于电子签名、变更订单和建筑技术的专家见解
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Link href="/chinese/blog/legal-validity-esignatures-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-100">
                    <ShieldCheck className="h-8 w-8 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      建筑中电子签名的法律效力
                    </h3>
                    <p className="text-gray-600 mb-4">
                      涵盖 ESIGN 法案、UETA、变更订单、留置权豁免和特定州法规的完整 2026 指南。
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      阅读文章 →
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link href="/chinese/blog/automating-change-orders-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-100">
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      自动化变更订单：节省 80% 的管理时间
                    </h3>
                    <p className="text-gray-600 mb-4">
                      通过自动化工作流程和 AI 驱动的电子签名，将变更订单审批从几天缩短到几小时。
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      阅读文章 →
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      <Integrations/>

    </div>
  );
}
