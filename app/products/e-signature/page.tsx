import ESignature from "@/components/eSignature";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'eSignature and PDF Signing Tool | SpaceSign',
  description: 'Create digital signatures online with our handwritten signature generator. Draw signatures, sign PDFs online securely. Legal e-signature solutions for businesses.',
  keywords: 'handwritten signature generator, draw signature, sign pdf online, electronic signature, digital signature maker',
  alternates: {
    canonical: '/products/e-signature',
  },
};
export default function ESignaturePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <ESignature />
      </main>
    </EnglishWrapper>
  );
}
