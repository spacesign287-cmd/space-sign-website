import ChineseESignature from '@/components/chinese/eSignature';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/products/e-signature',
        languages: {
            'en': 'https://space-sign.ai/electronic-signature-software',
            'de': 'https://space-sign.ai/de/elektronische-signatur-software',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/electronic-signature-software',
        },
    },
  title: '电子签名和PDF签署工具 | SpaceSign',
  description: '使用我们的手写签名生成器在线创建数字签名。绘制签名，安全地在线签署PDF。为企业提供合法的电子签名解决方案。',
  keywords: '手写签名生成器, 绘制签名, 在线签署pdf, 电子签名, 数字签名制作器',
  };

export default function ChineseESignaturePage() {
  return <ChineseESignature />;
}
