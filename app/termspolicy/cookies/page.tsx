import Cookies from "@/components/cookies";
import EnglishWrapper from '@/components/EnglishWrapper';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Cookie Policy | Space Sign',
  description: "Learn about Space Sign's cookie policy, detailing how we use cookies to enhance your experience and protect your privacy.",
  alternates: {
        canonical: '/termspolicy/cookies',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/cookies',
            'de': 'https://space-sign.ai/de/termspolicy/cookies',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/cookies',
            'zh': 'https://space-sign.ai/chinese/termspolicy/cookies',
            'x-default': 'https://space-sign.ai/termspolicy/cookies',
        },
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