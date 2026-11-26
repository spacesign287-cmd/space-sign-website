import ChineseFeatures from '@/components/chinese/FeaturesSection'
import ChineseFeaturesShowcase from '@/components/chinese/FeaturesShowcase'
import ChineseHero from '@/components/chinese/Hero'
import ChineseIntegrations from '@/components/chinese/Integrations'
import ChineseIntegrationSignature from '@/components/chinese/IntegrationSignature'
import ChineseFAQ from '@/components/chinese/SpaceSignFAQ'
import ChineseAILayerShowcase from '@/components/chinese/AILayerShowcase'
import ChineseBrandFAQ from '@/components/chinese/BrandFAQ'
import type { Metadata } from 'next'
import GlobalPresence from '@/components/GlobalPresence'
import EnterpriseTrustBar from '@/components/EnterpriseTrustBar'

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese',
        languages: {
            'en': 'https://space-sign.ai',
            'de': 'https://space-sign.ai/de',
            'ja': 'https://space-sign.ai/ja-jp',
            'zh': 'https://space-sign.ai/chinese',
            'x-default': 'https://space-sign.ai',
        },
    },
  title: '最佳企业电子签名软件 | SpaceSign',
  description: '领先的企业级数字签名软件。安全的在线合同签署。立即开始免费试用最佳电子签名平台。',
  openGraph: {
    title: '最佳企业电子签名软件 | SpaceSign',
    description: '领先的企业级数字签名软件。安全的在线合同签署。',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'zh_CN',
    url: 'https://space-sign.ai/chinese',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 1200,
        height: 630,
        alt: 'SpaceSign 企业电子签名软件',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '最佳企业电子签名软件 | SpaceSign',
    description: '领先的企业级数字签名软件。安全的在线合同签署。',
    images: ['/images/icononly_transparent_nobuffer.png'],
    creator: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
    '免费电子签名试用',
  ],
}

export default function ChineseHome() {
  return (
    <main className="overflow-x-hidden">
      <section className="grid-pattern-bg min-h-screen flex flex-col items-center justify-center px-4">
        <ChineseHero/>
        <ChineseBrandFAQ/>
        <ChineseFeaturesShowcase/>
        <ChineseFeatures/>
        <ChineseIntegrationSignature/>
        <ChineseAILayerShowcase
          title="SpacE-Sign AI 为每份协议服务"
          description="文档对话、条款分析、对话式跟进和仓库搜索高亮功能现已内置于SpaceSign，让团队从上传到获取答案仅需数秒。"
          bullets={[
            '安全引用每条消息，提供审计就绪的引用。',
            '在交接前通过自动风险洞察发现障碍。',
            '直接从任何交易室或模板启动AI体验。',
          ]}
          align="left"
        />
        <ChineseIntegrations/>
        {/* Enterprise Deployment, Support & Security */}
        <EnterpriseTrustBar locale="zh" />

        {/* Global Presence Section */}
        <GlobalPresence locale="zh" />
        <ChineseFAQ/>
      </section>
    </main>
  )
}
