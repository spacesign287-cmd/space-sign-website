import Legal from '@/components/chinese/Legal';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/legal',
        languages: {
            'en': 'https://space-sign.ai/industries/legal',
            'de': 'https://space-sign.ai/de/industries/legal',
            'ja': 'https://space-sign.ai/ja-jp/industries/legal',
            'zh': 'https://space-sign.ai/chinese/industries/legal',
            'x-default': 'https://space-sign.ai/industries/legal',
        },
    },
    title: '法務部門をデジタル契約で強化 | SpaceSign',
    description: '法律事務所と法務部門向けの電子署名ソリューション。契約、NDA、法的文書を効率的に管理。',
};

export default function JapaneseLegalPage() {
    return <Legal />;
}
