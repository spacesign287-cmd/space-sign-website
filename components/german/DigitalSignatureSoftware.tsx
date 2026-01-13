'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Zap,
  FileText,
  Users,
  Check,
  Star,
  PlayCircle,
  Download,
  Smartphone,
  Globe,
  Lock,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

// Interactive Digital Signature Tool Component (TASK 10)
const DigitalSignatureTool = () => {
  const [signatureStyle, setSignatureStyle] = useState('typed');
  const [signatureText, setSignatureText] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">Testen Sie unser kostenloses digitales Signatur-Tool</h3>
      <p className="text-gray-600 mb-6">Erstellen Sie Ihre digitale Signatur sofort und sehen Sie, wie einfach es ist, Dokumente digital zu signieren.</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ihr Name</label>
          <input
            type="text"
            value={signatureText}
            onChange={(e) => setSignatureText(e.target.value)}
            placeholder="Geben Sie Ihren vollständigen Namen ein"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
          
          <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">E-Mail (optional)</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ihre@email.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Signatur-Stil</label>
          <div className="space-y-2 mb-4">
            {[
              { value: 'typed', label: 'Getippt' },
              { value: 'script', label: 'Schreibschrift' },
              { value: 'handwritten', label: 'Handschriftlich' }
            ].map((style) => (
              <label key={style.value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="signature"
                  value={style.value}
                  checked={signatureStyle === style.value}
                  onChange={(e) => setSignatureStyle(e.target.value)}
                  className="mr-2"
                />
                <span>{style.label}</span>
              </label>
            ))}
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200 min-h-[80px] flex items-center justify-center">
            {signatureText && (
              <div className={`text-2xl ${
                signatureStyle === 'script' ? 'font-serif italic' :
                signatureStyle === 'handwritten' ? 'font-mono' : 'font-bold'
              }`}>
                {signatureText}
              </div>
            )}
            {!signatureText && <span className="text-gray-400">Ihre Signatur erscheint hier</span>}
          </div>
          
          <button className="w-full mt-4 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            Kostenloses Konto erstellen & Signatur speichern
          </button>
        </div>
      </div>
    </div>
  );
};

