import type { Metadata } from "next";
import TermsAndConditions from "@/components/chinese/TermsAndConditions";

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/termspolicy/terms',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/terms',
            'de': 'https://space-sign.ai/de/termspolicy/terms',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/terms',
            'zh': 'https://space-sign.ai/chinese/termspolicy/terms',
            'x-default': 'https://space-sign.ai/termspolicy/terms',
        },
    },
  title: "服务条款 | SPACE‑SIGN",
  description: "阅读SPACE‑SIGN的服务条款。了解您在使用我们的电子签名和智能协议管理平台时的权利和责任。",
  openGraph: {
    title: "服务条款 | SPACE‑SIGN",
    description: "阅读SPACE‑SIGN的服务条款。了解您在使用我们的电子签名和智能协议管理平台时的权利和责任。",
    url: "https://space-sign.ai/chinese/termspolicy/terms",
    siteName: "SPACE‑SIGN",
    locale: "zh_CN",
    type: "website",
  },
};

export default function TermsPage() {
  return <TermsAndConditions />;
}
