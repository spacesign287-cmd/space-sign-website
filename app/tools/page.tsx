import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import FreeToolsPage from '@/components/FreeTool';


export const metadata: Metadata = {
    title: 'Free E-Signature Tools & Contract Calculators | SpaceSign',
    description: 'SpaceSign free e-signature tools: contract ROI calculator, compliance checker, document security scanner, and workflow benchmark. Built for legal and business teams.',
    keywords: [
        'e-signature tools',
        'contract calculator',
        'document security checker',
        'compliance tool',
        'signature generator',
        'contract ROI calculator'
    ],
    alternates: {
        canonical: 'https://space-sign.ai/tools',
        languages: {
            'en': 'https://space-sign.ai/tools',
            'x-default': 'https://space-sign.ai/tools',
        },
    },
};

export default function ToolsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
       <FreeToolsPage/>
      </main>
    </EnglishWrapper>
  );
}
