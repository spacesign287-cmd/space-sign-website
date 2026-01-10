import ChinesePricing from '@/components/chinese/PricingSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '价格',
  description: '为您的企业选择完美的 Space Sign 计划。透明定价，无隐藏费用。',
  alternates: {
    canonical: '/chinese/pricing',
  },
}

export default function ChinesePricingPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <ChinesePricing />
    </main>
  )
}
