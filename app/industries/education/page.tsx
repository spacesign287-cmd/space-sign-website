import Education from '@/components/Education';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Education | SpaceSign',
  description:
    "Transform education with SpaceSign's AI-powered document signing. Automate data extraction, approvals, and compliance for students, staff, and administration.",
  alternates: {
        canonical: '/industries/education',
        languages: {
            'en': 'https://space-sign.ai/industries/education',
            'de': 'https://space-sign.ai/de/industries/education',
            'ja': 'https://space-sign.ai/ja-jp/industries/education',
            'zh': 'https://space-sign.ai/chinese/industries/education',
            'x-default': 'https://space-sign.ai/industries/education',
        },
    },
};

export default function EducationPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Education/>
      </main>
    </EnglishWrapper>
  );
}
