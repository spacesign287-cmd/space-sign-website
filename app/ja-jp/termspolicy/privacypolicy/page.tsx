import type { Metadata } from "next";
import PrivacyPolicy from "@/components/chinese/PrivacyPolicy";

export const metadata: Metadata = {
    title: "プライバシーポリシー | SPACE‑SIGN",
    description: "SPACE‑SIGNのプライバシーポリシーをお読みください。お客様のデータの収集、使用、保護方法についてご確認ください。",
    alternates: {
        canonical: "/ja-jp/termspolicy/privacypolicy",
    },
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
