import ChinesePricing from '@/components/chinese/PricingSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/pricing',
        languages: {
            'en': 'https://space-sign.ai/pricing',
            'de': 'https://space-sign.ai/de/pricing',
            'ja': 'https://space-sign.ai/ja-jp/pricing',
            'zh': 'https://space-sign.ai/chinese/pricing',
            'x-default': 'https://space-sign.ai/pricing',
        },
    },
  title: '价格',
  description: '为您的企业选择完美的 Space Sign 计划。透明定价，无隐藏费用。',
  }

export default function ChinesePricingPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <ChinesePricing />
    </main>
  )
}
