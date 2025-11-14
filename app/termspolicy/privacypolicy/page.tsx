
import PrivacyPolicy from "@/components/PrivacyPolicy";
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Privacy Policy | Space Sign',
  description: 'Read the Privacy Policy for Space Sign to understand how we collect, use, and protect your information.',
  alternates: {
    canonical: '/termspolicy/privacy-policy',
}
}
export default function TermsPage() {


  return (
    <main className="min-h-screen grid-pattern-bg">
        <PrivacyPolicy />
    </main>
  );
}
