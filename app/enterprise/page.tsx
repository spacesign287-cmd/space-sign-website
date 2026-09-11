import EnterprisePage from "@/components/EnterprisePage";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise E-Signature & AI Contract Solutions | SpaceSign',
  description: 'Enterprise e-signature solution with AI contract analysis, custom integrations, dedicated support, and SOC 2 compliance. Built for organizations with complex document workflows.',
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