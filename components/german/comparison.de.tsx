'use client';
import React, { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Star,
  Shield,
  Zap,
  Cloud,
  Users,
  Clock,
  Sparkles,
  Database,
} from 'lucide-react';

const featuresList: { id: string; title: string; blurb: string; icon: any }[] = [
  {
    id: 'ai-insights',
    title: 'KI-gesteuerte Automatisierung',
    blurb: 'Automatisches Extrahieren von Klauseln, Erkennen von Risiken und Automatisierung von Workflows, damit Teams schneller arbeiten.',
    icon: Zap,
  },
  {
    id: 'enterprise-security',
    title: 'Unternehmenssicherheit & Compliance',
    blurb: 'Verschlüsselung, rollenbasierter Zugriff, Aufbewahrungsrichtlinien und manipulationssichere Protokolle.',
    icon: Shield,
  },
  {
    id: 'integrations',
    title: 'Tiefgreifende Integrationen',
    blurb: 'Native Konnektoren für CRM, Speicher und Workflow-Plattformen — Plug & Play-Synchronisierung.',
    icon: Cloud,
  },
  {
    id: 'scalability',
    title: 'Skalierbarkeit & Zuverlässigkeit',
    blurb: 'Entwickelt für Teams und Workflows mit hohem Volumen mit SLA-Level-Zuverlässigkeit.',
    icon: Database,
  },
  {
    id: 'ux',
    title: 'Moderne, schnelle UX',
    blurb: 'Intuitive Erstellung, schnelle Signierungsabläufe und mobile-first Erlebnisse.',
    icon: Sparkles,
  },
  {
    id: 'support',
    title: 'Dedizierter Support & Onboarding',
    blurb: 'Kundenerfolg, Vorlagen und professionelle Dienstleistungen zur Beschleunigung der Einführung.',
    icon: Users,
  },
];

type CompetitorKey = 'spacesign' | 'docusign' | 'adobesign' | 'hellosign';
type ComparisonRow = { dimension: string } & Record<CompetitorKey, string>;

const competitorColumns: { key: CompetitorKey; label: string; accent?: string }[] = [
  { key: 'spacesign', label: 'SpaceSign', accent: 'bg-indigo-600' },
  { key: 'docusign', label: 'DocuSign' },
  { key: 'adobesign', label: 'Adobe Sign' },
  { key: 'hellosign', label: 'HelloSign' },
];

// Comparison data for e-signature platforms
const comparisonRows: ComparisonRow[] = [
  {
    dimension: 'Kern-USP',
    spacesign: 'KI-gestützte Dokumentenintelligenz mit nahtlosen E-Signaturen',
    docusign: 'Branchenführer mit umfassenden Compliance-Funktionen',
    adobesign: 'Integriert mit Adobe-Ökosystem und PDF-Tools',
    hellosign: 'Einfache, benutzerfreundliche Oberfläche für schnelle Signaturen',
  },
  {
    dimension: 'Preismodell',
    spacesign: 'Freemium mit transparenten, erschwinglichen Tarifen',
    docusign: 'Komplexe gestaffelte Preise mit versteckten Gebühren',
    adobesign: 'Abonnementbasiert, oft gebündelt mit Adobe-Produkten',
    hellosign: 'Unkomplizierte Preise mit kostenlosen Tariflimits',
  },
  {
    dimension: 'Zielnutzer',
    spacesign: 'KMUs bis Enterprise-Teams, die KI-Automatisierung benötigen',
    docusign: 'Große Unternehmen und regulierte Branchen',
    adobesign: 'Kreativprofis und dokumentenintensive Workflows',
    hellosign: 'Kleine Teams und Freiberufler',
  },
  {
    dimension: 'Setup & Onboarding',
    spacesign: '🚀 Sofortiges Setup mit geführtem Onboarding',
    docusign: 'Komplexes Setup, das IT-Beteiligung erfordert',
    adobesign: 'Einfach, wenn Sie ein Adobe-Konto haben, sonst kompliziert',
    hellosign: 'Einfach und schnell zu starten',
  },
  {
    dimension: 'KI-Funktionen',
    spacesign: 'Fortgeschrittener KI-Chat, Analyse und Automatisierung',
    docusign: 'Basis-KI für Formularausfüllung und Routing',
    adobesign: 'KI für Dokumentenerkennung und Workflows',
    hellosign: 'Begrenzte KI, hauptsächlich manuelle Prozesse',
  },
  {
    dimension: 'Am besten für…',
    spacesign: 'Teams, die intelligentere, schnellere Dokumenten-Workflows wünschen',
    docusign: 'Organisationen, die maximale Compliance und Funktionen benötigen',
    adobesign: 'Benutzer, die bereits im Adobe-Ökosystem sind',
    hellosign: 'Einfache Anwendungsfälle mit minimaler Komplexität',
  },
];

