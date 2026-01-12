'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Hospital,
  Brain,
  FileCheck,
  Zap,
  CheckCircle,
  Sparkles,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Healthcare() {
  const coreBenefits = [
    {
      icon: Heart,
      title: '提高患者满意度',
      description:
        '与患者的每个接触点都能增强信任。提供现代患者所需的安全、移动优化的数字体验。',
      color: 'from-teal-600 to-blue-600',
    },
    {
      icon: Zap,
      title: '优化行政工作流程',
      description:
        '通过自动化患者注册、授权和后台协议，使员工能够更高效地工作并最大限度地降低成本。',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: FileCheck,
      title: '集成和自动化 EHR 流程',
      description:
        '将 SpaceSign 连接到您的 EHR 以同步患者记录和操作工作流程——消除手动干预。',
      color: 'from-cyan-600 to-blue-700',
    },
  ];

  const healthcareUseCases = [
    {
      title: '患者注册和授权',
      items: [
        '将患者文档转换为引导式数字表格',
        '使用先前的患者数据自动填充表格',
        '通过电子邮件、短信或门户访问完成',
        '确保可访问性合规和准确性',
      ],
    },
    {
      title: '招聘和员工整合',
      items: [
        '通过数字入职协议加速招聘',
        '自动化认证和文档验证',
        '启用远程和安全签署流程',
        '集中数字化 HR 工作流程',
      ],
    },
    {
      title: '监管遵守：HIPAA、BAA 和 CMS',
      items: [
        '确保每个签名的防篡改审计跟踪',
        '数字化执行 HIPAA、BAA 和 CMS 合规',
        '维护审计可访问记录',
        '最大限度减少敏感合规流程中的人为错误',
      ],
    },
    {
      title: '临床研究',
      items: [
        '维护符合 FDA 21 CFR Part 11 的记录',
        '数字跟踪同意书和审批',
        '提供审计可访问文档',
        '使用电子签名简化监管工作流程',
      ],
    },
    {
      title: '智能工作流程',
      items: [
        '自动化医生文档和 CME 材料',
        '数字化住院医生入职和内部表格',
        '将宝贵的时间还给临床医生以进行患者护理',
        '实现部门之间的无缝协作',
      ],
    },
    {
      title: 'BAA 和收购',
      items: [
        '数字化 BAA、合同和医生协议',
        '使用 AI 从合同中提取见解',
        '加速谈判并降低风险',
        '安全地自动化审批工作流程',
      ],
    },
    {
      title: '虚拟患者访问',
      items: [
        '与 EHR 集成以进行远程文档收集',
        '使患者能够在任何地方数字签署入院表格',
        '到达时消除剪贴板文书工作',
        '将已签署的文档自动同步到患者 EHR 文件',
      ],
    },
    {
      title: '自动填充患者文档',
      items: [
        '预填充人口统计、覆盖范围和过敏信息',
        '减少患者的重复数据输入',
        '简化员工的模板创建',
        '提高文档准确性和速度',
      ],
    },
    {
      title: '创新护理方法',
      items: [
        '支持床边或远程数字签名',
        '促进虚拟咨询和授权',
        '轻松接触服务不足或偏远的患者',
        '有效吸引数字原生的 Z 世代患者',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5">
                <Hospital className="h-4 w-4 text-teal-700" />
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wide">
                  SpaceSign 医疗保健
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  改变患者护理
                </span>{' '}
                贯穿医疗保健旅程
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                使用 SpaceSign 优先考虑患者并实现可持续增长。通过 AI 驱动的分析、智能工作流程、API 和无缝集成，最大化 EHR 效率、增强协调并扩大访问。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-blue-700 hover:shadow-lg"
                >
                  免费开始
                  <Sparkles className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/healthcare.png"
                  alt="AI 医疗保健数字工作流程"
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

      <section className="py-10 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl mb-3">
              加快{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                医疗保健运营
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              改善患者体验并优化整个医疗保健生态系统的管理工作流程。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {coreBenefits.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-teal-200 bg-white p-6 shadow-md hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              SpaceSign 在{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                医疗保健生态系统
              </span>
              中的应用
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              SpaceSign 使医疗保健组织能够安全地优化运营、数字化文档并扩大护理访问。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {healthcareUseCases.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3 flex justify-center items-center gap-2">
            💻 SpaceSign EHR 连接
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto mb-6">
            通过为远程和诊所访客实施数字入院工作流程来改变您的患者和员工体验。自动通过短信或电子邮件将患者表格从 EHR 传输给患者、收集电子签名并将其同步回患者记录——所有这些都无需手动操作。
          </p>
        </div>
      </section>

      <Integrations />
    </div>
  );
}
