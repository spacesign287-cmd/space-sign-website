import ChineseAboutUs from "@/components/chinese/aboutUs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/chinese/aboutus',
        languages: {
            'en': 'https://space-sign.ai/aboutus',
            'de': 'https://space-sign.ai/de/aboutus',
            'ja': 'https://space-sign.ai/ja-jp/aboutus',
            'zh': 'https://space-sign.ai/chinese/aboutus',
            'x-default': 'https://space-sign.ai/aboutus',
        },
    },
    title: '关于我们 | Space Sign',
    description: '了解更多关于 Space Sign 的信息，我们的使命、价值观以及致力于提供顶级电子签名解决方案的团队。',
    };
export default function ChineseAboutUsPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <ChineseAboutUs />
        </main>
    );
}
