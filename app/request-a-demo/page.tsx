import DemoRequest from '@/components/DemoRequestForm';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Demo | Space Sign',
  description:
    'Schedule a personalized demo of Space Sign to see our e-signature platform in action. See how we can streamline your document workflows.',
  alternates: {
    canonical: '/request-a-demo',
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