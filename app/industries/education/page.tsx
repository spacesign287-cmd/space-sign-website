import Education from '@/components/Education';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Education | SpaceSign',
  description:
    "Transform education with SpaceSign's AI-powered document signing. Automate data extraction, approvals, and compliance for students, staff, and administration.",
  alternates: {
    canonical: '/industries/education',
  },
};

export default function EducationPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <Education/>
    </main>
  );
}
