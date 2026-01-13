'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Video,
  Lock,
  CheckCircle,
  FileText,
  Users,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';
import AILayerShowcase from '@/components/german/AILayerShowcase';

export default function GermanENotarization() {
  const features = [
    {
      icon: Video,
      title: 'Fernnotarisierungssitzungen',
      description:
        'Sichere Live-Notarisierungen über Echtzeit-Audio/Video mit aufgezeichneten Beweisen für vollständige rechtliche Compliance.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Shield,
      title: 'Fälschungssichere Aufzeichnungen',
      description:
        'Jede Notarisierung enthält kryptografische Siegel und Prüfprotokol le, sodass Dokumente nachweislich unverändert bleiben.',
      color: 'from-slate-700 to-blue-700',
    },
    {
      icon: Lock,
      title: 'Identitätsprüfung',
      description:
        'Multi-Faktor-Unterzeichner-Verifizierung (ID-Prüfung, Wissensabfragen, biometrische Optionen) zur Erfüllung jurisdiktionaler Regeln.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Zap,
      title: 'Automatisierte Notarisierungs-Workflows',
      description:
        'Leiten Sie Dokumente an Notare weiter, planen Sie Sitzungen und versenden Sie automatisch abgeschlossene Notarisierungspakete.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const steps = [
    {
      title: 'Planen und Verifizieren',
      desc: 'Wählen Sie eine Sitzungszeit und verifizieren Sie die Identität des Unterzeichners durch Sicherheitsprüfungen vor Sitzungsbeginn.',
      icon: Clock,
    },
    {
      title: 'Live-Notarisierung',
      desc: 'Nehmen Sie an einer Live-Notarisierungssitzung mit Video, Unterzeichner und Notar teil - inklusive Aufzeichnung und Audit-Trail.',
      icon: Video,
    },
    {
      title: 'Siegeln und Zustellen',
      desc: 'Dokumente werden versiegelt, mit einem Zeitstempel versehen und an alle Parteien zugestellt. Speicherung in sicherem Tresor oder Export.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* Hero-Bereich */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Video className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                  SpaceSign E-Notarisierung
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Dokumente per Fernzugriff notarisieren - sicher, konform und einfach
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Ersetzen Sie langsame persönliche Notarisierungen durch ein rechtskonforme Remote-Erfahrung. Identität verifizieren, Sitzungen aufzeichnen und fälschungssichere Dokumente zustellen - alles auf einer Plattform.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  <Sparkles className="h-4 w-4" />
                  Kostenlos starten
                </Link>
                <Link
                  href="/de/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Preise ansehen
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <Image
                src="/images/e-notarization-hero.png"
                alt="E-Notarisierungs-Interface"
                width={600}
                height={450}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Warum SpaceSign E-Notarisierung wählen?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Sicher, konform und schnell - kein Besuch beim Notar erforderlich.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Notarisierung in drei Schritten
            </h2>
            <p className="text-lg text-gray-600">
              Schnell, einfach und rechtlich bindend.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-indigo-100 mb-4">
                  <step.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Showcase */}
      <AILayerShowcase
        title="Intelligente Notarisierungsassistenz"
        description="KI-gestützte Dokumentenanalyse hilft Ihnen, potenzielle Probleme vor der Notarisierung zu erkennen und einen reibungslosen Ablauf zu gewährleisten."
        bullets={[
          'Automatische Erkennung ungewöhnlicher Klauseln in Dokumenten.',
          'Intelligente Erinnerungen für fehlende Unterschriftenfelder.',
          'Echtzeit-Verifizierung der Dokumentenintegrität.',
        ]}
        align="center"
      />

      {/* Integrationen */}
      <Integrations />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-sky-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Bereit für Fernnotarisierung?
          </h2>
          <p className="text-lg text-indigo-100 mb-8">
            Sichere, konforme Notarisierung Ihrer Dokumente - jederzeit und überall.
          </p>
          <Link
            href="https://sign.spaceaiapp.com/signin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-lg font-semibold text-indigo-600 shadow-lg hover:bg-gray-50 transition-colors"
          >
            <Sparkles className="h-5 w-5" />
            Kostenlos starten
          </Link>
        </div>
      </section>
    </div>
  );
}