// Comparison Table Component (TASK 7)
const CompetitorComparison = () => {
  const features = [
    { feature: 'KI-Vertragsanalyse', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Dokumentenintelligenz', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Echtzeit-Risikoerkennung', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Kostenloser Plan verfügbar', spacesign: true, docusign: false, pandadoc: true, hellosign: true },
    { feature: 'Mobile App', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'API-Zugang', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'Individuelles Branding', spacesign: true, docusign: true, pandadoc: true, hellosign: false },
    { feature: 'Massen-Signierung', spacesign: true, docusign: true, pandadoc: true, hellosign: false },
    { feature: 'Erweiterte Sicherheit', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'Faire Preise', spacesign: true, docusign: false, pandadoc: false, hellosign: true },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
        <h3 className="text-2xl font-bold">Digitale Signatur-Software Vergleich 2026</h3>
        <p className="mt-2 opacity-90">Sehen Sie, wie SpaceSign im Vergleich zu anderen digitalen Signatur-Software-Lösungen abschneidet</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-gray-900">Funktionen</th>
              <th className="px-6 py-4 text-center font-semibold text-purple-600">SpaceSign</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">DocuSign</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">PandaDoc</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">HelloSign</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {features.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                <td className="px-6 py-4 text-center">
                  {row.spacesign ? (
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.docusign ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.pandadoc ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.hellosign ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// FAQ Component (TASK 11)
const DigitalSignatureFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "Was ist digitale Signatur-Software?",
      answer: "Digitale Signatur-Software ist eine Technologielösung, die es Benutzern ermöglicht, Dokumente elektronisch mit rechtlicher Gültigkeit zu signieren. Sie verwendet kryptographische Methoden, um die Dokumentenintegrität und Authentifizierung des Unterzeichners zu gewährleisten, wodurch sie in den meisten Rechtsordnungen weltweit rechtlich bindend ist."
    },
    {
      question: "Wie funktioniert digitale Signatur-Software?",
      answer: "Digitale Signatur-Software funktioniert, indem sie einen einzigartigen kryptographischen Hash des Dokuments und der Identität des Unterzeichners erstellt. Beim Signieren verschlüsselt die Software diesen Hash mit dem privaten Schlüssel des Unterzeichners und erstellt eine digitale Signatur, die mit seinem öffentlichen Schlüssel verifiziert werden kann."
    },
    {
      question: "Ist digitale Signatur-Software sicher?",
      answer: "Ja, unternehmenstaugliche digitale Signatur-Software wie SpaceSign verwendet fortschrittliche Verschlüsselung, sichere Authentifizierung und manipulationssichere Siegel, um maximale Sicherheit zu gewährleisten. Alle Signaturen enthalten umfassende Audit-Trails und entsprechen internationalen Standards."
    },
    {
      question: "Was ist die beste digitale Signatur-Software?",
      answer: "SpaceSign ist als führende digitale Signatur-Software anerkannt und kombiniert KI-gestützte Vertragsanalyse mit sicherem digitalen Signieren. Sie bietet erweiterte Funktionen wie Dokumentenintelligenz, Risikoerkennung und nahtlose Integrationen, die Mitbewerbern fehlen."
    },
    {
      question: "Wie viel kostet digitale Signatur-Software?",
      answer: "Die Preise für digitale Signatur-Software variieren je nach Anbieter und Funktionen. SpaceSign bietet wettbewerbsfähige Preise mit einer kostenlosen Testversion, was es für Unternehmen jeder Größe zugänglich macht. Kontaktieren Sie uns für individuelle Enterprise-Preise."
    },
    {
      question: "Ist digitale Signatur-Software rechtlich bindend?",
      answer: "Ja, digitale Signaturen, die mit konformer Software erstellt wurden, sind in den meisten Ländern rechtlich bindend. SpaceSign entspricht eIDAS (EU), ESIGN Act (USA) und anderen internationalen Vorschriften, die volle rechtliche Gültigkeit gewährleisten."
    },
    {
      question: "Kann ich digitale Signatur-Software auf dem Handy nutzen?",
      answer: "Ja, SpaceSign digitale Signatur-Software ist vollständig mobilfähig und bietet native mobile Apps für iOS und Android. Sie können Dokumente signieren, Verträge überprüfen und Workflows von jedem mobilen Gerät aus verwalten."
    },
    {
      question: "Integriert sich digitale Signatur-Software mit CRM?",
      answer: "SpaceSign integriert sich mit über 500 Business-Anwendungen, einschließlich beliebter CRM-Systeme wie Salesforce, HubSpot und Pipedrive. Unsere API ermöglicht individuelle Integrationen für Enterprise-Anforderungen."
    },
    {
      question: "Was ist der Unterschied zwischen digitalen und elektronischen Signaturen?",
      answer: "Digitale Signaturen verwenden kryptographische Technologie für höchste Sicherheit und rechtliche Gültigkeit, während elektronische Signaturen eine breitere Kategorie sind, die verschiedene elektronische Unterzeichnungsmethoden umfasst. Digitale Signatur-Software bietet die sicherste Option."
    },
    {
      question: "Wie wählt man digitale Signatur-Software für Unternehmen?",
      answer: "Berücksichtigen Sie Sicherheitsfunktionen, rechtliche Compliance, Benutzerfreundlichkeit, Integrationsfähigkeiten, Preise und erweiterte Funktionen wie KI-Analyse. SpaceSign zeichnet sich in all diesen Bereichen aus und ist damit die ideale Wahl für moderne Unternehmen."
    }
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <button
            className="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-between"
            onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
          >
            {faq.question}
            <ArrowRight className={`h-5 w-5 transition-transform ${openFAQ === index ? 'rotate-90' : ''}`} />
          </button>
          {openFAQ === index && (
            <div className="px-6 pb-4">
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function DigitalSignatureSoftware() {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO SECTION - Task 1 & 2 */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Nr. 1 Digitale Signatur-Software 2026</span>
            </div>

            {/* H1 - Primary keyword in first 100 words */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Digitale Signatur-Software mit KI-Unterstützung
            </h1>

            {/* Primary keyword in description - Task 2 */}
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Die beste digitale Signatur-Software für 2026. Signieren Sie Dokumente rechtsgültig, erkennen Sie Vertragsrisiken mit KI und integrieren Sie über 500 Apps. Preisgekrönte digitale Signatur-Software, der Tausende von Unternehmen weltweit vertrauen.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-12">
              <Link
                href="https://sign.spaceaiapp.com/signup"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                Kostenlose Testversion starten
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo-video"
                className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-colors"
              >
                <PlayCircle className="h-5 w-5" />
                Demo ansehen
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-600">4,8/5</div>
                <div className="text-sm text-gray-600">1.250+ Bewertungen</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">500K+</div>
                <div className="text-sm text-gray-600">Signierte Dokumente</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">99,9%</div>
                <div className="text-sm text-gray-600">Verfügbarkeits-SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO DEMO SECTION - Task 8 */}
      <section id="demo-video" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sehen Sie, wie unsere digitale Signatur-Software funktioniert
            </h2>
            <p className="text-xl text-gray-600">
              Sehen Sie, wie Sie Dokumente in unter 60 Sekunden digital signieren können
            </p>
          </div>

          {/* Video Placeholder - Replace with actual embedded video */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-600 to-blue-600 aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <PlayCircle className="h-20 w-20 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Digitale Signatur-Software Demo</h3>
              <p className="text-lg opacity-90">Dokumente in 60 Sekunden signieren</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOOL SECTION - Task 10 */}
      <section className="py-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digitale Signatur-Software kostenlos testen
            </h2>
            <p className="text-xl text-gray-600">
              Erleben Sie unsere digitale Signatur-Software mit diesem interaktiven Demo-Tool
            </p>
          </div>
          
          <DigitalSignatureTool />
        </div>
      </section>

      {/* FEATURES SECTION - Task 1 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Warum SpaceSign die beste digitale Signatur-Software ist
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Erweiterte Funktionen, die uns zur führenden digitalen Signatur-Software für Unternehmen machen
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'KI-gestützte Vertragsanalyse',
                description: 'Unsere digitale Signatur-Software enthält fortschrittliche KI, die Verträge auf Risiken analysiert, wichtige Klauseln extrahiert und intelligente Einblicke vor dem Signieren bietet.',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Shield,
                title: 'Enterprise-Grade Sicherheit',
                description: 'Bankengrad-Verschlüsselung und Sicherheitsfunktionen machen unsere digitale Signatur-Software zur sichersten Wahl für Unternehmen jeder Größe.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: Globe,
                title: 'Über 500 App-Integrationen',
                description: 'Verbinden Sie unsere digitale Signatur-Software mit Ihren bestehenden Tools, einschließlich CRM, Dokumentenmanagement und Business-Anwendungen.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: Smartphone,
                title: 'Mobile-First Design',
                description: 'Signieren Sie Dokumente überall mit unserer mobilen digitalen Signatur-Software. Native Apps für iOS und Android gewährleisten ein perfektes mobiles Erlebnis.',
                color: 'from-orange-500 to-red-500'
              },
              {
                icon: TrendingUp,
                title: 'Erweiterte Analysen',
                description: 'Verfolgen Sie Dokumentenleistung, Signaturtrends und Teamproduktivität mit umfassenden Analysen in unserer digitalen Signatur-Software.',
                color: 'from-indigo-500 to-purple-500'
              },
              {
                icon: Clock,
                title: 'Blitzschnelles Signieren',
                description: 'Schließen Sie die Dokumentensignierung in Sekunden ab, nicht in Stunden. Unsere digitale Signatur-Software ist auf Geschwindigkeit und Effizienz optimiert.',
                color: 'from-teal-500 to-blue-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-6`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE SECTION - Task 7 */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digitale Signatur-Software Vergleich
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sehen Sie, warum SpaceSign die beste digitale Signatur-Software im Vergleich zu Mitbewerbern ist
            </p>
          </div>

          <CompetitorComparison />
        </div>
      </section>

      {/* FAQ SECTION - Task 11 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digitale Signatur-Software FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Häufige Fragen zu digitaler Signatur-Software und elektronischem Signieren
            </p>
          </div>

          <DigitalSignatureFAQ />
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Bereit, die beste digitale Signatur-Software zu testen?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schließen Sie sich Tausenden von Unternehmen an, die SpaceSign digitale Signatur-Software nutzen. Starten Sie noch heute Ihre kostenlose Testversion und erleben Sie den Unterschied.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="https://sign.spaceaiapp.com/signup"
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Jetzt kostenlose Testversion starten
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/de/pricing"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Preispläne ansehen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
