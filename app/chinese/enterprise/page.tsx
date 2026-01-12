import type { Metadata } from 'next';
import EnterprisePage from '@/components/chinese/EnterprisePage';

export const metadata: Metadata = {
  title: '企业解决方案 | Space Sign',
  description: '为具有复杂合规需求的大型组织提供完全定制的电子签名和文档管理解决方案。专属支持、高级集成和企业级安全性。',
  alternates: {
    canonical: '/chinese/enterprise',
  },
};

export default function ChineseEnterprisePage() {
  return <EnterprisePage />;
}
