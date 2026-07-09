import Construction from '@/components/chinese/ConstructionSection';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/construction',
        languages: {
            'en': 'https://space-sign.ai/industries/construction',
            'de': 'https://space-sign.ai/de/industries/construction',
            'ja': 'https://space-sign.ai/ja-jp/industries/construction',
            'zh': 'https://space-sign.ai/chinese/industries/construction',
            'x-default': 'https://space-sign.ai/industries/construction',
        },
    },
    title: '建設業の契約ワークフローを変革 | SpaceSign',
    description: '建設業向けのデジタル契約ソリューション。変更注文、下請契約、安全文書をSpace Signで効率化。',
};

export default function JapaneseConstructionPage() {
    return <Construction />;
}
