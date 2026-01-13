import type { Metadata } from 'next'
import ChineseHeader from '@/components/chinese/Header'
import ChineseFooter from '@/components/chinese/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Space Sign - 数字电子签名平台 | 安全的电子签名',
    template: '%s | Space Sign 中文'
  },
  description: 'Space Sign 是一个AI合同分析和电子签名平台。检测风险，获取条款洞察，在一个工作区内安全签署。',
  keywords: [
    '电子签名',
    '数字签名',
    '在线签名',
    '文档签署',
    '合同签署',
    'Space Sign',
    '安全签名',
    '数字签名平台',
    '电子签章软件',
    '无纸化签名',
    '远程签名',
    '法律效力签名',
  ],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://space-sign.ai/chinese',
    title: 'Space Sign - 数字电子签名平台',
    description: '快速、安全且具有法律效力的电子签名解决方案。使用Space Sign简化您的文档工作流程。',
    siteName: 'Space Sign',
  },
}

export default function ChineseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div lang="zh-CN">
      <ChineseHeader />
      {children}
      <ChineseFooter />
    </div>
  )
}
