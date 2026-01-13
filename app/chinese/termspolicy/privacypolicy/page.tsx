import type { Metadata } from "next";
import PrivacyPolicy from "@/components/chinese/PrivacyPolicy";

export const metadata: Metadata = {
  title: "隐私政策 | SPACE‑SIGN",
  description: "了解SPACE‑SIGN如何收集、使用和保护您的个人信息。我们致力于保护您的隐私和数据安全。",
  alternates: {
    canonical: "https://space-sign.ai/chinese/termspolicy/privacypolicy",
  },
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
