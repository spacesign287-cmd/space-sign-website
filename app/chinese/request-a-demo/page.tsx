import ChineseDemoRequest from '@/components/chinese/DemoRequestForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/request-a-demo',
        languages: {
            'en': 'https://space-sign.ai/request-a-demo',
            'de': 'https://space-sign.ai/de/request-a-demo',
            'ja': 'https://space-sign.ai/ja-jp/request-a-demo',
            'zh': 'https://space-sign.ai/chinese/request-a-demo',
            'x-default': 'https://space-sign.ai/request-a-demo',
        },
    },
  title: '预约演示 | Space Sign',
  description:
    '预约 Space Sign 的个性化演示，亲眼见证我们的电子签名平台。了解我们如何简化您的文档工作流程。',
  };

export default function ChineseRequestDemoPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <ChineseDemoRequest />
    </main>
  );
}
