import {
  Bell,
  FolderOpen,
  GitBranch,
  Keyboard,
  Pen,
  Scale,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';

export default function IntegrationSignature() {
  const cardGradient = 'from-indigo-50/80 to-purple-50/60';
  const cardBorder = 'border-purple-200/60';
  const iconAccent = 'text-purple-600';

  const integrations = [
    {
      icon: FolderOpen,
      title: 'Dokumentenmanagement',
      description:
        'Speichert finalisierte E-Verträge automatisch in Ihren bestehenden Dokumentenmanagementsystemen.',
      iconColor: iconAccent,
    },
    {
      icon: TrendingUp,
      title: 'Projekt- & Statusaktualisierungen',
      description:
        'Aktualisiert Projektzeitleisten, löst Meilensteine aus und verfolgt Vertragsabschlussraten automatisch.',
      iconColor: iconAccent,
    },
    {
      icon: GitBranch,
      title: 'Individuelle Genehmigungsworkflows',
      description:
        'Löst sequentielle oder parallele Genehmigungsprozesse aus, sobald ein Dokument signiert wird.',
      iconColor: iconAccent,
    },
    {
      icon: Users,
      title: 'CRM- & Buchhaltungssynchronisation',
      description:
        'Synchronisiert signierte Vereinbarungen direkt mit Ihrem CRM- und Finanz-/Buchhaltungssystemen (z.B. Salesforce, QuickBooks).',
      iconColor: iconAccent,
    },
    {
      icon: Scale,
      title: 'Umfassende Audit-Trails',
      description:
        'Erstellt einen unveränderlichen, rechtlich konformen Audit-Trail-Datensatz für jede Dokument- und Signaturaktio.',
      iconColor: iconAccent,
    },
    {
      icon: Bell,
      title: 'Stakeholder-Benachrichtigungen',
      description:
        'Sofortige Echtzeit-Benachrichtigungen für relevante Parteien, wenn Dokumente gesendet, angesehen oder abgeschlossen werden.',
      iconColor: iconAccent,
    },
  ];

  const signatureMethods = [
    {
      icon: Keyboard,
      title: 'Eintippen (gestylt)',
      features: [
        'Wählen Sie aus professionellen, verifizierten Signaturschriften',
        'Passen Sie Stil, Größe und Farbe für Ihr Branding an',
        'Perfekt für maximale Konsistenz und Lesbarkeit',
      ],
    },
    {
      icon: Pen,
      title: 'Zeichnen (dynamisch)',
      features: [
        'Nutzen Sie Ihre Maus, Ihr Touchpad oder Touchscreen-Eingabe',
        'Erfasst die einzigartigen biometrischen Daten Ihrer Handbewegung',
        'Bietet eine natürliche, personalisierte handschriftliche Signatur',
      ],
    },
    {
      icon: Upload,
      title: 'Hochladen (vorhanden)',
      features: [
        'Scannen Sie Ihre traditionelle, nasse Tintensignatur',
        'Laden Sie eine Bilddatei hoch (PNG, JPG)',
        'Nutzen Sie Ihre bestehende Signatur-Identität sofort',
      ],
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Automatic Integration Section */}
        <div className="mb-20">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
              Alles verbinden:{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Automatische E-Signatur-Integration
              </span>
            </h2>
            <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
              Space Sign verwaltet nicht nur Signaturen; es automatisiert Ihren gesamten Workflow und verbindet die Dokumentenvervollständigung direkt mit Ihren Geschäftsprozessen – von Finanzen bis Projektmanagement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-xl bg-gradient-to-br p-6 ${cardGradient} border ${cardBorder} transition-all duration-300 hover:-translate-y-1 hover:border-purple-300/80 hover:shadow-lg`}
                >
                  {/* Decorative gradient orb */}
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-indigo-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

                  <div className="relative">
                    <div
                      className={`${integration.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-8 w-8" strokeWidth={2} />
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {integration.title}
                    </h3>

                    <p className="text-sm text-gray-600">{integration.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Digital Signature Section */}
        <div>
          <div className="mx-auto mb-8 max-w-5xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
              Ihre Signatur, Ihr Weg
            </h2>
            <h3 className="mb-6 text-xl font-semibold text-purple-600 sm:text-2xl">
              Erstellen Sie eine einzigartige, rechtlich konforme digitale Identität in Sekunden.
            </h3>
            <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg">
              Space Sign bietet drei nahtlose Methoden, um eine elektronische Version Ihrer Signatur zu erstellen, die professionell aussieht und einzigartig Ihnen gehört.
            </p>
          </div>

          {/* Signature Methods */}
          <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {signatureMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div key={index} className="group relative">
                  {/* Arrow connector for desktop */}
                  {index < signatureMethods.length - 1 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 translate-x-full transform md:block">
                      <div className="h-0.5 w-8 bg-gradient-to-r from-purple-400 to-indigo-500"></div>
                      <div className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 translate-x-1 transform border-b-4 border-l-4 border-t-4 border-b-transparent border-l-indigo-500 border-t-transparent"></div>
                    </div>
                  )}

                  <div
                    className={`h-full rounded-xl border ${cardBorder} bg-gradient-to-br p-8 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300/80 hover:shadow-lg ${cardGradient}`}
                  >
                    <div className="mb-4 flex flex-col items-center text-center">
                      <div className="mb-3 rounded-lg bg-purple-100 p-3 transition-colors duration-300 group-hover:bg-purple-200">
                        <Icon className="h-8 w-8 text-purple-600" strokeWidth={2} />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">{method.title}</h4>
                    </div>

                    <ul className="space-y-3 text-left">
                      {method.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <span className="mr-2 mt-1 text-purple-600">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Info Box */}
          <div className="mx-auto max-w-3xl rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50/80 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-purple-600">
                  <div className="h-2 w-2 rounded-full bg-purple-600"></div>
                </div>
              </div>
              <div>
                <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                  <span>Rechtlich bindende Funktion:</span>
                </h4>
                <p className="text-sm text-gray-600 sm:text-base">
                  Alle Signaturmethoden sind kryptographisch mit dem Dokument und dem Benutzer verknüpft, wodurch sie rechtlich bindend und nicht abstreitbar in wichtigen Rechtsordnungen sind (ESIGN, eIDAS).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
