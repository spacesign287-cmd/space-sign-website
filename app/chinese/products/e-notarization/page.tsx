import type { Metadata } from 'next';
import ENotarization from '@/components/chinese/eNotarization';

export const metadata: Metadata = {
  title: '电子公证 | Space Sign',
  description: '探索Space Sign的电子公证服务，为您的重要文档提供安全和具有法律约束力的远程公证。',
  alternates: {
    canonical: '/chinese/products/e-notarization',
  },
};

export default function ChineseENotarizationPage() {
  return <ENotarization />;
}
