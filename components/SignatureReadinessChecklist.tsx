'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  ShieldAlert,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Download,
  CheckCircle2,
  Calendar,
  ArrowRight,
  BookOpen,
  Info,
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    points: number;
    tag: string; // Used to trigger personalized recommendations
  }[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: 'How do you currently sign contracts and business agreements?',
    options: [
      { text: 'Printing, hand-signing on paper, and scanning back', points: 10, tag: 'print-scan' },
      { text: 'Drawing signatures on PDFs or typing names in email attachments', points: 20, tag: 'basic-digital' },
      { text: 'Using a basic electronic signature service', points: 35, tag: 'basic-esign' },
    ],
  },
  {
    id: 2,
    question: 'How many documents does your team send out for signature per month?',
    options: [
      { text: 'Under 10 documents per month', points: 10, tag: 'low-volume' },
      { text: '10 to 50 documents per month', points: 25, tag: 'medium-volume' },
      { text: '50+ documents per month', points: 40, tag: 'high-volume' },
    ],
  },
  {
    id: 3,
    question: 'Do you need signatures from people outside your organization (e.g. clients, vendors)?',
    options: [
      { text: 'Rarely or never', points: 10, tag: 'internal-heavy' },
      { text: 'Occasionally (a few times a week)', points: 25, tag: 'occasional-external' },
      { text: 'Frequently (multiple external signers daily)', points: 45, tag: 'external-heavy' },
    ],
  },
  {
    id: 4,
    question: 'Do you need to track real-time document status (sent, viewed, signed)?',
    options: [
      { text: 'No, we just follow up manually when we remember', points: 10, tag: 'no-tracking' },
      { text: 'Yes, tracking document momentum is helpful for our workflow', points: 30, tag: 'need-tracking' },
    ],
  },
  {
    id: 5,
    question: 'Does your team need mobile signing capabilities on the go?',
    options: [
      { text: 'No, we work exclusively from desktops', points: 15, tag: 'desktop-only' },
      { text: 'Yes, mobile access helps close deals and agreements faster', points: 30, tag: 'need-mobile' },
    ],
  },
  {
    id: 6,
    question: 'Do you handle contracts with sensitive, custom, or confidential terms that need risk reviews?',
    options: [
      { text: 'Rarely, most contracts are boilerplate templates', points: 15, tag: 'boilerplate-heavy' },
      { text: 'Frequently, contracts require detailed term and liability checks', points: 40, tag: 'detailed-review' },
    ],
  },
  {
    id: 7,
    question: 'Do you currently have a process for storing signed agreements and searching them later?',
    options: [
      { text: 'No, they stay in emails or random local storage folders', points: 10, tag: 'unorganized-storage' },
      { text: 'Yes, but searching through past terms or clauses is tedious', points: 25, tag: 'tedious-search' },
      { text: 'Yes, we have an organized central document database', points: 40, tag: 'organized-storage' },
    ],
  },
  {
    id: 8,
    question: 'Does your industry require legal e-signature compliance (such as ESIGN, UETA, or eIDAS)?',
    options: [
      { text: 'No specific signature compliance regulations apply to us', points: 15, tag: 'low-compliance' },
      { text: 'Yes, audit trail and compliance validation are business necessities', points: 30, tag: 'high-compliance' },
    ],
  },
];

