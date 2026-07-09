import Nonprofit from '@/components/chinese/Nonprofit';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/nonprofit',
        languages: {
            'en': 'https://space-sign.ai/industries/nonprofit',
            'de': 'https://space-sign.ai/de/industries/nonprofit',
            'ja': 'https://space-sign.ai/ja-jp/industries/nonprofit',
            'zh': 'https://space-sign.ai/chinese/industries/nonprofit',
            'x-default': 'https://space-sign.ai/industries/nonprofit',
        },
    },
  title: '数字协议非营利组织 | SpaceSign',
  description: 'SPACESIGN 数字化赠款协议、加快合作伙伴关系并确保非营利工作流程的透明度——从资金到运营。',
};

export default function NonprofitPage() {
  return <Nonprofit />;
}
