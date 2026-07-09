import type { Metadata } from "next";
import TermsAndConditions from "@/components/chinese/TermsAndConditions";

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/termspolicy/terms',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/terms',
            'de': 'https://space-sign.ai/de/termspolicy/terms',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/terms',
            'zh': 'https://space-sign.ai/chinese/termspolicy/terms',
            'x-default': 'https://space-sign.ai/termspolicy/terms',
        },
    },
    title: "利用規約 | SPACE‑SIGN",
    description: "SPACE‑SIGNの利用規約をお読みください。電子署名およびインテリジェント契約管理プラットフォームをご利用いただく際の権利と責任についてご確認ください。",
    openGraph: {
        title: "利用規約 | SPACE‑SIGN",
        description: "SPACE‑SIGNの利用規約をお読みください。電子署名およびインテリジェント契約管理プラットフォームをご利用いただく際の権利と責任についてご確認ください。",
        url: "https://space-sign.ai/ja-jp/termspolicy/terms",
        siteName: "SPACE‑SIGN",
        locale: "ja_JP",
        type: "website",
    },
};

export default function JapaneseTermsPage() {
    return <TermsAndConditions />;
}