export default function SignatureReadinessChecklist(): React.JSX.Element {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(quizQuestions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);

  const handleSelectOption = (optionIndex: number) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentStep] = optionIndex;
    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers(new Array(quizQuestions.length).fill(-1));
    setShowResults(false);
  };

  // Scoring Calculation
  const totalScore = answers.reduce((acc, currentOptIdx, qIdx) => {
    if (currentOptIdx === -1) return acc;
    return acc + quizQuestions[qIdx].options[currentOptIdx].points;
  }, 0);

  // Maximum possible points = 35 + 40 + 45 + 30 + 30 + 40 + 40 + 30 = 290
  const maxPossibleScore = 290;
  const readinessPercentage = Math.round((totalScore / maxPossibleScore) * 100);

  let readinessLevel = 'Low';
  let readinessColor = 'text-red-500';
  let readinessBg = 'bg-red-50 dark:bg-red-950/20 border-red-200/50';

  if (readinessPercentage >= 75) {
    readinessLevel = 'High';
    readinessColor = 'text-emerald-600';
    readinessBg = 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200/50';
  } else if (readinessPercentage >= 40) {
    readinessLevel = 'Medium';
    readinessColor = 'text-amber-600';
    readinessBg = 'bg-amber-50 dark:bg-amber-950/20 border-amber-200/50';
  }

  // Recommendations mapping
  const getRecommendations = () => {
    const recs: { title: string; description: string }[] = [];

    // Rule 1: Print/Scan or Basic digital
    if (answers[0] === 0 || answers[0] === 1) {
      recs.push({
        title: 'Digitize Manual Document Signing Processes',
        description: 'Your team spends unnecessary time on printing, drawing signatures, or manual scan tasks. Adopting an e-signature framework will speed up workflow cycles instantly.',
      });
    }

    // Rule 2: High volume or external heavy
    if (answers[1] === 2 || answers[2] === 2) {
      recs.push({
        title: 'Optimize Agreement Management Workflows',
        description: 'Managing a high document volume requires pre-built templates and collaborative deals rooms to coordinate signing handoffs seamlessly. Space Sign offers automated templates to speed up signature collection.',
      });
    }

    // Rule 3: Missing tracking
    if (answers[3] === 0) {
      recs.push({
        title: 'Implement Transaction Audit Trails',
        description: 'Following up manually on signature requests creates deal lag. Implementing real-time audit logs helps monitor contract statuses automatically.',
      });
    }

    // Rule 4: Custom reviews
    if (answers[5] === 1) {
      recs.push({
        title: 'Leverage AI Document Analysis & Risk Flagging',
        description: 'Manual contract verification delays signature workflows. Utilizing Space Sign features like AI Document Analysis, Risk Flagging, and Clause Extraction will flag risk items and isolate Governing Law or Liability clauses automatically.',
      });
    }

    // Rule 5: Unorganized or tedious search
    if (answers[6] === 0 || answers[6] === 1) {
      recs.push({
        title: 'Consolidate Repository Search with AI Search',
        description: 'Storing contracts in random folders leads to document losses. Consolidating storage and leveraging Space Sign\'s AI Search allows you to semantic-search your agreement database to instantly retrieve parameters.',
      });
    }

    // Fallback recommendation to guarantee at least 2 recommendations
    if (recs.length < 2) {
      recs.push({
        title: 'Enforce E-signature Compliance Boundaries',
        description: 'Ensure signed files comply with ESIGN, UETA, and eIDAS compliance frameworks, generating tamper-evident PDF audit files on execution.',
      });
    }

    return recs.slice(0, 3); // Max 3
  };

  const recommendations = getRecommendations();

  // Dynamic PDF Download Handler
  const handleDownloadPDF = () => {
    // TODO(Product): Optional — add email capture here before PDF download if lead-gen is desired later

    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(74, 32, 138); // purple primary
    doc.text('Signature Readiness Report', 20, 25);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(31, 41, 55); // dark gray
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 33);

    doc.setDrawColor(229, 231, 235);
    doc.line(20, 38, 190, 38);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(`Readiness Level: ${readinessLevel} (${readinessPercentage}%)`, 20, 48);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text('Here are the tailored recommendations based on your business assessment:', 20, 56);

    let yOffset = 68;
    recommendations.forEach((rec, idx) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${idx + 1}. ${rec.title}`, 20, yOffset);
      yOffset += 6;
      doc.setFont('helvetica', 'normal');

      const splitDesc = doc.splitTextToSize(rec.description, 170);
      doc.text(splitDesc, 20, yOffset);
      yOffset += (splitDesc.length * 5) + 8;
    });

    doc.line(20, yOffset, 190, yOffset);
    yOffset += 12;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(156, 163, 175);
    doc.text('Space Sign provides e-signature validity & AI-assisted contract review.', 20, yOffset);
    doc.text('Learn more and try it free at https://space-sign.ai', 20, yOffset + 5);

    doc.save('space-sign-readiness-report.pdf');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 pt-24 pb-20 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <ClipboardList className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Self-Assessment Tool</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              Is Your Business Ready for E-Signatures?
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Answer a few quick questions and get a personalized readiness score with recommendations to optimize your agreement workflows.
            </p>
          </motion.div>
        </div>
      </section>

      {/* QUIZ INTERACTIVE VIEW */}
      <section className="py-16">
        <div className="container mx-auto max-w-2xl px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key="quiz-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm"
              >
                {/* Progress bar */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Question {currentStep + 1} of {quizQuestions.length}
                  </span>
                  <span className="text-xs font-bold text-purple-650">
                    {Math.round(((currentStep) / quizQuestions.length) * 100)}% Complete
                  </span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full mb-8 overflow-hidden">
                  <div
                    className="bg-purple-650 h-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 leading-snug">
                  {quizQuestions[currentStep].question}
                </h3>

                {/* Options List */}
                <div className="space-y-3">
                  {quizQuestions[currentStep].options.map((opt, oIdx) => {
                    const isSelected = answers[currentStep] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(oIdx)}
                        className={`w-full flex items-center justify-between text-left p-4 rounded-xl border transition-all text-sm font-semibold cursor-pointer ${
                          isSelected
                            ? 'bg-purple-50/50 border-purple-600 dark:bg-purple-950/20 text-purple-700 dark:text-purple-300'
                            : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <span>{opt.text}</span>
                        {isSelected && <CheckCircle2 className="h-4.5 w-4.5 text-purple-650 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Action buttons */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100 dark:border-gray-850">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={answers[currentStep] === -1}
                    className="flex items-center gap-1.5 rounded-xl bg-purple-650 hover:bg-purple-700 text-white px-5 py-2.5 text-sm font-semibold shadow-md disabled:opacity-50 disabled:hover:bg-purple-650 cursor-pointer"
                  >
                    {currentStep === quizQuestions.length - 1 ? 'Show Results' : 'Next'}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="quiz-results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                
                {/* Score Panel */}
                <div className={`rounded-3xl border p-8 text-center ${readinessBg} shadow-sm`}>
                  <h3 className="text-xl font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Your Readiness Level
                  </h3>
                  <div className={`text-5xl font-black mb-2 ${readinessColor}`}>
                    {readinessLevel} ({readinessPercentage}%)
                  </div>
                  <p className="text-sm text-gray-650 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                    Based on your signature volume, storage workflow, and verification checks, you are at a **{readinessLevel.toLowerCase()} readiness stage** for e-signature adoption.
                  </p>
                </div>

                {/* Tailored Recommendations */}
                <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm space-y-6">
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <ClipboardList className="h-5 w-5 text-purple-600" />
                    Tailored Recommendations
                  </h3>

                  <div className="space-y-6">
                    {recommendations.map((rec, idx) => (
                      <div key={idx} className="flex gap-4 items-start">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-650 text-xs font-black shrink-0">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                            {rec.title}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                            {rec.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PDF & Reset buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-purple-650 hover:bg-purple-700 text-white py-3 text-sm font-semibold shadow-md cursor-pointer"
                  >
                    <Download className="h-4.5 w-4.5" />
                    Download Results PDF
                  </button>

                  <button
                    onClick={handleReset}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 py-3 text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Retake Quiz
                  </button>
                </div>

                {/* Space Sign CTA Card */}
                <div className="rounded-3xl border border-purple-200/80 dark:border-purple-900/40 bg-purple-50/20 dark:bg-purple-950/10 p-8 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-650 uppercase tracking-wider mb-2">
                    <Info className="h-3 w-3" />
                    Optimize with Space Sign
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Ready to digitize agreements?
                  </h3>
                  <p className="text-sm text-gray-650 dark:text-gray-400 max-w-xl mx-auto mb-6">
                    Space Sign provides legal compliance validity alongside AI contract reviews (Document Chat, Risk Flagging, and Semantic Search).
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="https://sign.spaceaiapp.com/signin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-102 transition-transform shadow-md"
                    >
                      Try Space Sign Free
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <Link
                      href="/request-a-demo"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-850 bg-white dark:bg-gray-900 px-6 py-3 font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      Book a Walkthrough
                    </Link>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* RELATED TRUST LINKS */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-855 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Trust Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Source Attribution
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Security Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/compliance" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Compliance Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/audit-trail-explained" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Audit Trail Explained
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/contract-template-library" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Contract Template Library
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
