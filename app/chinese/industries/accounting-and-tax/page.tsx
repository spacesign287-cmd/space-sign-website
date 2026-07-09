import AccountingTax from '@/components/chinese/AccountingTaxSection';

export const metadata = {
    alternates: {
        canonical: '/chinese/industries/accounting-and-tax',
        languages: {
            'en': 'https://space-sign.ai/industries/accounting-and-tax',
            'de': 'https://space-sign.ai/de/industries/accounting-and-tax',
            'ja': 'https://space-sign.ai/ja-jp/industries/accounting-and-tax',
            'zh': 'https://space-sign.ai/chinese/industries/accounting-and-tax',
            'x-default': 'https://space-sign.ai/industries/accounting-and-tax',
        },
    },
  title: 'AI 电子签名会计和税务 | SpaceSign',
  description: '使用 SpaceSign 简化会计和税务工作流程。通过 AI 驱动的自动化、分析和完全合规，安全地发送、签署和管理文件。',
};

export default function AccountingTaxPage() {
  return <AccountingTax />;
}
