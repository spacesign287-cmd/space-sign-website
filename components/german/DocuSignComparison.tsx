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
  DollarSign,
  Users,
  Clock,
  Sparkles,
  TrendingDown,
  Award,
  ArrowRight,
  MessageSquare,
  FileSearch,
  Workflow,
  Lock,
} from 'lucide-react';

interface FeatureComparison {
  feature: string;
  spacesign: boolean | string;
  docusign: boolean | string;
  highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
  { feature: 'KI-Dokumenten-Chat', spacesign: true, docusign: false, highlight: true },
  { feature: 'KI-Risikoerkennung', spacesign: true, docusign: 'Nur Premium', highlight: true },
  { feature: 'KI-Vertragsanalyse', spacesign: true, docusign: 'Begrenzt', highlight: true },
  { feature: 'Konversationaler KI-Assistent', spacesign: true, docusign: false, highlight: true },
  { feature: 'Erweiterte Dokumentensuche', spacesign: true, docusign: true },
  { feature: 'E-Signatur', spacesign: true, docusign: true },
  { feature: 'E-Notarisierung', spacesign: true, docusign: 'Begrenzt' },
  { feature: 'Mobile Apps', spacesign: true, docusign: true },
  { feature: 'API & Integrationen', spacesign: true, docusign: true },
  { feature: 'Auditprotokolle', spacesign: true, docusign: true },
  { feature: 'Vorlagen', spacesign: 'Unbegrenzt', docusign: 'Tarifbegrenzt' },
  { feature: 'Massenversand', spacesign: true, docusign: 'Nur Premium' },
  { feature: 'Individuelles Branding', spacesign: true, docusign: 'Nur Business+' },
  { feature: 'HIPAA-Compliance', spacesign: true, docusign: true },
  { feature: 'SOC 2 Type II', spacesign: true, docusign: true },
  { feature: 'eIDAS-Compliance', spacesign: true, docusign: true },
  { feature: 'Kostenloser Plan', spacesign: 'Ja - Großzügig', docusign: false },
  { feature: 'Transparente Preise', spacesign: true, docusign: false },
  { feature: 'Keine versteckten Gebühren', spacesign: true, docusign: false },
  { feature: 'Setup-Zeit', spacesign: '< 5 Minuten', docusign: 'Tage bis Wochen' },
];

const pricingComparison = [
  {
    tier: 'Kostenloser Plan',
    spacesign: '0 €/Monat - 5 Dokumente',
    docusign: 'Nicht verfügbar',
    savings: 'Kostenlos starten',
  },
  {
    tier: 'Professional',
    spacesign: '15 €/Nutzer/Monat',
    docusign: '25-40 €/Nutzer/Monat',
    savings: 'Sparen Sie 40-60%',
  },
  {
    tier: 'Business',
    spacesign: '30 €/Nutzer/Monat',
    docusign: '65+ €/Nutzer/Monat',
    savings: 'Sparen Sie 54%+',
  },
  {
    tier: 'Enterprise',
    spacesign: 'Individuell (wettbewerbsfähig)',
    docusign: 'Individuell (Premium)',
    savings: 'Besser verhandeln',
  },
];

