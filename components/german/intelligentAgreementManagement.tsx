'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AILayerShowcase from '@/components/german/AILayerShowcase';
import {
  Brain,
  Zap,
  FileText,
  Shield,
  CheckCircle,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';

export default function IntelligentAgreementManagement() {
  const features = [
    {
      icon: Brain,
      title: 'KI-gestützte Dokumentenintelligenz',
      description:
        'Extrahieren Sie Klauseln, Verpflichtungen, Daten und Risiken automatisch, damit Teams Zeit mit der Umsetzung von Erkenntnissen verbringen, anstatt danach zu suchen.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Zap,
      title: 'Automatisierte Lebenszyklus-Orchestrierung',
      description:
        'Verwandeln Sie Entdeckungen in Aktionen: Genehmigungen weiterleiten, Verlängerungen auslösen und Aufgaben erstellen – alles automatisiert und prüfbereit.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'Vorlagen- und Klauselbibliotheken',
      description:
        'Standardisieren Sie die Sprache mit wiederverwendbaren Vorlagen und Klausel-Snippets, um Risiken zu reduzieren und das Verfassen zu beschleunigen.',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Governance und Compliance',
      description:
        'Wenden Sie Aufbewahrungsregeln, Genehmigungstore und Korrekturkontrollen an, damit Vereinbarungen internen und regulatorischen Richtlinien folgen.',
      color: 'from-slate-700 to-blue-700',
    },
  ];

  const benefits = [
    {
      title: 'Schnellere Prüfungen',
      text: 'Reduzieren Sie Prüfungszeiten mit KI-Highlights und rollenbasierten Arbeitswarteschlangen – lassen Sie Vereinbarungen schneller unterzeichnen.',
      icon: CheckCircle,
    },
    {
      title: 'Geringeres Risiko',
      text: 'Erkennen Sie nicht-standardisierte Klauseln, versteckte Verpflichtungen und fehlende Genehmigungen, bevor sie zu Problemen werden.',
      icon: Shield,
    },
    {
      title: 'Reduzierte Kosten',
      text: 'Automatisieren Sie wiederkehrende Aufgaben, Erinnerungen und Verlängerungen, um manuelle Arbeit und Verwaltungskosten zu senken.',
      icon: Zap,
    },
  ];

  const steps = [
    {
      title: 'Aufnehmen',
      desc: 'Importieren Sie Verträge aus Repositories, E-Mails oder Uploads – das System normalisiert und indiziert sie.',
      icon: FileText,
    },
    {
      title: 'Analysieren',
      desc: 'KI liest Verpflichtungen, Daten und Risiken und hebt die wichtigsten Punkte für Prüfer hervor.',
      icon: Brain,
    },
    {
      title: 'Handeln und Automatisieren',
      desc: 'Erstellen Sie Genehmigungsabläufe, Verlängerungen und Verpflichtungen als automatisierte Aufgaben und Benachrichtigungen.',
      icon: Zap,
    },
  ];

  const faq = [
    {
      q: 'Was ist Intelligent Agreement Management (IAM)?',
      a: 'IAM kombiniert KI, Automatisierung und Governance, um den gesamten Vertragslebenszyklus zu verwalten – von der Erstellung und Prüfung bis zur Unterzeichnung, Speicherung und Verlängerung. Es verwandelt Vereinbarungen von statischen Dateien in umsetzbare Geschäftsworkflows.',
    },
    {
      q: 'Wie verbessert KI Vertragsprüfungen?',
      a: 'KI hebt wichtige Klauseln hervor, extrahiert Daten und Verpflichtungen, kennzeichnet riskante Formulierungen und schlägt Standardersetzungen vor, damit sich Prüfer auf Entscheidungen konzentrieren können, nicht auf das Durchsuchen von Dokumenten.',
    },
    {
      q: 'Ist IAM sicher und konform?',
      a: 'Ja. SpaceSign wendet Verschlüsselung während der Übertragung und im Ruhezustand, rollenbasierte Zugriffskontrollen, fälschungssichere Audit-Trails und konfigurierbare Aufbewahrungsrichtlinien an, um rechtliche und regulatorische Anforderungen zu erfüllen.',
    },
    {
      q: 'Kann IAM sich mit unseren Systemen verbinden?',
      a: 'SpaceSign integriert sich mit CRM, Dokumentenspeichern und Workflow-Plattformen. Sie können Metadaten synchronisieren, signierte PDFs versenden und Geschäftsprozesse über vorgefertigte Connectoren oder unsere API auslösen.',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Brain className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">SpaceSign IAM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Intelligent Agreement Management — Verträge in Ergebnisse verwandeln
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Nutzen Sie KI, um das Wesentliche zu finden, Automatisierung für skalierbare Aktionen und Governance zur Risikominderung. SpaceSign IAM beschleunigt Deals, senkt Kosten und gibt Rechtsabteilungen die Kontrolle.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  IAM kostenlos testen
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/de/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  Pläne & Preise
                </Link>
              </div>

              {/* benefit micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="rounded-2xl p-4 bg-white border border-gray-100 shadow-sm flex gap-3 items-start"
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-50 to-white">
                        <Icon className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{b.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{b.text}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/iam2.png"
                  alt="Intelligente Vertragsmanagement-Vorschau"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div
                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">KI-Highlights in Sekunden</div>
                    <div className="text-xs text-gray-500 mt-1">Automatische Extraktion von Klauseln, Verpflichtungen und Verlängerungsdaten, damit Teams schneller handeln.</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    Pläne ansehen
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="Dokumentenintelligenz, die antwortet"
        description="Führen Sie die Dokumentanalyse aus, sobald Verträge eintreffen, erkunden Sie jede Erkenntnis durch Dokument-Chat, vertiefen Sie sich mit Chat-mit-Analyse und zeigen Sie Ergebnisse in der globalen Suche mit KI-Highlights an."
        variant="dark"
        align="left"
        bullets={[
          'Sicherheit erbt IAM-Zugriffskontrollen und unveränderliche Audit-Trails.',
          'Antworten zitieren zugrundeliegende Klauseln, damit die Rechtsabteilung jeder Zusammenfassung vertrauen kann.',
        ]}
        className="mt-0"
      />

      {/* SHOWCASE SECTION */}
      <section className="py-12 bg-gradient-to-br from-indigo-50 to-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">Echte KI-Interaktion</span>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Erleben Sie die Kraft KI-gesteuerter Dokumentenintelligenz
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                Stellen Sie sich vor, Sie chatten mit Ihren Verträgen wie mit einem Rechtsexperten. Unsere KI analysiert Dokumente in Echtzeit, extrahiert wichtige Klauseln, Verpflichtungen und Risiken und beantwortet Ihre Fragen sofort. Dieser Screenshot zeigt eine Live-Interaktion, bei der die KI kritische Verlängerungstermine identifiziert, potenzielle Probleme kennzeichnet und umsetzbare Erkenntnisse liefert – alles aus einem einfachen Gespräch.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Sofortige Erkenntnisse</div>
                    <div className="text-sm text-gray-600">Erhalten Sie Antworten auf komplexe Fragen ohne manuelle Prüfung.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Risikoerkennung</div>
                    <div className="text-sm text-gray-600">Heben Sie automatisch nicht-standardisierte Klauseln und versteckte Verpflichtungen hervor.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Effizienzsteigerung</div>
                    <div className="text-sm text-gray-600">Reduzieren Sie die Prüfungszeit von Stunden auf Minuten mit KI-Unterstützung.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <Image
                  src="/images/showcase.jpg"
                  alt="KI chattet mit Vertragsdokument - zeigt die Effektivität des Intelligent Agreement Management"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE (Fixed) */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Erleben Sie den Workflow</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Sehen Sie, wie unsere intelligenten Formulare die Dokumentenverarbeitung und Automatisierung optimieren.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-4xl border border-gray-100">
              {/* Replaced img with video tag for correct mp4 playback */}
              <video
                className="w-full h-auto object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/gifs/sign.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-10 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Was IAM für Ihr Unternehmen tut</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Kombinieren Sie Intelligenz, Prozessautomatisierung und Governance, um manuelle Engpässe zu beseitigen und rechtliche Risiken zu reduzieren.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm"
                >
                  <div className={`rounded-lg p-2.5 bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 max-w-lg">{f.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IAM IN ACTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Wie Intelligent Agreement Management in 3 Schritten funktioniert</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Von der Aufnahme bis zur Aktion – ein einfacher, nachvollziehbarer Ablauf.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }} className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2.5">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{s.title}</h4>
                  <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Häufig gestellte Fragen</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Häufige Fragen zu Intelligent Agreement Management.</p>
          </div>

          <div className="space-y-3">
            {faq.map((f, i) => (
              // outer motion.div uses layout to animate height/position smoothly
              <motion.div
                layout
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                key={f.q}
                className="rounded-lg border border-gray-100 bg-white shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-content-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-4 text-left"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{f.q}</div>
                  </div>

                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="text-gray-400"
                    aria-hidden
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                {/* content uses AnimatePresence for fade/slide only — outer layout handles height */}
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      id={`faq-content-${i}`}
                      key={`content-${i}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="px-4 pb-4 text-gray-600 text-sm"
                    >
                      <div className="pt-2">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS & TRUST */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Integrationen und Vertrauen</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Verbinden Sie IAM mit Ihren Systemen und bewahren Sie die Governance.</p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Bereit, Verträge für Ihr Unternehmen arbeiten zu lassen?</h3>
                <p className="mt-2 text-white/90">Starten Sie eine kostenlose Testversion, buchen Sie eine Demo oder erkunden Sie Pläne, um zu sehen, wie IAM Ihre Vereinbarungen beschleunigt.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Kostenlos starten
                </Link>

                <Link
                  href="/de/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  Preise ansehen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}