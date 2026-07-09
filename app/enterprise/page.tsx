import EnterprisePage from "@/components/EnterprisePage";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise Solutions | Space Sign',
  description: 'Fully customized e-signature and document management solutions for large organizations with complex compliance needs. Dedicated support, advanced integrations, and enterprise-grade security.',
  alternates: {
        canonical: '/enterprise',
        languages: {
            'en': 'https://space-sign.ai/enterprise',
            'de': 'https://space-sign.ai/de/enterprise',
            'ja': 'https://space-sign.ai/ja-jp/enterprise',
            'zh': 'https://space-sign.ai/chinese/enterprise',
            'x-default': 'https://space-sign.ai/enterprise',
        },
    },
};

export default function Enterprise() {
  return (
    <EnglishWrapper>
      <EnterprisePage />
    </EnglishWrapper>
  );
}