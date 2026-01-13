import TermsAndConditions from '@/components/chinese/TermsAndConditions';

export const metadata = {
    title: 'Nutzungsbedingungen | Space Sign',
    description: 'Lesen Sie die Nutzungsbedingungen für die Space Sign E-Signatur-Plattform.',
};

export default function GermanTermsPage() {
    return (
        <main className="min-h-screen bg-white">
            <TermsAndConditions />
        </main>
    );
}
