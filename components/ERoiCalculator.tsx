'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  Calculator,
  Download,
  DollarSign,
  Clock,
  TrendingUp,
  FileText,
  Users,
  ArrowRight,
  Info,
  RefreshCw,
  Zap,
  Shield,
  BarChart3,
  BookOpen,
  ChevronRight,
} from 'lucide-react';

const INPUT_FIELDS = [
  {
    key: 'docVolume' as const,
    label: 'Monthly Document Volume',
    sublabel: 'Total documents requiring signature per month',
    icon: FileText,
    min: 10,
    max: 10000,
    step: 10,
    placeholder: '500',
  },
  {
    key: 'signTime' as const,
    label: 'Avg. Signing Time per Document',
    sublabel: 'Minutes from preparation to completed signature',
    icon: Clock,
    min: 1,
    max: 120,
    step: 1,
    placeholder: '15',
  },
  {
    key: 'hourlyRate' as const,
    label: 'Employee Hourly Rate',
    sublabel: 'Loaded cost per employee per hour (salary + benefits)',
    icon: DollarSign,
    min: 10,
    max: 300,
    step: 5,
    placeholder: '50',
  },
  {
    key: 'employeeCount' as const,
    label: 'Number of Employees Involved',
    sublabel: 'Staff who handle or sign documents regularly',
    icon: Users,
    min: 1,
    max: 500,
    step: 1,
    placeholder: '5',
  },
];

type InputKey = 'docVolume' | 'signTime' | 'hourlyRate' | 'employeeCount';

interface Inputs {
  docVolume: number;
  signTime: number;
  hourlyRate: number;
  employeeCount: number;
}

const defaultInputs: Inputs = {
  docVolume: 500,
  signTime: 15,
  hourlyRate: 50,
  employeeCount: 5,
};

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

function formatHours(value: number): string {
  if (value >= 2080) return `${(value / 2080).toFixed(1)} FTE yr`;
  if (value >= 1) return `${value.toFixed(0)} hrs`;
  return `${(value * 60).toFixed(0)} min`;
}