const whySwitchReasons = [
  {
    icon: DollarSign,
    title: 'Sparen Sie 40-60% der Kosten',
    description: 'Erhalten Sie mehr Funktionen zu einem Bruchteil des DocuSign-Preises. Keine versteckten Gebühren, transparente Preise und ein großzügiger kostenloser Tarif.',
    color: 'emerald',
  },
  {
    icon: Sparkles,
    title: 'Erweiterte KI integriert',
    description: 'Dokumenten-Chat, Risikoerkennung und KI-Analyse in jedem Plan enthalten - nicht hinter Premium-Tarifen gesperrt.',
    color: 'indigo',
  },
  {
    icon: Clock,
    title: 'Bereitstellung in Minuten, nicht Wochen',
    description: 'Kein komplexes IT-Setup erforderlich. Registrieren, Team einladen, mit dem Signieren beginnen. Onboarding ist sofort, kein Projekt.',
    color: 'blue',
  },
  {
    icon: Users,
    title: 'Entwickelt für moderne Teams',
    description: 'Intuitive Oberfläche, die Ihr Team tatsächlich nutzen wird. Keine umfangreiche Schulung erforderlich. Mobile-First-Erlebnis.',
    color: 'purple',
  },
  {
    icon: Shield,
    title: 'Unternehmenssicherheit',
    description: 'Gleiche Compliance-Standards (HIPAA, SOC 2, eIDAS) ohne die Komplexität oder den Preis von Unternehmenslösungen.',
    color: 'red',
  },
  {
    icon: TrendingDown,
    title: 'Keine Anbieterbindung',
    description: 'Einfache Migration, exportieren Sie Ihre Daten jederzeit und wechseln Sie bei Bedarf zurück. Wir verdienen Ihr Geschäft jeden Tag.',
    color: 'orange',
  },
];

