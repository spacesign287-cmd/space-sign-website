import Procurement from '@/components/chinese/Procurement';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/procurement',
        languages: {
            'en': 'https://space-sign.ai/industries/procurement',
            'de': 'https://space-sign.ai/de/industries/procurement',
            'ja': 'https://space-sign.ai/ja-jp/industries/procurement',
            'zh': 'https://space-sign.ai/chinese/industries/procurement',
            'x-default': 'https://space-sign.ai/industries/procurement',
        },
    },
  title: '智能采购自动化 | SpaceSign',
  description: 'SPACESIGN 自动化采购合同——从供应商协议到批准工作流程——使用 AI 驱动的文档和风险管理。',
};

export default function ProcurementPage() {
  return <Procurement />;
}
