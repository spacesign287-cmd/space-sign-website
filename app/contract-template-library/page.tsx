import ContractTemplateLibrary from "@/components/ContractTemplateLibrary";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contract Template Library — Space Sign",
  description: "Browse free contract templates, NDAs, and service agreements ready for secure digital signing.",
  keywords: "contract templates, free NDA template, service agreements, employment offers, contract library",
  openGraph: {
    title: "Contract Template Library — Space Sign",
    description: "Browse free contract templates, NDAs, and service agreements ready for digital signing.",
    type: "article",
    url: "/contract-template-library",
  },
  alternates: {
        canonical: '/contract-template-library',
        languages: {
            'en': 'https://space-sign.ai/contract-template-library',
            'de': 'https://space-sign.ai/de/contract-template-library',
            'ja': 'https://space-sign.ai/ja-jp/contract-template-library',
            'zh': 'https://space-sign.ai/chinese/contract-template-library',
            'x-default': 'https://space-sign.ai/contract-template-library',
        },
    },
};

export default function TemplateLibraryPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ContractTemplateLibrary />
      </main>
    </EnglishWrapper>
  );
}
