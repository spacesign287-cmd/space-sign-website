import type { Metadata } from "next";
import PrivacyPolicy from "@/components/chinese/PrivacyPolicy";

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/termspolicy/privacypolicy',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/privacypolicy',
            'de': 'https://space-sign.ai/de/termspolicy/privacypolicy',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/privacypolicy',
            'zh': 'https://space-sign.ai/chinese/termspolicy/privacypolicy',
            'x-default': 'https://space-sign.ai/termspolicy/privacypolicy',
        },
    },
    title: "プライバシーポリシー | SPACE‑SIGN",
    description: "SPACE‑SIGNのプライバシーポリシーをお読みください。お客様のデータの収集、使用、保護方法についてご確認ください。",
    openGraph: {
        title: "プライバシーポリシー | SPACE‑SIGN",
        description: "SPACE‑SIGNのプライバシーポリシーをお読みください。お客様のデータの収集、使用、保護方法についてご確認ください。",
        url: "https://space-sign.ai/ja-jp/termspolicy/privacypolicy",
        siteName: "SPACE‑SIGN",
        locale: "ja_JP",
        type: "website",
    },
};

export default function JapanesePrivacyPolicyPage() {
    return <PrivacyPolicy />;
}
