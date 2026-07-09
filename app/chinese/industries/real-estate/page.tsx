import RealEstate from '@/components/chinese/RealEstate';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/real-estate',
        languages: {
            'en': 'https://space-sign.ai/industries/real-estate',
            'de': 'https://space-sign.ai/de/industries/real-estate',
            'ja': 'https://space-sign.ai/ja-jp/industries/real-estate',
            'zh': 'https://space-sign.ai/chinese/industries/real-estate',
            'x-default': 'https://space-sign.ai/industries/real-estate',
        },
    },
  title: '智能房地产协议 | SpaceSign',
  description: 'SPACESIGN 自动化房地产协议——从租赁到销售——使用 AI 驱动的文档、合规和托管工作流程。',
};

export default function RealEstatePage() {
  return <RealEstate />;
}
