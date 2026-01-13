import { Brain, Cloud, FileText, Globe, Lock, Share2, Sparkles, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Blitzschnelle E-Signatur',
      description:
        'Senden oder empfangen Sie E-Verträge sofort, mit unübertroffener Geschwindigkeit und zuverlässiger, nahezu latenzfreier Verarbeitung.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Cloud,
      title: 'Flexible Bereitstellungsoptionen',
      description:
        'Wählen Sie Ihr Setup für maximale Kontrolle. Self-Hosting aus unserem Open-Source-Repository oder nutzen Sie unsere vollständig verwaltete Cloud-Lösung.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Sparkles,
      title: 'Schönes & intuitives Design',
      description:
        'Wir glauben, dass das Signieren von Dokumenten nahtlos und elegant sein sollte. Unsere Plattform ist wunderschön gestaltet mit Fokus auf jedes Benutzererlebnis-Detail.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Brain,
      title: 'Intelligente Workflow-Automatisierung',
      description:
        'Unsere Dokumentvorlagen sind mit intelligenten Regeln und Logik ausgestattet, die Ihren Vertragsworkflow optimieren und Zeit sowie Geld sparen.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Share2,
      title: 'Mühelose sichere Dokumentenfreigabe',
      description:
        'Generieren Sie schnell einen personalisierten, sicheren Link, um Ihre Dokumente mit Kunden, Partnern oder anderen sofort zu teilen.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: Lock,
      title: 'Bankengrad-Verschlüsselung & Datenschutz',
      description:
        'Ihre Dokumente sind mit militärischer Verschlüsselung geschützt. Wir priorisieren Ihre Privatsphäre mit Zero-Knowledge-Architektur und sicherer Speicherung.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
    {
      icon: Globe,
      title: 'Globale Compliance & Sicherheit',
      description:
        'Seien Sie beruhigt, dass Ihre signierten Dokumente wichtige internationale und regionale Compliance-Standards für rechtliche Gültigkeit und Sicherheit erfüllen.',
      gradient: 'from-purple-50 to-purple-100/50',
      borderColor: 'border-purple-200/60',
      iconColor: 'text-purple-600',
      hoverBg: 'hover:bg-purple-50/50',
    },
    {
      icon: FileText,
      title: 'Zentrales Dokumentenmanagement',
      description:
        'Behalten Sie den Überblick über jedes Dokument, jede Version und jeden Signaturverlauf an einem Ort mit leistungsstarken Such- und Organisationstools.',
      gradient: 'from-blue-50 to-blue-100/50',
      borderColor: 'border-blue-200/60',
      iconColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50/50',
    },
  ];

  return (
    <section
      id="features"
      className="relative py-12 md:py-20"
    >
      {/* Background gradient effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(140,69,255,0.03),transparent_50%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Header - SEO Optimized with H1/H2 and descriptive text */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
            Warum ist{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Space Sign
            </span>{' '}
            die Zukunft der E-Signatur?
          </h2>
          <p className="text-lg text-gray-600 sm:text-xl">
            Entdecken Sie die leistungsstarken Funktionen, die Space Sign zur flexibelsten, sichersten und
            schnellsten elektronischen Signaturplattform für moderne Unternehmen machen.
          </p>
        </div>

        {/* Features Grid - 4 columns on large screens */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm ${feature.borderColor} bg-gradient-to-br ${feature.gradient} ${feature.hoverBg} transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg`}
              >
                {/* Decorative gradient orb */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>

                <div className="relative">
                  <div
                    className={`${feature.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2} />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-gray-900">{feature.title}</h3>

                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
