import DemoRequest from '@/components/DemoRequestForm';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Demo | Space Sign',
  description:
    'Schedule a personalized demo of Space Sign to see our e-signature platform in action. See how we can streamline your document workflows.',
  alternates: {
        canonical: '/request-a-demo',
        languages: {
            'en': 'https://space-sign.ai/request-a-demo',
            'de': 'https://space-sign.ai/de/request-a-demo',
            'ja': 'https://space-sign.ai/ja-jp/request-a-demo',
            'zh': 'https://space-sign.ai/chinese/request-a-demo',
            'x-default': 'https://space-sign.ai/request-a-demo',
        },
    },
};

export default function RequestDemoPage() {
  return (
    <EnglishWrapper>
      {/* We use grid-pattern-bg just like your homepage and pricing page */}
      <main className="min-h-screen grid-pattern-bg">
        <DemoRequest />
      </main>
    </EnglishWrapper>
  );
}