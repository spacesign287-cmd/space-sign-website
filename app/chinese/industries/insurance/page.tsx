import Insurance from '@/components/chinese/Insurance';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/insurance',
        languages: {
            'en': 'https://space-sign.ai/industries/insurance',
            'de': 'https://space-sign.ai/de/industries/insurance',
            'ja': 'https://space-sign.ai/ja-jp/industries/insurance',
            'zh': 'https://space-sign.ai/chinese/industries/insurance',
            'x-default': 'https://space-sign.ai/industries/insurance',
        },
    },
  title: 'AI 驱动的保险协议 | SpaceSign',
  description: 'SPACESIGN 数字化保单、加快理赔处理并确保保险工作流程的合规性——从承保到结算。',
};

export default function InsurancePage() {
  return <Insurance />;
}
