import Transportation from '@/components/chinese/Transportation';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/transportation',
        languages: {
            'en': 'https://space-sign.ai/industries/transportation',
            'de': 'https://space-sign.ai/de/industries/transportation',
            'ja': 'https://space-sign.ai/ja-jp/industries/transportation',
            'zh': 'https://space-sign.ai/chinese/industries/transportation',
            'x-default': 'https://space-sign.ai/industries/transportation',
        },
    },
  title: '智能运输协议 | SpaceSign',
  description: 'SPACESIGN 自动化运输协议——从货运合同到车队管理——使用 AI 驱动的文档和合规工作流程。',
};

export default function TransportationPage() {
  return <Transportation />;
}
