'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Download,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Info,
  TrendingUp,
  Award,
  Building2,
  Users,
  FileText,
} from 'lucide-react';
import {
  benchmarkQuestions,
  maturityLevels,
  industryBenchmarks,
  type BenchmarkRecommendation,
} from '@/data/workflow-benchmark';

const maxPossibleScore = benchmarkQuestions.reduce((sum, q) => {
  return sum + Math.max(...q.options.map((o) => o.points));
}, 0);

export default function DocumentWorkflowBenchmark(): React.JSX.Element {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(
    new Array(benchmarkQuestions.length).fill(-1)
  );
  const [showResults, setShowResults] = useState(false);

  const handleSelectOption = (optionIndex: number) => {
    const updated = [...answers];
    updated[currentStep] = optionIndex;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentStep < benchmarkQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers(new Array(benchmarkQuestions.length).fill(-1));
    setShowResults(false);
  };

  // Scoring
  const totalScore = answers.reduce((acc, optIdx, qIdx) => {
    if (optIdx === -1) return acc;
    return acc + benchmarkQuestions[qIdx].options[optIdx].points;
  }, 0);

  const efficiencyPercentage = Math.round((totalScore / maxPossibleScore) * 100);

  // Maturity level
  const currentMaturity =
    maturityLevels.find(
      (l) =>
        efficiencyPercentage >= parseInt(l.range.split('–')[0]) &&
        efficiencyPercentage <= parseInt(l.range.split('–')[1])
    ) || maturityLevels[0];

  // Determine which maturity based on percentage
  const getMaturityLevel = () => {
    if (efficiencyPercentage <= 25) return maturityLevels[0];
    if (efficiencyPercentage <= 50) return maturityLevels[1];
    if (efficiencyPercentage <= 75) return maturityLevels[2];
    return maturityLevels[3];
  };
  const maturity = getMaturityLevel();

  // Industry benchmark comparison
  const closestIndustry = industryBenchmarks.reduce((prev, curr) =>
    Math.abs(curr.score - efficiencyPercentage) <
    Math.abs(prev.score - efficiencyPercentage)
      ? curr
      : prev
  );

  // Gauge angle (0-180 degrees for semicircle)
  const gaugeAngle = (efficiencyPercentage / 100) * 180;

  // Recommendations
  const getRecommendations = (): BenchmarkRecommendation[] => {
    const recs: BenchmarkRecommendation[] = [];

    if (answers[0] <= 1) {
      recs.push({
        title: 'Centralize Document Operations',
        description:
          'With a small or solo team, a centralized e-signature platform eliminates the overhead of managing multiple tools and manual handoffs.',
        priority: 'high',
      });
    }

    if (answers[1] <= 1) {
      recs.push({
        title: 'Automate High-Volume Document Generation',
        description:
          'Template-driven workflows with dynamic field mapping can cut per-document creation time by 60–80%, even at lower volumes.',
        priority: 'medium',
      });
    }

    if (answers[2] <= 1) {
      recs.push({
        title: 'Accelerate Turnaround with Automated Reminders',
        description:
          'Documents stuck for 3+ days typically lack follow-up automation. Built-in reminder sequences and escalation paths reduce turnaround by 50%.',
        priority: 'high',
      });
    }

    if (answers[3] <= 1) {
      recs.push({
        title: 'Replace Paper/PDF Signing with Legally-Binding E-Signatures',
        description:
          'Manual print-scan workflows are error-prone and slow. Digital signatures with audit trails provide legal validity and 90% faster completion.',
        priority: 'high',
      });
    }

    if (answers[4] <= 1) {
      recs.push({
        title: 'Implement Real-Time Document Tracking',
        description:
          'Manual follow-ups create bottlenecks. Real-time dashboards showing sent/viewed/signed status give your team visibility and reduce deal lag.',
        priority: 'medium',
      });
    }

    if (answers[5] <= 1) {
      recs.push({
        title: 'Adopt Standardized Document Templates',
        description:
          'Creating documents from scratch wastes time and introduces inconsistencies. Pre-approved templates with fillable fields ensure accuracy and speed.',
        priority: 'medium',
      });
    }

    if (answers[6] <= 1) {
      recs.push({
        title: 'Build a Searchable Document Repository',
        description:
          'Documents in email threads or scattered folders are hard to retrieve. A centralized repository with tagging and full-text search saves hours each week.',
        priority: 'medium',
      });
    }

    if (answers[7] >= 2) {
      recs.push({
        title: 'Strengthen Compliance with Automated Audit Trails',
        description:
          'Regulated industries need tamper-evident records. Automated audit trails capture who signed what, when, and from where — with cryptographic proof.',
        priority: 'high',
      });
    }

    if (answers[8] <= 1) {
      recs.push({
        title: 'Upgrade the External Signing Experience',
        description:
          'A clunky signing process for clients and vendors delays deals. Branded signing portals and one-click signing links improve completion rates by 30%.',
        priority: 'low',
      });
    }

    if (answers[9] <= 1) {
      recs.push({
        title: 'Enable Collaborative Review Before Signing',
        description:
          'Email-based versioning leads to lost context. In-tool review workflows with redlining, comments, and approval chains keep everyone aligned.',
        priority: 'low',
      });
    }

    // Fallback
    if (recs.length < 2) {
      recs.push({
        title: 'Enforce E-Signature Compliance Standards',
        description:
          'Ensure all signed documents meet ESIGN, UETA, and eIDAS requirements with built-in compliance validation and tamper-evident audit logs.',
        priority: 'medium',
      });
    }

    return recs.slice(0, 4);
  };

  const recommendations = getRecommendations();

  const priorityConfig = {
    high: { label: 'High Priority', color: 'bg-red-100 text-red-700 border-red-200' },
    medium: { label: 'Medium Priority', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    low: { label: 'Low Priority', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  };

  // PDF Download
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(124, 58, 237);
    doc.text('Document Workflow Benchmark Report', 20, 25);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(31, 41, 55);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 33);

    doc.setDrawColor(229, 231, 235);
    doc.line(20, 38, 190, 38);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(`Efficiency Score: ${efficiencyPercentage}%`, 20, 48);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Maturity Level: ${maturity.level}`, 20, 56);

    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128);
    doc.text(
      maturity.description,
      20,
      64,
      { maxWidth: 170 }
    );

    let yOffset = 80;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, yOffset, 190, yOffset);
    yOffset += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(31, 41, 55);
    doc.text('Industry Benchmarks', 20, yOffset);
    yOffset += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    industryBenchmarks.slice(0, 5).forEach((b) => {
      doc.setTextColor(75, 85, 99);
      doc.text(`${b.name}: ${b.score}%`, 25, yOffset);
      yOffset += 6;
    });

    yOffset += 8;
    doc.line(20, yOffset, 190, yOffset);
    yOffset += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(31, 41, 55);
    doc.text('Prioritized Recommendations', 20, yOffset);
    yOffset += 8;

    recommendations.forEach((rec, idx) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(31, 41, 55);
      doc.text(
        `${idx + 1}. [${rec.priority.toUpperCase()}] ${rec.title}`,
        25,
        yOffset
      );
      yOffset += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(107, 114, 128);
      const splitDesc = doc.splitTextToSize(rec.description, 160);
      doc.text(splitDesc, 25, yOffset);
      yOffset += splitDesc.length * 4.5 + 5;
    });

    doc.line(20, yOffset, 190, yOffset);
    yOffset += 10;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(156, 163, 175);
    doc.text(
      'Space Sign — AI-powered e-signatures & document intelligence.',
      20,
      yOffset
    );
    doc.text('https://space-sign.ai', 20, yOffset + 5);

    doc.save('space-sign-workflow-benchmark.pdf');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 pb-20">
      {/* HERO */}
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
              <BarChart3 className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-semibold text-white">
                Workflow Assessment
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              Document Workflow Benchmark
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Answer 10 quick questions about your document processes to receive
              a personalized efficiency score, industry comparison, maturity
              rating, and actionable recommendations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* QUIZ / RESULTS */}
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key="quiz-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm"
              >
                {/* Progress */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Question {currentStep + 1} of{' '}
                    {benchmarkQuestions.length}
                  </span>
                  <span className="text-xs font-bold text-purple-600">
                    {Math.round(
                      (currentStep / benchmarkQuestions.length) * 100
                    )}
                    % Complete
                  </span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full mb-8 overflow-hidden">
                  <div
                    className="bg-purple-600 h-full transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / benchmarkQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                {/* Question */}
                <h3 className="text-xl font-bold text-gray-900 mb-1 leading-snug">
                  {benchmarkQuestions[currentStep].question}
                </h3>
                {benchmarkQuestions[currentStep].subtitle && (
                  <p className="text-sm text-gray-500 mb-6">
                    {benchmarkQuestions[currentStep].subtitle}
                  </p>
                )}

                {/* Options */}
                <div className="space-y-3">
                  {benchmarkQuestions[currentStep].options.map((opt, oIdx) => {
                    const isSelected = answers[currentStep] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(oIdx)}
                        className={`w-full flex items-center justify-between text-left p-4 rounded-xl border transition-all text-sm font-semibold cursor-pointer ${
                          isSelected
                            ? 'bg-purple-50 border-purple-600 text-purple-700'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span>{opt.text}</span>
                        {isSelected && (
                          <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Nav buttons */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={answers[currentStep] === -1}
                    className="flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 text-sm font-semibold shadow-md disabled:opacity-50 disabled:hover:bg-purple-600 cursor-pointer"
                  >
                    {currentStep === benchmarkQuestions.length - 1
                      ? 'Show Results'
                      : 'Next'}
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
                {/* Score + Maturity Panel */}
                <div
                  className={`rounded-3xl border p-8 text-center ${maturity.bgColor} ${maturity.borderColor} shadow-sm`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-gray-200/60 px-3 py-1 mb-4">
                    <Award className="h-4 w-4 text-amber-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Workflow Assessment
                    </span>
                  </div>

                  {/* Gauge */}
                  <div className="relative w-56 h-32 mx-auto mb-6">
                    <svg viewBox="0 0 200 110" className="w-full h-full">
                      {/* Background arc */}
                      <path
                        d="M 10 100 A 90 90 0 0 1 190 100"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />
                      {/* Filled arc */}
                      <path
                        d="M 10 100 A 90 90 0 0 1 190 100"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray={`${(gaugeAngle / 180) * 283} 283`}
                        className={`${maturity.color} transition-all duration-1000`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
                      <span
                        className={`text-4xl font-black ${maturity.color}`}
                      >
                        {efficiencyPercentage}%
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Efficiency Score
                  </h3>
                  <div
                    className={`text-2xl font-extrabold ${maturity.color} mb-3`}
                  >
                    {maturity.level} Maturity
                  </div>
                  <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
                    {maturity.description}
                  </p>
                </div>

                {/* Industry Benchmarks */}
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                    <Building2 className="h-5 w-5 text-indigo-600" />
                    Industry Benchmark Comparison
                  </h3>

                  <div className="space-y-4">
                    {/* User's score */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-bold text-gray-900">
                          Your Score
                        </span>
                        <span className={`text-sm font-bold ${maturity.color}`}>
                          {efficiencyPercentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-5 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            efficiencyPercentage >= 50
                              ? 'bg-gradient-to-r from-purple-500 to-indigo-500'
                              : 'bg-gradient-to-r from-amber-500 to-orange-500'
                          }`}
                          style={{ width: `${efficiencyPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Industry benchmarks */}
                    {industryBenchmarks.map((b) => (
                      <div key={b.name}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-500">
                            {b.name}
                          </span>
                          <span className="text-xs font-semibold text-gray-600">
                            {b.score}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-gray-300 h-full rounded-full transition-all duration-500"
                            style={{ width: `${b.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                    <p className="text-sm text-indigo-800">
                      <span className="font-bold">Closest benchmark:</span>{' '}
                      {closestIndustry.name} ({closestIndustry.score}%).{' '}
                      {efficiencyPercentage > closestIndustry.score
                        ? `You score ${efficiencyPercentage - closestIndustry.score} points above this benchmark.`
                        : efficiencyPercentage < closestIndustry.score
                          ? `There is a ${closestIndustry.score - efficiencyPercentage}-point gap to close.`
                          : 'You are right on par with this benchmark.'}
                    </p>
                  </div>
                </div>

                {/* Prioritized Recommendations */}
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm space-y-6">
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <TrendingUp className="h-5 w-5 text-purple-600" />
                    Prioritized Recommendations
                  </h3>

                  <div className="space-y-5">
                    {recommendations.map((rec, idx) => (
                      <div
                        key={idx}
                        className="flex gap-4 items-start p-4 rounded-xl bg-gray-50 border border-gray-100"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-700 text-xs font-black shrink-0">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-900 text-sm">
                              {rec.title}
                            </h4>
                            <span
                              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold border ${priorityConfig[rec.priority].color}`}
                            >
                              {priorityConfig[rec.priority].label}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {rec.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    {
                      icon: Users,
                      label: 'Team Size',
                      value:
                        benchmarkQuestions[0].options[answers[0]]?.text.split(
                          '('
                        )[0] || '—',
                    },
                    {
                      icon: FileText,
                      label: 'Monthly Volume',
                      value:
                        benchmarkQuestions[1].options[answers[1]]?.text.split(
                          '('
                        )[0] || '—',
                    },
                    {
                      icon: TrendingUp,
                      label: 'Turnaround',
                      value:
                        benchmarkQuestions[2].options[answers[2]]?.text.split(
                          '('
                        )[0] || '—',
                    },
                    {
                      icon: Award,
                      label: 'Maturity',
                      value: maturity.level,
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm"
                    >
                      <stat.icon className="h-5 w-5 text-purple-500 mx-auto mb-2" />
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white py-3 text-sm font-semibold shadow-md cursor-pointer"
                  >
                    <Download className="h-5 w-5" />
                    Download PDF Report
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 py-3 text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Retake Assessment
                  </button>
                </div>

                {/* CTA */}
                <div className="rounded-3xl border border-purple-200/80 bg-purple-50/20 p-8 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-600 uppercase tracking-wider mb-2">
                    <Info className="h-3 w-3" />
                    Optimize with Space Sign
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Ready to elevate your document workflow?
                  </h3>
                  <p className="text-sm text-gray-600 max-w-xl mx-auto mb-6">
                    Space Sign provides automated templates, AI-powered review,
                    real-time tracking, and legally-binding e-signatures — all in
                    one platform.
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
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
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

      {/* RELATED LINKS */}
      <section className="py-12 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Resources
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/tools/esign-roi-calculator"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
              >
                E-Signature ROI Calculator
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/compliance-checker"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
              >
                Compliance Checker
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/template-library"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
              >
                Contract Template Library
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signature-readiness-checklist"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
              >
                Signature Readiness Checklist
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
