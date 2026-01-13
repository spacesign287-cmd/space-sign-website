'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  FileSearch,
  FileText,
  CheckCircle,
  Clock,
  Brain,
  MessageSquare,
  GitCompare,
  Shield,
  Users,
  TrendingUp,
  Database,
  Eye,
  BarChart3,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';

export default function AIDocumentIntelligence() {
  const features = [
    {
      icon: Database,
      title: 'Automatische Metadaten-Extraktion',
      description:
        'Laden Sie ein beliebiges Dokument hoch und die KI extrahiert sofort strukturierte Metadaten — Artikelabschnitte, Zertifizierungsdaten, Namen von Führungskräften, wichtige Klauseln und mehr.',
      color: 'from-purple-600 to-indigo-600',
      screenshot: '/images/metadata-extraction.png',
    },
    {
      icon: FileSearch,
      title: 'KI-Dokumentenanalyse',
      description:
        'Tiefgehende Dokumentenintelligenz in Sekunden. Die KI analysiert Klauseln, identifiziert Risiken, extrahiert Verpflichtungen, Daten und erstellt automatisch Zusammenfassungen für Führungskräfte.',
      color: 'from-blue-600 to-cyan-600',
      screenshot: '/images/ai-analysis.png',
    },
    {
      icon: MessageSquare,
      title: 'Chat mit Dokument',
      description:
        'Stellen Sie Ihren Dokumenten beliebige Fragen. "Wer muss das unterschreiben?" "Was ist die Kündigungsklausel?" Erhalten Sie sofortige, zitierte Antworten aus Ihren Verträgen.',
      color: 'from-emerald-500 to-teal-500',
      screenshot: '/images/document-chat.png',
    },
    {
      icon: GitCompare,
      title: 'KI-Dokumentenvergleich',
      description:
        'Vergleichen Sie zwei Versionen mit KI-Präzision. Sehen Sie wesentliche Änderungen, kleinere Bearbeitungen, Vertrauenswerte und hervorgehobene Unterschiede mit über 95 % Genauigkeit.',
      color: 'from-pink-500 to-rose-500',
      screenshot: '/images/ai-comparison.png',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Dokumente in Sekunden prüfen',
      text: 'KI liest und analysiert mehrseitige Verträge schneller als Menschen. Erhalten Sie sofort Zusammenfassungen, Risiken und wichtige Punkte.',
    },
    {
      icon: CheckCircle,
      title: 'Über 95 % Genauigkeit bei der Analyse',
      text: 'KI-gestützter Vergleich erkennt wesentliche und kleinere Änderungen mit Vertrauenswerten. Verpassen Sie keine kritische Klauseländerung.',
    },
    {
      icon: Shield,
      title: 'Risiken vor der Unterzeichnung erkennen',
      text: 'KI kennzeichnet riskante Klauseln, ungewöhnliche Verpflichtungen und fehlende Genehmigungen — schützt Ihr Unternehmen vor versteckten Verbindlichkeiten.',
    },
    {
      icon: TrendingUp,
      title: 'Rechtsteam skalieren',
      text: 'Ein Anwalt kann mit KI-Unterstützung 10-mal mehr Verträge prüfen. Dokumenten-Chat beantwortet Stakeholder-Fragen ohne PDF-Weiterleitung.',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Dokument hochladen',
      desc: 'Ziehen Sie eine beliebige PDF-, Word- oder Vertragsdatei per Drag & Drop. Die KI beginnt sofort mit der Extraktion von Metadaten und der Indexierung des Inhalts.',
      icon: FileText,
    },
    {
      step: '2',
      title: 'KI analysiert automatisch',
      desc: 'PACE KI liest das Dokument, extrahiert Klauseln, Daten, Parteien, Verpflichtungen und generiert strukturierte Metadaten-Tags.',
      icon: Brain,
    },
    {
      step: '3',
      title: 'Chatten oder vergleichen',
      desc: 'Stellen Sie Fragen über Dokumenten-Chat, führen Sie KI-Analysen zur Risikobewertung durch oder vergleichen Sie Versionen, um genau zu sehen, was sich geändert hat.',
      icon: MessageSquare,
    },
    {
      step: '4',
      title: 'Auf Erkenntnisse reagieren',
      desc: 'Nutzen Sie KI-extrahierte Erkenntnisse, um schneller zu genehmigen, klüger zu verhandeln oder Probleme vor der Unterzeichnung zu markieren. Exportieren Sie Analysen für Stakeholder.',
      icon: CheckCircle,
    },
  ];

  const useCases = [
    {
      title: 'Rechtliche Vertragsprüfung',
      description: 'Laden Sie Lieferantenverträge hoch und extrahieren Sie sofort Freistellungsklauseln, Haftungsobergrenzen, Kündigungsrechte und Verlängerungsdaten. Chatten Sie, um Bedingungen vor der Genehmigung zu überprüfen.',
      icon: Shield,
    },
    {
      title: 'M&A-Due-Diligence',
      description: 'Vergleichen Sie Versionen von Kaufverträgen Seite an Seite, wobei die KI jede Änderung hervorhebt. Erkennen Sie hinzugefügte Verpflichtungen oder entfernte Schutzmaßnahmen sofort.',
      icon: GitCompare,
    },
    {
      title: 'Compliance & Risikobewertung',
      description: 'KI kennzeichnet nicht standardmäßige Klauseln, fehlende Genehmigungen und regulatorische Risiken. Erstellen Sie Zusammenfassungen für Stakeholder-Überprüfungen.',
      icon: BarChart3,
    },
    {
      title: 'Vertrieb & Beschaffung',
      description: 'Chatten Sie mit Kundenvereinbarungen, um Fragen zu beantworten wie "Was ist unsere Zahlungsfrist?" oder "Können wir vorzeitig kündigen?" ohne 50-seitige PDFs zu lesen.',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  Powered by PACE AI
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                KI-Dokumentenintelligenz basierend auf PACE AI
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Laden Sie ein beliebiges Dokument hoch und lassen Sie die KI Metadaten extrahieren, Klauseln analysieren, Fragen beantworten 
                und Versionen vergleichen. Sehen Sie Verpflichtungen, Risiken und Änderungen sofort — mit über 95 % Genauigkeit.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  PACE AI kostenlos testen
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/de/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  Demo ansehen
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-purple-600">&lt;30s</div>
                  <div className="text-xs text-gray-600">Durchschnittliche Analysezeit</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-indigo-600">95%+</div>
                  <div className="text-xs text-gray-600">KI-Vergleichsgenauigkeit</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-emerald-600">10x</div>
                  <div className="text-xs text-gray-600">Schnellere Vertragsprüfungen</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Demo - Real Product Screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl">
                {/* Simulated AI Comparison Interface */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">KI-Dokumentenvergleich</span>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">Analyse abgeschlossen!</span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-6">
                    Vertrauenswert: 95% | Wesentliche Änderungen: 33 | Kleinere Änderungen: 33
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">Wesentliche Änderungen</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">Kleinere Änderungen</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">95%</div>
                      <div className="text-xs text-gray-600">Genauigkeit</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">Extrahierte Metadaten</div>
                        <div className="text-xs text-gray-600 mt-1">articleVII_corporateRecords, Zertifizierungsdaten, Namen von Führungskräften</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">Dokumenten-Chat bereit</div>
                        <div className="text-xs text-gray-600 mt-1">Stellen Sie Fragen zu Klauseln, Verpflichtungen oder Unterzeichnern</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              4 leistungsstarke KI-Funktionen auf einer Plattform
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI kombiniert Metadaten-Extraktion, tiefgehende Analyse, Konversations-Chat und Versionsvergleich, 
              um Ihnen vollständige Dokumentenintelligenz zu bieten
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                  
                  {/* Product Screenshot Placeholder */}
                  <div className="mt-4 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                    <Icon className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">Echter Produkt-Screenshot</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL PRODUCT SHOWCASE - Using actual Space Sign features */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              PACE AI in Aktion
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Echte Funktionen der Space Sign-Plattform — Metadaten extrahieren, mit Dokumenten chatten, 
              PDFs analysieren und Versionen mit KI-Präzision vergleichen
            </p>
          </div>

          {/* Feature Showcase Grid */}
          <div className="space-y-16">
            {/* 1. Metadata Extraction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 px-3 py-1 rounded-full mb-4">
                  <Database className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-semibold text-purple-600">METADATEN-EXTRAKTION</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Automatische strukturierte Datenextraktion
                </h3>
                <p className="text-gray-600 mb-4">
                  Laden Sie ein beliebiges Dokument hoch und die KI extrahiert sofort strukturierte Metadaten — Artikelabschnitte, 
                  Zertifizierungsdaten, Namen von Führungskräften, Unternehmensunterlagen und wichtige Klauseln. 
                  Keine manuelle Markierung erforderlich.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Extrahiert: articleVII_corporateRecords, Zertifizierungsdaten, Geschäftsführung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Anzeige im strukturierten Format mit Abschnitten und Annahmedaten</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Durchsuchbar und exportierbar für Compliance-Tracking</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-gray-900">Extrahierte Metadaten</span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="bg-purple-50 rounded p-3">
                      <div className="font-medium text-purple-900">articleVII_corporateRecords</div>
                      <div className="text-purple-700 mt-1">Articles, Bylaws, minutes, stock ledger, accountin...</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-medium text-blue-900">certification - adoptedBy</div>
                      <div className="text-blue-700 mt-1">Board of Directors of SpacE-Sign, Inc....</div>
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <div className="font-medium text-green-900">certification - adoptionDate</div>
                      <div className="text-green-700 mt-1">November 23, 2025...</div>
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <div className="font-medium text-orange-900">certification - executiveManagement</div>
                      <div className="text-orange-700 mt-1">including finances, books, and records...</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Document Chat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div className="order-2 md:order-1 bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Chat mit Dokument</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white rounded-lg px-4 py-2 text-sm max-w-[80%]">
                        Wer muss dieses Dokument unterschreiben?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm max-w-[85%]">
                        <div className="flex items-start gap-2">
                          <Brain className="h-4 w-4 text-gray-600 mt-0.5" />
                          <div>
                            <div className="text-gray-900">
                              Der Sekretär, CEO und Vorstandspräsident müssen das Dokument unterschreiben, um zu bestätigen, dass 
                              die Satzung vom Verwaltungsrat von SpacE-Sign, Inc. angenommen wurde.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <input
                      type="text"
                      placeholder="Stellen Sie eine Frage zum Dokument..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full mb-4">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-600">DOKUMENTEN-CHAT</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Stellen Sie Ihren Dokumenten beliebige Fragen
                </h3>
                <p className="text-gray-600 mb-4">
                  Chatten Sie mit Ihren Verträgen wie mit einem Kollegen. Fragen Sie "Wer muss das unterschreiben?" oder 
                  "Was ist die Kündigungsklausel?" und erhalten Sie sofortige, zitierte Antworten aus Ihren Dokumenten.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Natürliche Sprachanfragen — kein juristisches Fachjargon erforderlich</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Zitierte Antworten mit Quellenangaben</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Funktioniert mit jedem Dokument — Verträge, Satzungen, Vereinbarungen</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* 3. AI Document Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-pink-100 px-3 py-1 rounded-full mb-4">
                  <GitCompare className="h-4 w-4 text-pink-600" />
                  <span className="text-xs font-semibold text-pink-600">KI-VERGLEICH</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Versionen mit KI-Präzision vergleichen
                </h3>
                <p className="text-gray-600 mb-4">
                  Laden Sie zwei Dokumentversionen hoch und die KI hebt jede Änderung hervor — wesentliche strukturelle Änderungen 
                  und kleinere Detailanpassungen. Sehen Sie Seite an Seite, Überlagerung oder KI-Analyse mit Vertrauenswerten.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">95 % Vertrauenswert bei der Analysegenauigkeit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Erkennt wesentliche Änderungen (33) und kleinere Anpassungen (33)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Mehrere Ansichtsmodi: Seite an Seite, Überlagerung, Unterschiede hervorheben</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Zusammenfassung mit wichtigen Erkenntnissen und Auswirkungsbewertung</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg p-4">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">KI-Dokumentenvergleich</span>
                  </div>
                </div>
                <div className="bg-white p-4">
                  <div className="flex items-center gap-2 mb-3 pb-3 border-b">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">Analyse abgeschlossen!</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Vertrauenswert: 95% | Wesentliche Änderungen: 33 | Kleinere Änderungen: 33
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-purple-50 rounded p-3 border border-purple-200">
                      <div className="text-xl font-bold text-purple-600">33</div>
                      <div className="text-xs text-gray-600">Wesentlich</div>
                    </div>
                    <div className="bg-green-50 rounded p-3 border border-green-200">
                      <div className="text-xl font-bold text-green-600">33</div>
                      <div className="text-xs text-gray-600">Geringfügig</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3 border border-blue-200">
                      <div className="text-xl font-bold text-blue-600">95%</div>
                      <div className="text-xs text-gray-600">Genauigkeit</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 bg-orange-50 rounded p-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="font-medium">Gesamtauswirkung: <span className="text-orange-700">Erheblich</span></span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 rounded p-2">
                      <BarChart3 className="h-3 w-3 text-gray-600" />
                      <span className="text-gray-700">Inhaltserweiterung erkannt</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Vom Upload zu Erkenntnissen in 4 Schritten
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI funktioniert automatisch — keine Konfiguration erforderlich
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 pt-8 border border-gray-200 h-full">
                    <Icon className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Warum Rechts- und Geschäftsteams PACE AI wählen
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Von der Vertragsprüfung bis zur Compliance beschleunigt KI jeden Dokumenten-Workflow
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <Icon className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{benefit.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perfekt für jede Branche
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Von HR bis Recht, Vertrieb bis Immobilien — Auto-Tagging spart Zeit in allen Anwendungsfällen
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{useCase.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI LAYER SHOWCASE - Removed, not needed */}

      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Sehen Sie KI-Dokumentenintelligenz in Aktion
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Laden Sie einen Vertrag hoch und beobachten Sie, wie PACE AI Metadaten extrahiert, Klauseln analysiert und Ihre Fragen in Sekunden beantwortet.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:bg-gray-50 hover:scale-105 transition-transform"
            >
              PACE AI kostenlos testen
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/de/pricing"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Pläne & Preise anzeigen
            </Link>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <Integrations />
    </div>
  );
}
