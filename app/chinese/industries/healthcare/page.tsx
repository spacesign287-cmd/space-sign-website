import Healthcare from '@/components/chinese/Healthcare';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/healthcare',
        languages: {
            'en': 'https://space-sign.ai/industries/healthcare',
            'de': 'https://space-sign.ai/de/industries/healthcare',
            'ja': 'https://space-sign.ai/ja-jp/industries/healthcare',
            'zh': 'https://space-sign.ai/chinese/industries/healthcare',
            'x-default': 'https://space-sign.ai/industries/healthcare',
        },
    },
  title: '改变患者护理贯穿医疗保健旅程 | SpaceSign',
  description: '使用 SpaceSign 优先考虑患者并实现可持续增长。通过 AI 驱动的分析、智能工作流程、API 和无缝集成，最大化 EHR 效率、增强协调并扩大访问。',
};

export default function HealthcarePage() {
  return <Healthcare />;
}
