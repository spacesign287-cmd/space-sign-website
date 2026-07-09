import ITOperations from '@/components/chinese/ITOperations';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/it-operations',
        languages: {
            'en': 'https://space-sign.ai/industries/it-operations',
            'de': 'https://space-sign.ai/de/industries/it-operations',
            'ja': 'https://space-sign.ai/ja-jp/industries/it-operations',
            'zh': 'https://space-sign.ai/chinese/industries/it-operations',
            'x-default': 'https://space-sign.ai/industries/it-operations',
        },
    },
  title: '智能合同 IT 运营 | SpaceSign',
  description: 'SPACESIGN 数字化 IT 合同、加快供应商管理并确保 IT 工作流程的合规性——从采购到维护。',
};

export default function ITOperationsPage() {
  return <ITOperations />;
}
