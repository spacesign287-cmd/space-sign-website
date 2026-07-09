import type { Metadata } from "next";
import PrivacyPolicy from "@/components/chinese/PrivacyPolicy";

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/termspolicy/privacypolicy',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/privacypolicy',
            'de': 'https://space-sign.ai/de/termspolicy/privacypolicy',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/privacypolicy',
            'zh': 'https://space-sign.ai/chinese/termspolicy/privacypolicy',
            'x-default': 'https://space-sign.ai/termspolicy/privacypolicy',
        },
    },
  title: "隐私政策 | SPACE‑SIGN",
  description: "了解SPACE‑SIGN如何收集、使用和保护您的个人信息。我们致力于保护您的隐私和数据安全。",
  openGraph: {
    title: "隐私政策 | SPACE‑SIGN",
    description: "了解SPACE‑SIGN如何收集、使用和保护您的个人信息。我们致力于保护您的隐私和数据安全。",
    url: "https://space-sign.ai/chinese/termspolicy/privacypolicy",
    siteName: "SPACE‑SIGN",
    locale: "zh_CN",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