const aiComparisonRows: ComparisonRow[] = [
  {
    dimension: 'Dokumenten-Chat',
    spacesign: 'Nativer Copilot mit Zitaten, Workspace-Kontext und teilbaren Threads',
    docusign: 'Basis-Chat-Funktionen mit begrenzter KI',
    adobesign: 'Integriert mit Adobe Sensei KI für grundlegende Unterstützung',
    hellosign: 'Keine KI-Chat-Fähigkeiten',
  },
  {
    dimension: 'Dokumentenanalyse',
    spacesign: 'Klauselextraktion, Risikokennzeichnung, Verlängerungseinblicke automatisch an Eigentümer gesendet',
    docusign: 'Erweiterte Analyse mit CLM-Funktionen (Premium)',
    adobesign: 'KI-gestützte Dokumentenerkennung und Formularausfüllung',
    hellosign: 'Basis-Vorlagenanalyse',
  },
  {
    dimension: 'Chat-mit-Analyse',
    spacesign: 'Folgefragen zu KI-Erkenntnissen mit Audit-fähiger Historie',
    docusign: 'Begrenzte Konversations-KI in Premium-Tarifen',
    adobesign: 'Basis-KI-Workflows und Vorschläge',
    hellosign: 'Keine',
  },
  {
    dimension: 'Suchergebnis-Hervorhebung',
    spacesign: 'Repository-Suche zeigt sofortige Keyword-Treffer + KI-Zusammenfassungen',
    docusign: 'Erweiterte Suche mit Filtern und Tagging',
    adobesign: 'Adobe-integrierte Suche über Dokumente',
    hellosign: 'Nur Basis-Keyword-Suche',
  },
];
export default function Comparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-24 pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-3 rounded-full bg-indigo-50 px-3 py-1.5 mb-4">
                <Star className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700 uppercase">Warum SpaceSign</span>
              </div>

              <h1 className="bg-gradient-to-r from-slate-700 to-purple-800 bg-clip-text text-transparent text-4xl sm:text-5xl font-extrabold mb-4">
                Die intelligentere Wahl — schneller, sicherer und einfacher
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                SpaceSign kombiniert moderne UX, KI-Vertragsintelligenz und Unternehmensgovernance, damit Ihre Rechts-, 
                Beschaffungs- und Vertriebsteams Vereinbarungen abschließen — ohne die übliche Reibung.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow hover:scale-[1.01] transition-transform"
                >
                  Kostenlose Testversion starten
                </Link>

                <Link href="/de/pricing" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition">
                  Preise anzeigen
                </Link>

                <Link href="/de/alternatives" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition">
                  Alternativen ansehen
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/comparison1.png" alt="Spacesign Vorschau" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>

              
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
     <section className="py-3">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">E-Signatur-Plattform-Vergleich</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Direkter Vergleich von Funktionen, Preisen und Fähigkeiten: Finden Sie die günstigere, bessere Alternative zu DocuSign und anderen E-Signatur-Lösungen.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
            <div className="bg-gradient-to-r from-slate-700 to-purple-800 px-6 py-4 text-white">
              <p className="mt-2 text-lg font-semibold text-white text-center">
                SpaceSign vs. führende E-Signatur-Plattformen
              </p>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 w-48">Dimension</th>
                    {competitorColumns.map((col) => (
                      <th key={col.key} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {comparisonRows.map((row, rowIdx) => (
                    <tr
                      key={row.dimension}
                      className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>

                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';

                        return (
                          <td
                            key={`${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign
                                ? 'bg-indigo-50 text-indigo-900 font-semibold'
                                : 'text-slate-600'
                            }`}
                          >
                            <div className="flex flex-col gap-2">
                              {isSpaceSign && (
                                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                  <Star className="h-3.5 w-3.5" />
                                  Top-Wahl
                                </span>
                              )}
                              <span>{value}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-500" /> SpaceSign-Vorteil
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-slate-300" /> Wettbewerber-Benchmarks (öffentliche Daten)
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">KI-Workflow-Vergleich</h2>
            <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
              SpaceSign integriert Dokumenten-Chat, Dokumentenanalyse, Chat-mit-Analyse und Suchergebnis-Hervorhebung in jede Vereinbarung. So vergleichen sich unsere fortschrittlichen KI-Fähigkeiten mit anderen E-Signatur-Plattformen.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-left text-xs font-semibold uppercase tracking-wide text-white/80">
                    <th className="px-6 py-4 w-48">KI-Fähigkeit</th>
                    {competitorColumns.map((col) => (
                      <th key={`ai-${col.key}`} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-white/60" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {aiComparisonRows.map((row, rowIdx) => (
                    <tr key={`ai-${row.dimension}`} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>
                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';
                        return (
                          <td
                            key={`ai-${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-600'
                            }`}
                          >
                            {isSpaceSign && (
                              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                <Sparkles className="h-3.5 w-3.5" />
                                KI-Vorteil
                              </span>
                            )}
                            <span>{value}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/de/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg"
            >
              Demo buchen
            </Link>
            <Link
              href="https://sign.spaceaiapp.com/signin"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50"
              target="_blank"
              rel="noreferrer"
            >
              SpaceSign testen
            </Link>
          </div>
        </div>
      </section>
      {/* COMPETITOR ADVANTAGES CARDS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">Vorteile gegenüber anderen Plattformen</h3>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Praktische Unterschiede, die Ihr Geschäft jeden Tag beeinflussen.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Shield className="h-6 w-6 text-indigo-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Audit-fokussierte Sicherheit</h4>
                  <p className="text-sm text-gray-600 mt-1">Vollständige Auditprotokolle, manipulationssichere Siegel und kundenkonfigurierbare Aufbewahrung — rechtssichere Beweise.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-emerald-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Umsetzbare Automatisierung</h4>
                  <p className="text-sm text-gray-600 mt-1">KI findet nicht nur Risiken — sie löst Verlängerungen, Aufgaben und Genehmigungen aus, um manuelle Arbeit zu eliminieren.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-violet-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Fokussiert auf Teams</h4>
                  <p className="text-sm text-gray-600 mt-1">Rollenbasierte Warteschlangen, Vorlagen und Delegation machen Skalierung schmerzlos.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <section className="py-6">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {featuresList.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.id} whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex gap-4 items-start">
                  <div className="p-2 rounded-lg bg-indigo-50">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{f.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{f.blurb}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        </section>
      </section>


      {/* FINAL CTA */}
      <section className="py-6">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Bereit für den Wechsel?</h3>
                <p className="mt-2 text-white/90">Starten Sie eine Testversion, buchen Sie eine Demo oder sprechen Sie mit unserem Team, um SpaceSign in Aktion zu sehen.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Testversion starten
                </Link>

                <Link
                  href="/de/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 hover:scale-[1.02] transition-transform"
                >
                  Demo buchen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}
