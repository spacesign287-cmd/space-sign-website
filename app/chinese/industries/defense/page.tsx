import Defense from '@/components/chinese/Defense';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/defense',
        languages: {
            'en': 'https://space-sign.ai/industries/defense',
            'de': 'https://space-sign.ai/de/industries/defense',
            'ja': 'https://space-sign.ai/ja-jp/industries/defense',
            'zh': 'https://space-sign.ai/chinese/industries/defense',
            'x-default': 'https://space-sign.ai/industries/defense',
        },
    },
  title: '安全电子签名和 AI 自动化国防行动 | SpaceSign',
  description: '使用 SpaceSign 的 AI 驱动平台保护、自动化和加速国防文档——专为安全性、精确性和合规性而设计。',
};

export default function DefensePage() {
  return <Defense />;
}
