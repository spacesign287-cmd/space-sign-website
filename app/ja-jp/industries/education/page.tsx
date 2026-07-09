import Education from '@/components/chinese/Education';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/education',
        languages: {
            'en': 'https://space-sign.ai/industries/education',
            'de': 'https://space-sign.ai/de/industries/education',
            'ja': 'https://space-sign.ai/ja-jp/industries/education',
            'zh': 'https://space-sign.ai/chinese/industries/education',
            'x-default': 'https://space-sign.ai/industries/education',
        },
    },
    title: '教育機関の書類作業を加速 | SpaceSign',
    description: '学校、大学、教育機関向けの電子署名ソリューション。入学書類、同意書、契約を効率化。',
};

export default function JapaneseEducationPage() {
    return <Education />;
}
