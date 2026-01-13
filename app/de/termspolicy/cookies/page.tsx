import CookiesPolicy from '@/components/chinese/cookies';

export const metadata = {
    title: 'Cookie-Richtlinie | Space Sign',
    description: 'Erfahren Sie, wie Space Sign Cookies verwendet und wie Sie Ihre Einstellungen verwalten können.',
};

export default function GermanCookiesPage() {
    return (
        <main className="min-h-screen bg-white">
            <CookiesPolicy />
        </main>
    );
}
