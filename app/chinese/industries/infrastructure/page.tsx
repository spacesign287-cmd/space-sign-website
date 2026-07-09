import Infrastructure from '@/components/chinese/Infrastructure';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/infrastructure',
        languages: {
            'en': 'https://space-sign.ai/industries/infrastructure',
            'de': 'https://space-sign.ai/de/industries/infrastructure',
            'ja': 'https://space-sign.ai/ja-jp/industries/infrastructure',
            'zh': 'https://space-sign.ai/chinese/industries/infrastructure',
            'x-default': 'https://space-sign.ai/industries/infrastructure',
        },
    },
  title: 'AI 文档签署基础设施 | SpaceSign',
  description: '使用 SpaceSign 为基础设施和建筑行业打造的智能自动化简化项目审批、合规检查和文档。',
};

export default function InfrastructurePage() {
  return <Infrastructure />;
}
