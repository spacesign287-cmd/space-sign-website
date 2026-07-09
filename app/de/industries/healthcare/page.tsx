import Healthcare from '@/components/german/Healthcare';

export const metadata = {
    alternates: {
        canonical: '/de/industries/healthcare',
        languages: {
            'en': 'https://space-sign.ai/industries/healthcare',
            'de': 'https://space-sign.ai/de/industries/healthcare',
            'ja': 'https://space-sign.ai/ja-jp/industries/healthcare',
            'zh': 'https://space-sign.ai/chinese/industries/healthcare',
            'x-default': 'https://space-sign.ai/industries/healthcare',
        },
    },
    title: 'Gesundheitswesen | Space Sign',
    description: 'HIPAA-konforme E-Signatur-Lösungen für das Gesundheitswesen. Patientenformulare, Einwilligungen und medizinische Dokumente sicher verwalten.',
};

export default function GermanHealthcarePage() {
    return <Healthcare />;
}
