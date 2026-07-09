import Education from '@/components/german/Education';

export const metadata = {
    alternates: {
        canonical: '/de/industries/education',
        languages: {
            'en': 'https://space-sign.ai/industries/education',
            'de': 'https://space-sign.ai/de/industries/education',
            'ja': 'https://space-sign.ai/ja-jp/industries/education',
            'zh': 'https://space-sign.ai/chinese/industries/education',
            'x-default': 'https://space-sign.ai/industries/education',
        },
    },
    title: 'Bildung | Space Sign',
    description: 'E-Signatur-Lösungen für Bildungseinrichtungen. Einschreibungen, Genehmigungen und Verwaltungsdokumente optimieren.',
};

export default function GermanEducationPage() {
    return <Education />;
}
