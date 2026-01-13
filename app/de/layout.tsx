import type { Metadata } from 'next'
import GermanHeader from '@/components/german/Header'
import GermanFooter from '@/components/german/Footer'

export const metadata: Metadata = {
    title: {
        default: 'Space Sign - Digitale E-Signatur-Plattform | Sichere elektronische Signaturen',
        template: '%s | Space Sign Deutsch'
    },
    description: 'Space Sign ist eine KI-gestützte Vertragsanalyse- und E-Signatur-Plattform. Risiken erkennen, Klauseleinblicke gewinnen und sicher signieren in einem Arbeitsbereich.',
    keywords: [
        'Elektronische Signatur',
        'Digitale Unterschrift',
        'Online-Signatur',
        'Dokumentensignierung',
        'Vertragssignierung',
        'Space Sign',
        'Sichere Signatur',
        'E-Signatur-Plattform',
        'Elektronische Unterschrift Software',
        'Papierloses Signieren',
        'Remote-Signierung',
        'Rechtsgültige Signatur',
    ],
    openGraph: {
        type: 'website',
        locale: 'de_DE',
        url: 'https://space-sign.ai/de',
        title: 'Space Sign - Digitale E-Signatur-Plattform',
        description: 'Schnelle, sichere und rechtsgültige elektronische Signaturlösungen. Vereinfachen Sie Ihre Dokumenten-Workflows mit Space Sign.',
        siteName: 'Space Sign',
    },
}

export default function GermanLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div lang="de">
            <GermanHeader />
            {children}
            <GermanFooter />
        </div>
    )
}
