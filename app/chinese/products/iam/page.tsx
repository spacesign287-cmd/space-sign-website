import type { Metadata } from 'next';
import IntelligentAgreementManagement from '@/components/chinese/intelligentAgreementManagement';

export const metadata: Metadata = {
  title: '智能协议管理 | Space Sign',
  description: '探索Space Sign的智能协议管理解决方案，实现简化的合同生命周期管理和增强的文档工作流程。',
  alternates: {
    canonical: '/chinese/products/iam',
  },
};

export default function ChineseIamPage() {
  return <IntelligentAgreementManagement />;
}
