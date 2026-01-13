import Cookies from "@/components/cookies";
import EnglishWrapper from '@/components/EnglishWrapper';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Cookie Policy | Space Sign',
  description: 'Learn about Space Sign's cookie policy, detailing how we use cookies to enhance your experience and protect your privacy.',
  alternates: {
    canonical: '/termspolicy/cookies',
  },
};

export default function CookiesPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Cookies />
      </main>
    </EnglishWrapper>
  );
}