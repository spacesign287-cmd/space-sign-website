import AboutUs from '@/components/german/aboutUs';

export const metadata = {
    alternates: {
        canonical: '/de/aboutus',
        languages: {
            'en': 'https://space-sign.ai/aboutus',
            'de': 'https://space-sign.ai/de/aboutus',
            'ja': 'https://space-sign.ai/ja-jp/aboutus',
            'zh': 'https://space-sign.ai/chinese/aboutus',
            'x-default': 'https://space-sign.ai/aboutus',
        },
    },
    title: 'Über uns | Space Sign',
    description: 'Erfahren Sie mehr über Space Sign, unsere Mission, Vision und das Team hinter der KI-gestützten E-Signatur-Plattform.',
};

export default function GermanAboutUsPage() {
    return <AboutUs />;
}