export default function ERoiCalculator(): React.JSX.Element {
  const [inputs, setInputs] = useState<Inputs>(defaultInputs);
  const [showResults, setShowResults] = useState(false);

  const updateInput = (key: InputKey, value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) {
      setInputs((prev) => ({ ...prev, [key]: 0 }));
      return;
    }
    const field = INPUT_FIELDS.find((f) => f.key === key)!;
    const clamped = Math.max(field.min, Math.min(field.max, num));
    setInputs((prev) => ({ ...prev, [key]: clamped }));
  };

  const results = useMemo(() => {
    const { docVolume, signTime, hourlyRate, employeeCount } = inputs;

    const monthlyHours = (docVolume * signTime) / 60;
    const annualLaborCost = monthlyHours * hourlyRate * 12;

    const esigTimeReduction = 0.8;
    const savedMinutesPerDoc = signTime * esigTimeReduction;
    const annualHoursSaved = (docVolume * savedMinutesPerDoc * 12) / 60;
    const annualTimeSavings = annualHoursSaved * hourlyRate;

    const errorSavings = annualLaborCost * 0.15;
    const annualPaperSavings = docVolume * 5 * 12;
    const totalAnnualSavings = annualTimeSavings + errorSavings + annualPaperSavings;

    const annualPlatformCost = 15 * employeeCount * 12;
    const netAnnualSavings = totalAnnualSavings - annualPlatformCost;

    const roi = annualPlatformCost > 0 ? ((netAnnualSavings / annualPlatformCost) * 100) : 0;
    const monthlySavings = totalAnnualSavings / 12;
    const paybackMonths = monthlySavings > 0 ? annualPlatformCost / monthlySavings : 0;

    return {
      annualLaborCost,
      totalAnnualSavings,
      netAnnualSavings,
      annualPlatformCost,
      roi: Math.round(roi),
      paybackMonths: Math.min(paybackMonths, 12),
      annualHoursSaved,
      annualDocs: docVolume * 12,
      annualTimeSavings,
      errorSavings,
      annualPaperSavings,
    };
  }, [inputs]);

  const handleCalculate = () => setShowResults(true);

  const handleReset = () => {
    setInputs(defaultInputs);
    setShowResults(false);
  };

  const handleSliderChange = (key: InputKey, value: string) => {
    updateInput(key, value);
    if (!showResults) setShowResults(true);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(124, 58, 237);
    doc.text('E-Signature ROI Analysis Report', 20, 25);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(31, 41, 55);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 20, 33);
    doc.text('Prepared by Space Sign', 20, 39);

    doc.setDrawColor(229, 231, 235);
    doc.line(20, 44, pageWidth - 20, 44);

    let y = 54;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(31, 41, 55);
    doc.text('Your Inputs', 20, y);
    y += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    [
      `Monthly Document Volume: ${inputs.docVolume.toLocaleString()} documents`,
      `Average Signing Time: ${inputs.signTime} minutes per document`,
      `Employee Hourly Rate: $${inputs.hourlyRate}/hour`,
      `Employees Involved: ${inputs.employeeCount}`,
    ].forEach((line) => {
      doc.setTextColor(75, 85, 99);
      doc.text(line, 25, y);
      y += 6;
    });

    y += 6;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, y, pageWidth - 20, y);
    y += 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('Financial Summary', 20, y);
    y += 12;

    [
      { label: 'Current Annual Signing Cost', value: formatCurrency(results.annualLaborCost), color: [220, 38, 38] as [number, number, number] },
      { label: 'Total Annual Savings', value: formatCurrency(results.totalAnnualSavings), color: [34, 197, 94] as [number, number, number] },
      { label: 'E-Signature Platform Cost', value: formatCurrency(results.annualPlatformCost), color: [234, 179, 8] as [number, number, number] },
      { label: 'Net Annual Savings', value: formatCurrency(results.netAnnualSavings), color: [124, 58, 237] as [number, number, number] },
    ].forEach((item) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(75, 85, 99);
      doc.text(item.label, 25, y);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...item.color);
      doc.text(item.value, 140, y);
      y += 8;
    });

    y += 4;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, y, pageWidth - 20, y);
    y += 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(31, 41, 55);
    doc.text('Key Metrics', 20, y);
    y += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    [
      `Return on Investment (ROI): ${results.roi}%`,
      `Payback Period: ${results.paybackMonths.toFixed(1)} months`,
      `Annual Hours Recovered: ${formatHours(results.annualHoursSaved)}`,
      `Documents Processed Annually: ${results.annualDocs.toLocaleString()}`,
    ].forEach((line) => {
      doc.setTextColor(75, 85, 99);
      doc.text(line, 25, y);
      y += 6;
    });

    y += 6;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, y, pageWidth - 20, y);
    y += 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('Savings Breakdown', 20, y);
    y += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    [
      { label: 'Time Savings (80% faster signing)', value: formatCurrency(results.annualTimeSavings) },
      { label: 'Error & Rework Reduction (15%)', value: formatCurrency(results.errorSavings) },
      { label: 'Paper, Printing & Courier Savings', value: formatCurrency(results.annualPaperSavings) },
    ].forEach((item) => {
      doc.setTextColor(75, 85, 99);
      doc.text(`${item.label}:`, 25, y);
      doc.setTextColor(31, 41, 55);
      doc.setFont('helvetica', 'bold');
      doc.text(item.value, 140, y);
      doc.setFont('helvetica', 'normal');
      y += 7;
    });

    y += 8;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, y, pageWidth - 20, y);
    y += 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(31, 41, 55);
    doc.text('Methodology', 20, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(107, 114, 128);
    [
      'E-signature time reduction: 80% based on industry benchmarks.',
      'Error/rework reduction: 15% of current labor cost.',
      'Paper/printing/courier: $5/document average.',
      'Platform cost: $15/user/month estimated average.',
      'All figures are estimates. Actual savings vary by organization.',
    ].forEach((line) => {
      const split = doc.splitTextToSize(line, pageWidth - 50);
      doc.text(split, 25, y);
      y += split.length * 4.5 + 2;
    });

    y += 10;
    doc.setDrawColor(229, 231, 235);
    doc.line(20, y, pageWidth - 20, y);
    y += 8;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(156, 163, 175);
    doc.text('Space Sign — AI-powered e-signatures & document intelligence.', 20, y);
    doc.text('https://space-sign.ai', 20, y + 5);

    doc.save('space-sign-roi-report.pdf');
  };

  const savingsBreakdown = [
    { label: 'Time Savings', desc: '80% faster signing process', value: results.annualTimeSavings, color: 'from-purple-500 to-indigo-500' },
    { label: 'Error Reduction', desc: 'Eliminate manual rework', value: results.errorSavings, color: 'from-amber-500 to-orange-500' },
    { label: 'Paper & Courier', desc: 'No more printing/mailing', value: results.annualPaperSavings, color: 'from-green-500 to-emerald-500' },
  ];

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
              <Calculator className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-semibold text-white">ROI Calculator</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              E-Signature{' '}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                ROI Calculator
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Input your document volume, signing time, and team costs to instantly
              compute annual savings, time recovered, and ROI from switching to
              digital signatures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* LEFT — Inputs */}
            <div className="lg:col-span-2 space-y-5">
              <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                  Your Numbers
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Adjust sliders or type values to see real-time results.
                </p>

                <div className="space-y-6">
                  {INPUT_FIELDS.map((field) => {
                    const Icon = field.icon;
                    const value = inputs[field.key];
                    return (
                      <div key={field.key}>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                            <Icon className="h-4 w-4 text-purple-500" />
                            {field.label}
                          </label>
                          <input
                            type="number"
                            value={value || ''}
                            onChange={(e) => updateInput(field.key, e.target.value)}
                            className="w-24 text-right text-sm font-bold text-gray-900 border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent tabular-nums"
                          />
                        </div>
                        <p className="text-xs text-gray-400 mb-2">{field.sublabel}</p>
                        <input
                          type="range"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={value}
                          onChange={(e) => handleSliderChange(field.key, e.target.value)}
                          className="w-full h-2 rounded-full appearance-none cursor-pointer bg-gray-100 accent-purple-600"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-medium">
                          <span>{field.min.toLocaleString()}</span>
                          <span>{field.max.toLocaleString()}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={handleCalculate}
                  className="w-full mt-8 flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white py-3 text-sm font-semibold shadow-md transition-colors cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  Calculate ROI
                </button>
              </div>

              {/* Assumptions */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  Assumptions
                </h4>
                <ul className="space-y-2 text-xs text-gray-500 leading-relaxed">
                  <li className="flex gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    E-signatures reduce signing time by ~80% (Forrester Research)
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    Manual error/rework accounts for ~15% of signing labor cost
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    Paper, printing, and courier costs estimated at $5 per document
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-400 mt-0.5">•</span>
                    Platform cost estimated at $15/user/month (industry average)
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT — Results */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {!showResults ? (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-12 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-purple-100 text-purple-500 mb-6">
                      <Calculator className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      See Your Potential Savings
                    </h3>
                    <p className="text-sm text-gray-500 max-w-sm mx-auto">
                      Adjust the inputs on the left and click &quot;Calculate ROI&quot; to see
                      your personalized cost savings, time recovered, and return on
                      investment.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    {/* Hero Metrics */}
                    <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-green-600" />
                          Your Results
                        </h2>
                        <button
                          onClick={handleReset}
                          className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          Reset
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200/60 p-5"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-green-600 mb-1">
                            Net Annual Savings
                          </p>
                          <p className="text-3xl sm:text-4xl font-black text-green-700 tabular-nums">
                            {formatCurrency(results.netAnnualSavings)}
                          </p>
                          <p className="text-xs text-green-600/70 mt-1">after platform costs</p>
                        </motion.div>

                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/60 p-5"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-1">
                            ROI
                          </p>
                          <p className="text-3xl sm:text-4xl font-black text-purple-700 tabular-nums">
                            {results.roi}%
                          </p>
                          <p className="text-xs text-purple-600/70 mt-1">return on investment</p>
                        </motion.div>

                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/60 p-5"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">
                            Time Recovered
                          </p>
                          <p className="text-3xl sm:text-4xl font-black text-amber-700 tabular-nums">
                            {formatHours(results.annualHoursSaved)}
                          </p>
                          <p className="text-xs text-amber-600/70 mt-1">per year</p>
                        </motion.div>

                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200/60 p-5"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                            Payback Period
                          </p>
                          <p className="text-3xl sm:text-4xl font-black text-blue-700 tabular-nums">
                            {results.paybackMonths.toFixed(1)}
                          </p>
                          <p className="text-xs text-blue-600/70 mt-1">months</p>
                        </motion.div>
                      </div>
                    </div>

                    {/* Cost Comparison */}
                    <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-purple-600" />
                        Cost Comparison
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-sm font-semibold text-gray-700">Current Annual Signing Cost</span>
                            <span className="text-sm font-bold text-red-600 tabular-nums">{formatCurrency(results.annualLaborCost)}</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-red-400 to-red-500 transition-all duration-700" style={{ width: '100%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-sm font-semibold text-gray-700">With E-Signatures (net)</span>
                            <span className="text-sm font-bold text-green-600 tabular-nums">
                              {formatCurrency(Math.max(0, results.annualLaborCost - results.netAnnualSavings))}
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-700"
                              style={{
                                width: `${Math.max(5, ((results.annualLaborCost - results.netAnnualSavings) / results.annualLaborCost) * 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-3 rounded-xl bg-green-50 border border-green-100">
                        <p className="text-sm text-green-800 font-medium">
                          <span className="font-bold">{((results.netAnnualSavings / results.annualLaborCost) * 100).toFixed(0)}% cost reduction</span> — you save {formatCurrency(results.netAnnualSavings)} annually after platform fees.
                        </p>
                      </div>
                    </div>

                    {/* Savings Breakdown */}
                    <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-5 flex items-center gap-2">
                        <Zap className="h-4 w-4 text-amber-500" />
                        Savings Breakdown
                      </h3>

                      <div className="space-y-4">
                        {savingsBreakdown.map((item, idx) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
                          >
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}>
                              <DollarSign className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900">{item.label}</p>
                              <p className="text-xs text-gray-500">{item.desc}</p>
                            </div>
                            <p className="text-lg font-black text-gray-900 tabular-nums shrink-0">
                              {formatCurrency(item.value)}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-5 pt-5 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-sm font-bold text-gray-900">Total Annual Savings</span>
                        <span className="text-xl font-black text-purple-700 tabular-nums">
                          {formatCurrency(results.totalAnnualSavings)}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={handleDownloadPDF}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white py-3.5 text-sm font-semibold shadow-md transition-colors cursor-pointer"
                      >
                        <Download className="h-5 w-5" />
                        Download PDF Report
                      </button>
                      <Link
                        href="/request-a-demo"
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 py-3.5 text-sm font-semibold text-gray-700 transition-colors"
                      >
                        Book a Demo
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    {/* CTA */}
                    <div className="rounded-3xl border border-purple-200/80 bg-purple-50/30 p-6 sm:p-8 text-center">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-600 uppercase tracking-wider mb-2">
                        <Shield className="h-3 w-3" />
                        Powered by Space Sign
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Ready to realize these savings?
                      </h3>
                      <p className="text-sm text-gray-600 max-w-xl mx-auto mb-5">
                        Space Sign provides automated templates, AI-powered review,
                        real-time tracking, and legally-binding e-signatures — all in
                        one platform.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                          href="https://sign.spaceaiapp.com/signin"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-[1.02] transition-transform shadow-md"
                        >
                          Try Space Sign Free
                          <ArrowRight className="h-4 w-4" />
                        </a>
                        <Link
                          href="/pricing"
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                        >
                          View Pricing
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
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
                href="/tools/workflow-benchmark"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
              >
                Document Workflow Benchmark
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
