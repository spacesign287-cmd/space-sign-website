import type { Metadata } from "next";
import Cookies from "@/components/chinese/cookies";

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/termspolicy/cookies',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/cookies',
            'de': 'https://space-sign.ai/de/termspolicy/cookies',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/cookies',
            'zh': 'https://space-sign.ai/chinese/termspolicy/cookies',
            'x-default': 'https://space-sign.ai/termspolicy/cookies',
        },
    },
  title: "Cookie政策 | SPACE‑SIGN",
  description: "了解SPACE‑SIGN如何使用Cookie和类似技术来提供安全的签名体验和个性化工作流程。管理您的Cookie偏好。",
  openGraph: {
    title: "Cookie政策 | SPACE‑SIGN",
    description: "了解SPACE‑SIGN如何使用Cookie和类似技术来提供安全的签名体验和个性化工作流程。管理您的Cookie偏好。",
    url: "https://space-sign.ai/chinese/termspolicy/cookies",
    siteName: "SPACE‑SIGN",
    locale: "zh_CN",
    type: "website",
  },
};

export default function CookiesPage() {
  return <Cookies />;
}
