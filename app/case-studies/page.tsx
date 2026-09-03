import CaseStudyListing from "@/components/CaseStudyListing";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Case Studies | Space Sign - Real Customer Results with AI-Powered E-Signatures',
    description: 'See how organizations in construction, healthcare, and legal industries achieve measurable outcomes with SpaceSign — 74% faster approvals, 100% HIPAA compliance, 82% faster contract review.',
    keywords: [
        'SpaceSign case studies',
        'e-signature customer results',
        'AI document analysis ROI',
        'construction e-signature case study',
        'healthcare HIPAA compliance case study',
        'legal contract review AI case study',
        'document automation measurable results',
    ],
    alternates: {
        canonical: '/case-studies',
        languages: {
            'en': 'https://space-sign.ai/case-studies',
            'x-default': 'https://space-sign.ai/case-studies',
        },
    },
    openGraph: {
        title: 'Space Sign Case Studies - Real Customer Results',
        description: 'See how organizations achieve measurable outcomes with SpaceSign\'s AI-powered document intelligence and e-signature platform.',
        type: 'website',
    },
};

export default function CaseStudiesPage() {
    return (
        <EnglishWrapper>
            <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                <CaseStudyListing />
            </main>
        </EnglishWrapper>
    );
}
