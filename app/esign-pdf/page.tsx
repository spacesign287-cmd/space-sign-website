import ESignPdf from '@/components/ESignPdf';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'E-Sign PDF Online: Free & Legally Binding | SpaceSign',
  description: 'Sign PDF documents legally and securely in seconds. Upload any PDF, add your signature with a click, and download the signed file. Free to start.',
  keywords: 'esign pdf, sign pdf online, electronic signature pdf, pdf signing tool, digital signature pdf',
  alternates: {
    canonical: '/esign-pdf',
    languages: {
      'en': 'https://space-sign.ai/esign-pdf',
      'de': 'https://space-sign.ai/de/esign-pdf',
      'ja': 'https://space-sign.ai/ja-jp/esign-pdf',
      'zh': 'https://space-sign.ai/chinese/esign-pdf',
      'x-default': 'https://space-sign.ai/esign-pdf',
    },
  },
};

export default function ESignPdfPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ESignPdf />
      </main>
    </EnglishWrapper>
  );
}
