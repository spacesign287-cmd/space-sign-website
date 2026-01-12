'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  FileSearch,
  FileText,
  CheckCircle,
  Clock,
  Brain,
  MessageSquare,
  GitCompare,
  Shield,
  Users,
  TrendingUp,
  Database,
  Eye,
  BarChart3,
} from 'lucide-react';
import Integrations from '@/components/chinese/Integrations';

export default function AIDocumentIntelligence() {
  const features = [
    {
      icon: Database,
      title: '自动元数据提取',
      description:
        '上传任何文档，AI立即提取结构化元数据——文章部分、认证日期、高管姓名、关键条款等。',
      color: 'from-purple-600 to-indigo-600',
      screenshot: '/images/metadata-extraction.png',
    },
    {
      icon: FileSearch,
      title: 'AI文档分析',
      description:
        '几秒钟内完成深度文档智能。AI分析条款、识别风险、提取义务、日期并自动生成执行摘要。',
      color: 'from-blue-600 to-cyan-600',
      screenshot: '/images/ai-analysis.png',
    },
    {
      icon: MessageSquare,
      title: '与文档聊天',
      description:
        '询问您的文档任何问题。"谁需要签署这个？" "终止条款是什么？" 从您的合同中获得即时、引用的答案。',
      color: 'from-emerald-500 to-teal-500',
      screenshot: '/images/document-chat.png',
    },
    {
      icon: GitCompare,
      title: 'AI文档比较',
      description:
        '以AI精度比较两个版本。查看主要变化、细微编辑、置信度分数和突出显示的差异，准确率达95%+。',
      color: 'from-pink-500 to-rose-500',
      screenshot: '/images/ai-comparison.png',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: '几秒钟内审查文档',
      text: 'AI读取和分析多页合同的速度比人类快。立即获取摘要、风险和关键点。',
    },
    {
      icon: CheckCircle,
      title: '分析准确率达95%+',
      text: 'AI驱动的比较检测主要和次要变化，并带有置信度分数。永远不会错过关键条款修改。',
    },
    {
      icon: Shield,
      title: '签署前发现风险',
      text: 'AI标记风险条款、异常义务和缺失审批——保护您的业务免受隐藏责任。',
    },
    {
      icon: TrendingUp,
      title: '扩展您的法律团队',
      text: '借助AI辅助，一名律师可以审查10倍多的合同。文档聊天回答利益相关者的问题，无需转发PDF。',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: '上传您的文档',
      desc: '拖放任何PDF、Word或合同文件。AI立即开始提取元数据和索引内容。',
      icon: FileText,
    },
    {
      step: '2',
      title: 'AI自动分析',
      desc: 'PACE AI读取文档、提取条款、日期、各方、义务并生成结构化元数据标签。',
      icon: Brain,
    },
    {
      step: '3',
      title: '聊天或比较',
      desc: '通过文档聊天提问、运行AI分析进行风险评估，或比较版本以准确查看变化。',
      icon: MessageSquare,
    },
    {
      step: '4',
      title: '根据见解采取行动',
      desc: '使用AI提取的见解更快批准、更智能协商或在签署前标记问题。为利益相关者导出分析。',
      icon: CheckCircle,
    },
  ];

  const useCases = [
    {
      title: '法律合同审查',
      description: '上传供应商合同并立即提取赔偿条款、责任上限、终止权利和续订日期。聊天以在批准前验证条款。',
      icon: Shield,
    },
    {
      title: '并购尽职调查',
      description: '并排比较采购协议版本，AI突出显示每个变化。立即发现新增义务或删除保护。',
      icon: GitCompare,
    },
    {
      title: '合规和风险评估',
      description: 'AI标记非标准条款、缺失审批和监管风险。为利益相关者审查生成执行摘要。',
      icon: BarChart3,
    },
    {
      title: '销售和采购',
      description: '与客户协议聊天以回答"我们的付款条款是什么？"或"我们可以提前终止吗？"无需阅读50页的PDF。',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  由PACE AI提供支持
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                由PACE AI提供支持的AI文档智能
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                上传任何文档，让AI提取元数据、分析条款、回答问题并比较版本。立即查看义务、风险和变化——准确率达95%+。
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  免费试用PACE AI
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/chinese/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  观看演示
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-purple-600">&lt;30秒</div>
                  <div className="text-xs text-gray-600">平均分析时间</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-indigo-600">95%+</div>
                  <div className="text-xs text-gray-600">AI比较准确率</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-emerald-600">10倍</div>
                  <div className="text-xs text-gray-600">更快的合同审查</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Demo - Real Product Screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl">
                {/* Simulated AI Comparison Interface */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">AI文档比较</span>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">分析完成！</span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-6">
                    置信度分数：95% | 主要变化：33 | 次要变化：33
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">主要变化</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">次要变化</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">95%</div>
                      <div className="text-xs text-gray-600">准确率</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">提取的元数据</div>
                        <div className="text-xs text-gray-600 mt-1">第七条_公司记录、认证日期、高管姓名</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">文档聊天已准备好</div>
                        <div className="text-xs text-gray-600 mt-1">询问有关条款、义务或签署者的问题</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              一个平台中的4个强大AI功能
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI结合元数据提取、深度分析、对话聊天和版本比较，为您提供完整的文档智能
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                  
                  {/* Product Screenshot Placeholder */}
                  <div className="mt-4 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                    <Icon className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">真实产品截图</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL PRODUCT SHOWCASE */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              查看PACE AI的实际应用
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Space Sign平台的真实功能——提取元数据、与文档聊天、分析PDF并以AI精度比较版本
            </p>
          </div>

          {/* Feature Showcase Grid */}
          <div className="space-y-16">
            {/* 1. Metadata Extraction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 px-3 py-1 rounded-full mb-4">
                  <Database className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-semibold text-purple-600">元数据提取</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  自动结构化数据提取
                </h3>
                <p className="text-gray-600 mb-4">
                  上传任何文档，AI立即提取结构化元数据——文章部分、认证日期、高管姓名、公司记录和关键条款。无需手动标记。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">提取：第七条_公司记录、认证日期、高管管理</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">以带有部分和采用日期的结构化格式显示</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">可搜索和可导出用于合规跟踪</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-gray-900">提取的元数据</span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="bg-purple-50 rounded p-3">
                      <div className="font-medium text-purple-900">第七条_公司记录</div>
                      <div className="text-purple-700 mt-1">章程、细则、会议记录、股票分类账、会计...</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-medium text-blue-900">认证 - 通过者</div>
                      <div className="text-blue-700 mt-1">SpacE-Sign公司董事会...</div>
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <div className="font-medium text-green-900">认证 - 采用日期</div>
                      <div className="text-green-700 mt-1">2025年11月23日...</div>
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <div className="font-medium text-orange-900">认证 - 高管管理</div>
                      <div className="text-orange-700 mt-1">包括财务、账簿和记录...</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Document Chat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div className="order-2 md:order-1 bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">与文档聊天</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white rounded-lg px-4 py-2 text-sm max-w-[80%]">
                        谁需要签署这份文档？
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm max-w-[85%]">
                        <div className="flex items-start gap-2">
                          <Brain className="h-4 w-4 text-gray-600 mt-0.5" />
                          <div>
                            <div className="text-gray-900">
                              秘书、CEO和董事会主席需要签署证明细则由SpacE-Sign公司董事会通过的文档。
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <input
                      type="text"
                      placeholder="询问有关文档的问题..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full mb-4">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-600">文档聊天</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  询问您的文档任何问题
                </h3>
                <p className="text-gray-600 mb-4">
                  像与同事交谈一样与您的合同聊天。询问"谁需要签署这个？"或"终止条款是什么？"并从您的文档中获得即时、引用的答案。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">自然语言查询——无需法律术语</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">带有来源参考的引用答案</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">适用于任何文档——合同、细则、协议</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* 3. AI Document Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-pink-100 px-3 py-1 rounded-full mb-4">
                  <GitCompare className="h-4 w-4 text-pink-600" />
                  <span className="text-xs font-semibold text-pink-600">AI比较</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  以AI精度比较版本
                </h3>
                <p className="text-gray-600 mb-4">
                  上传两个文档版本，AI突出显示每个变化——主要结构修改和细微细节调整。并排、叠加或带有置信度分数的AI分析查看。
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">分析准确率的置信度分数达95%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">检测主要变化（33）和细微调整（33）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">多种查看模式：并排、叠加、突出差异</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">带有关键见解和影响评估的执行摘要</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg p-4">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">AI文档比较</span>
                  </div>
                </div>
                <div className="bg-white p-4">
                  <div className="flex items-center gap-2 mb-3 pb-3 border-b">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">分析完成！</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    置信度分数：95% | 主要变化：33 | 次要变化：33
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-purple-50 rounded p-3 border border-purple-200">
                      <div className="text-xl font-bold text-purple-600">33</div>
                      <div className="text-xs text-gray-600">主要</div>
                    </div>
                    <div className="bg-green-50 rounded p-3 border border-green-200">
                      <div className="text-xl font-bold text-green-600">33</div>
                      <div className="text-xs text-gray-600">次要</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3 border border-blue-200">
                      <div className="text-xl font-bold text-blue-600">95%</div>
                      <div className="text-xs text-gray-600">准确率</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 bg-orange-50 rounded p-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="font-medium">总体影响：<span className="text-orange-700">重大</span></span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 rounded p-2">
                      <BarChart3 className="h-3 w-3 text-gray-600" />
                      <span className="text-gray-700">检测到内容增强</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              从上传到见解的4个步骤
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI自动工作——无需配置
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 pt-8 border border-gray-200 h-full">
                    <Icon className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              为什么法律和业务团队选择PACE AI
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从合同审查到合规，AI加速每个文档工作流程
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <Icon className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{benefit.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              适用于每个行业
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从人力资源到法律、销售到房地产——自动标记节省所有用例的时间
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{useCase.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            查看AI文档智能的实际应用
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            上传合同并观看PACE AI在几秒钟内提取元数据、分析条款并回答您的问题。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:bg-gray-50 hover:scale-105 transition-transform"
            >
              免费试用PACE AI
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/chinese/pricing"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              查看计划和定价
            </Link>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <Integrations />
    </div>
  );
}
