import Hospitality from '@/components/chinese/Hospitality';

export const metadata = {
    alternates: {
        canonical: '/ja-jp/industries/hospitality',
        languages: {
            'en': 'https://space-sign.ai/industries/hospitality',
            'de': 'https://space-sign.ai/de/industries/hospitality',
            'ja': 'https://space-sign.ai/ja-jp/industries/hospitality',
            'zh': 'https://space-sign.ai/chinese/industries/hospitality',
            'x-default': 'https://space-sign.ai/industries/hospitality',
        },
    },
    title: 'ゲスト体験を向上 | SpaceSign',
    description: 'ホテル・ホスピタリティ業界向けの電子署名ソリューション。予約契約、ゲスト登録、ベンダー契約を効率化。',
};

export default function JapaneseHospitalityPage() {
    return <Hospitality />;
}
