import type { Metadata } from 'next';
import ENotarization from '@/components/chinese/eNotarization';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/products/e-notarization',
        languages: {
            'en': 'https://space-sign.ai/online-notary-services',
            'de': 'https://space-sign.ai/de/online-notar-dienste',
            'ja': 'https://space-sign.ai/ja-jp/products/e-notarization',
            'zh': 'https://space-sign.ai/chinese/products/e-notarization',
            'x-default': 'https://space-sign.ai/online-notary-services',
        },
    },
  title: '电子公证 | Space Sign',
  description: '探索Space Sign的电子公证服务，为您的重要文档提供安全和具有法律约束力的远程公证。',
  };

export default function ChineseENotarizationPage() {
  return <ENotarization />;
}
