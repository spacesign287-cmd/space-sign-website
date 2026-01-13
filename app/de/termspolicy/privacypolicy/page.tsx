import PrivacyPolicy from '@/components/chinese/PrivacyPolicy';

export const metadata = {
    title: 'Datenschutzerklärung | Space Sign',
    description: 'Lesen Sie die Datenschutzerklärung für die Space Sign E-Signatur-Plattform. DSGVO-konform.',
};

export default function GermanPrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-white">
            <PrivacyPolicy />
        </main>
    );
}