export default function DocuSignComparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 pt-24 pb-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white">Die intelligente DocuSign-Alternative</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Space Sign vs DocuSign:<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Bessere KI, niedrigere Kosten
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Erhalten Sie unternehmensfähige E-Signaturen mit fortschrittlicher KI-Dokumentenintelligenz zu 40-60% weniger als DocuSign. 
              Keine versteckten Gebühren. Kein komplexes Setup. Nur leistungsstarkes, erschwingliches Signieren.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                href="https://sign.spaceaiapp.com/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-105 transition-transform"
              >
                Kostenlose Testversion starten
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link 
                href="/de/request-a-demo" 
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
              >
                Demo buchen
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>Keine Kreditkarte erforderlich</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>5 kostenlose Dokumente/Monat für immer</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>Setup in unter 5 Minuten</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRICING COMPARISON */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Preisvergleich: Sparen Sie 40-60%</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Erhalten Sie mehr Funktionen für weniger Geld. Keine versteckten Gebühren, keine Überraschungen.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-800 to-indigo-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">DocuSign</th>
                  <th className="px-6 py-4 text-left font-semibold">Ihre Ersparnis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pricingComparison.map((row, idx) => (
                  <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-5 font-semibold text-gray-900">{row.tier}</td>
                    <td className="px-6 py-5 text-emerald-700 font-semibold bg-emerald-50">{row.spacesign}</td>
                    <td className="px-6 py-5 text-gray-600">{row.docusign}</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                        <TrendingDown className="h-4 w-4" />
                        {row.savings}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            * DocuSign-Preise basieren auf öffentlich verfügbaren Tarifen ab Januar 2026. Tatsächliche Kosten können mit Add-ons und Unternehmensverträgen variieren.
          </p>
        </div>
      </section>

      {/* FEATURE COMPARISON TABLE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Funktionsvergleich</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Sehen Sie genau, was Sie mit jeder Plattform erhalten. KI-Funktionen hervorgehoben.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Funktion</th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {featureComparisonData.map((row, idx) => (
                  <tr 
                    key={row.feature} 
                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${row.highlight ? 'border-l-4 border-l-indigo-500' : ''}`}
                  >
                    <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                      <div className="flex items-center gap-2">
                        {row.highlight && <Sparkles className="h-4 w-4 text-indigo-600" />}
                        {row.feature}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center bg-emerald-50">
                      {typeof row.spacesign === 'boolean' ? (
                        row.spacesign ? (
                          <Check className="h-6 w-6 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-semibold text-emerald-700">{row.spacesign}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.docusign === 'boolean' ? (
                        row.docusign ? (
                          <Check className="h-6 w-6 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-medium text-gray-600">{row.docusign}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-indigo-500" />
              <span>KI-gestützte Funktionen</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SWITCH */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Warum Teams von DocuSign wechseln</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Echte Gründe, warum Unternehmen zu Space Sign wechseln.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whySwitchReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-${reason.color}-100 mb-4`}>
                    <Icon className={`h-7 w-7 text-${reason.color}-600`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI ADVANTAGE SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Der KI-Unterschied: Space Sign geht weiter
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              DocuSign hat grundlegende KI-Funktionen in Premium-Tarifen gesperrt. Space Sign enthält fortgeschrittene KI in jedem Plan.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-8 border border-indigo-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-indigo-600">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">KI-Dokumenten-Chat</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Stellen Sie Fragen zu Ihren Verträgen in einfachem Deutsch. "Was ist die Kündigungsklausel?" 
                "Wann verlängert sich das?" Erhalten Sie sofortige, genaue Antworten.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Enthalten</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <X className="h-5 w-5 text-red-600" />
                <span className="font-medium text-gray-600">DocuSign: Nicht verfügbar</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 p-8 border border-cyan-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-cyan-600">
                  <FileSearch className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">KI-Risikoerkennung</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Identifizieren Sie automatisch riskante Klauseln, ungünstige Bedingungen und Compliance-Probleme, bevor Sie unterschreiben. 
                Schützen Sie Ihr Unternehmen bei jedem Vertrag.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Enthalten</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <span className="h-5 w-5 text-orange-600 font-bold text-center">$</span>
                <span className="font-medium text-gray-600">DocuSign: Nur Premium-Tarif</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-purple-600">
                  <Workflow className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">KI-Vertragsanalyse</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Extrahieren Sie automatisch Schlüsselbedingungen, Verpflichtungen, Daten und Parteien. Verwandeln Sie Verträge in 
                strukturierte Daten, die Sie durchsuchen und verwalten können.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Enthalten</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <span className="h-5 w-5 text-yellow-600 font-bold text-center">~</span>
                <span className="font-medium text-gray-600">DocuSign: Begrenzt/nur CLM</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-600">
                  <Lock className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Intelligente Suche & Abruf</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Finden Sie jeden Vertrag oder jede Klausel sofort mit natürlicher Sprachsuche. "Zeige mir alle NDAs, die in Q2 ablaufen" 
                - erledigt.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Erweiterte KI-Suche</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <Check className="h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-600">DocuSign: Basis-Keyword-Suche</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIGRATION SECTION */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Einfache Migration von DocuSign</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Besorgt über den Wechsel? Wir machen es schmerzlos. Importieren Sie Ihre Vorlagen, migrieren Sie Ihre Dokumente 
            und schulen Sie Ihr Team in Tagen, nicht Monaten.
          </p>

          <div className="grid gap-6 md:grid-cols-3 text-left mb-12">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Schritt 1</div>
              <h3 className="text-lg font-semibold mb-2">Von DocuSign exportieren</h3>
              <p className="text-gray-300 text-sm">Laden Sie Ihre Vorlagen und Dokumente von DocuSign herunter.</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Schritt 2</div>
              <h3 className="text-lg font-semibold mb-2">In Space Sign importieren</h3>
              <p className="text-gray-300 text-sm">Verwenden Sie unser Migrationstool oder importieren Sie manuell in Minuten.</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Schritt 3</div>
              <h3 className="text-lg font-semibold mb-2">Ihr Team schulen</h3>
              <p className="text-gray-300 text-sm">Intuitive UI bedeutet minimale Schulung. Sofort mit dem Signieren beginnen.</p>
            </div>
          </div>

          <Link
            href="/de/request-a-demo"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-slate-900 hover:scale-105 transition-transform shadow-xl"
          >
            Migrationshilfe erhalten
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Bereit, 40-60% bei DocuSign zu sparen?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Schließen Sie sich Hunderten von Teams an, die zu Space Sign gewechselt sind für bessere KI, niedrigere Kosten und zufriedenere Nutzer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-600 hover:scale-105 transition-transform shadow-2xl"
            >
              Kostenlose Testversion starten
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/de/pricing"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
            >
              Preise anzeigen
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>Keine Kreditkarte erforderlich</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>Jederzeit kündbar</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>Migrationsunterstützung inklusive</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
