import ChineseAboutUs from "@/components/chinese/aboutUs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '关于我们 | Space Sign',
    description: '了解更多关于 Space Sign 的信息，我们的使命、价值观以及致力于提供顶级电子签名解决方案的团队。',
    alternates: {
        canonical: '/chinese/aboutus',
    },
};
export default function ChineseAboutUsPage() {
    return (
        <main className="min-h-screen grid-pattern-bg">
            <ChineseAboutUs />
        </main>
    );
}
