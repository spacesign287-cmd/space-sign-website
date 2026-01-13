import ChineseDemoRequest from '@/components/chinese/DemoRequestForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '预约演示 | Space Sign',
  description:
    '预约 Space Sign 的个性化演示，亲眼见证我们的电子签名平台。了解我们如何简化您的文档工作流程。',
  alternates: {
    canonical: '/chinese/request-a-demo',
  },
};

export default function ChineseRequestDemoPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <ChineseDemoRequest />
    </main>
  );
}
