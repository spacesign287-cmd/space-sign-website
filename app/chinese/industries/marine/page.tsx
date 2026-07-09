import Marine from '@/components/chinese/Marine';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/marine',
        languages: {
            'en': 'https://space-sign.ai/industries/marine',
            'de': 'https://space-sign.ai/de/industries/marine',
            'ja': 'https://space-sign.ai/ja-jp/industries/marine',
            'zh': 'https://space-sign.ai/chinese/industries/marine',
            'x-default': 'https://space-sign.ai/industries/marine',
        },
    },
  title: 'AI 文档签署海洋行业 | SpaceSign',
  description: '使用 SpaceSign 的 AI 驱动数字签署平台简化海事工作流程、自动化船舶文档并确保监管合规。',
};

export default function MarinePage() {
  return <Marine />;
}
