import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs DocuSign, Adobe Sign & PandaDoc',
  description:
    'Compare Space Sign with DocuSign, Adobe Sign, and PandaDoc on pricing, AI features, security, and e-notarization.',
  alternates: {
    canonical: '/compare',
    languages: {
      en: 'https://space-sign.ai/compare',
      de: 'https://space-sign.ai/de/vs',
      ja: 'https://space-sign.ai/ja-jp/vs',
      zh: 'https://space-sign.ai/chinese/vs',
      'x-default': 'https://space-sign.ai/compare',
    },
  },
};

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
