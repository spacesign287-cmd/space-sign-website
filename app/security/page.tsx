import Security from "@/components/Security";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Security at Space Sign — Trust Center",
  description: "Learn about infrastructure security, encryption standards, account protection, and backups at Space Sign.",
  keywords: "security, infrastructure, encryption, mfa, disaster recovery, cloud security",
  openGraph: {
    title: "Security at Space Sign — Trust Center",
    description: "Learn about infrastructure security, encryption standards, account protection, and backups.",
    type: "article",
    url: "/security",
  },
  alternates: {
        canonical: '/security',
        languages: {
            'en': 'https://space-sign.ai/security',
            'de': 'https://space-sign.ai/de/security',
            'ja': 'https://space-sign.ai/ja-jp/security',
            'zh': 'https://space-sign.ai/chinese/security',
            'x-default': 'https://space-sign.ai/security',
        },
    },
};

export default function SecurityPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Security />
      </main>
    </EnglishWrapper>
  );
}
