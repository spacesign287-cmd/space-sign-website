import type { Metadata } from "next";
import Cookies from "@/components/chinese/cookies";

export const metadata: Metadata = {
    alternates: {
        canonical: '/ja-jp/termspolicy/cookies',
        languages: {
            'en': 'https://space-sign.ai/termspolicy/cookies',
            'de': 'https://space-sign.ai/de/termspolicy/cookies',
            'ja': 'https://space-sign.ai/ja-jp/termspolicy/cookies',
            'zh': 'https://space-sign.ai/chinese/termspolicy/cookies',
            'x-default': 'https://space-sign.ai/termspolicy/cookies',
        },
    },
    title: "Cookieポリシー | SPACE‑SIGN",
    description: "SPACE‑SIGNのCookieポリシーをお読みください。ウェブサイトでのCookieの使用方法についてご確認ください。",
    openGraph: {
        title: "Cookieポリシー | SPACE‑SIGN",
        description: "SPACE‑SIGNのCookieポリシーをお読みください。ウェブサイトでのCookieの使用方法についてご確認ください。",
        url: "https://space-sign.ai/ja-jp/termspolicy/cookies",
        siteName: "SPACE‑SIGN",
        locale: "ja_JP",
        type: "website",
    },
};

export default function JapaneseCookiesPage() {
    return <Cookies />;
}
