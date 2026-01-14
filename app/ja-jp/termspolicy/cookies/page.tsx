import type { Metadata } from "next";
import Cookies from "@/components/chinese/cookies";

export const metadata: Metadata = {
    title: "Cookieポリシー | SPACE‑SIGN",
    description: "SPACE‑SIGNのCookieポリシーをお読みください。ウェブサイトでのCookieの使用方法についてご確認ください。",
    alternates: {
        canonical: "/ja-jp/termspolicy/cookies",
    },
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
