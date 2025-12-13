import ESignature from "@/components/eSignature";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'e-Signature Solutions | Handwritten Signature Generator & PDF Signing | Space Sign',
  description: 'Create digital signatures online with our handwritten signature generator. Draw signatures, sign PDFs online securely. Legal e-signature solutions for businesses.',
  keywords: 'handwritten signature generator, draw signature, sign pdf online, electronic signature, digital signature maker',
  alternates: {
    canonical: '/products/e-signature',
  },
};
export default function ESignaturePage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
        <ESignature />
    </main>
  );
}
