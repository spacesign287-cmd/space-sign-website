import type { Metadata } from 'next';
import IntelligentAgreementManagement from '@/components/chinese/intelligentAgreementManagement';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/products/iam',
        languages: {
            'en': 'https://space-sign.ai/products/iam',
            'de': 'https://space-sign.ai/de/products/iam',
            'ja': 'https://space-sign.ai/ja-jp/products/iam',
            'zh': 'https://space-sign.ai/chinese/products/iam',
            'x-default': 'https://space-sign.ai/products/iam',
        },
    },
  title: '智能协议管理 | Space Sign',
  description: '探索Space Sign的智能协议管理解决方案，实现简化的合同生命周期管理和增强的文档工作流程。',
  };

export default function ChineseIamPage() {
  return <IntelligentAgreementManagement />;
}
