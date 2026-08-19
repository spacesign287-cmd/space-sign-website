'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle,
  Info,
  ArrowRight,
  Download,
  Sparkles,
  Lock,
  Search,
  X,
  File,
  RefreshCw,
  PenTool,
  Key,
  Hash,
  Link,
  Clock,
  Shield,
  Scan,
  Layout,
  Package,
  Scale,
  Gavel,
  Fingerprint,
  ChevronDown,
  ChevronRight,
  ShieldAlert,
  BadgeCheck,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './AuthModal';
import {
  simulateVerification,
  simulateIdVerification,
  type VerificationResult,
  type VerificationCheckResult,
  type TamperIndicator,
} from '@/data/document-verification-data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PenTool,
  Key,
  Hash,
  Link,
  Clock,
  ShieldCheck,
  Shield,
  FileCheck: FileText,
  Scan,
  Timeline: Clock,
  Layout,
  Package,
  Scale,
  Gavel,
};

const categoryConfig: Record<
  string,
  { label: string; color: string; bgColor: string; borderColor: string; icon: React.ComponentType<{ className?: string }> }
> = {
  signature: { label: 'Signature', color: 'text-purple-700', bgColor: 'bg-purple-50', borderColor: 'border-purple-200', icon: PenTool },
  certificate: { label: 'Certificate', color: 'text-blue-700', bgColor: 'bg-blue-50', borderColor: 'border-blue-200', icon: Link },
  tamper: { label: 'Tamper Detection', color: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-200', icon: Scan },
  integrity: { label: 'Integrity', color: 'text-emerald-700', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200', icon: ShieldCheck },
  compliance: { label: 'Compliance', color: 'text-indigo-700', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-200', icon: Scale },
};

const statusConfig = {
  pass: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', icon: CheckCircle, label: 'Passed' },
  warning: { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', icon: AlertTriangle, label: 'Warning' },
  fail: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: X, label: 'Failed' },
  info: { color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200', icon: Info, label: 'Info' },
};

const tamperSeverityConfig = {
  pass: { color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle },
  warning: { color: 'text-amber-600', bg: 'bg-amber-100', icon: AlertTriangle },
  fail: { color: 'text-red-600', bg: 'bg-red-100', icon: X },
};

const gradeConfig: Record<string, { color: string; bg: string; gradient: string }> = {
  A: { color: 'text-green-600', bg: 'bg-green-100', gradient: 'from-green-500 to-emerald-600' },
  B: { color: 'text-emerald-600', bg: 'bg-emerald-100', gradient: 'from-emerald-500 to-teal-600' },
  C: { color: 'text-amber-600', bg: 'bg-amber-100', gradient: 'from-amber-500 to-yellow-600' },
  D: { color: 'text-orange-600', bg: 'bg-orange-100', gradient: 'from-orange-500 to-red-500' },
  F: { color: 'text-red-600', bg: 'bg-red-100', gradient: 'from-red-500 to-rose-600' },
};

const fileTypes = [
  { ext: 'PDF', mime: 'application/pdf', icon: FileText, color: 'text-red-500' },
  { ext: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', icon: File, color: 'text-blue-500' },
  { ext: 'TXT', mime: 'text/plain', icon: FileText, color: 'text-gray-500' },
];

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <span>
      {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value)}
      {suffix}
    </span>
  );
}

function TrustScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference * 0.75;
  const getColor = (s: number) => {
    if (s >= 90) return '#22c55e';
    if (s >= 75) return '#10b981';
    if (s >= 60) return '#eab308';
    if (s >= 40) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width="160" height="135" viewBox="0 0 160 135">
        <circle
          cx="80"
          cy="72"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform="rotate(135, 80, 72)"
        />
        <motion.circle
          cx="80"
          cy="72"
          r="45"
          fill="none"
          stroke={getColor(score)}
          strokeWidth="10"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          strokeLinecap="round"
          transform="rotate(135, 80, 72)"
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-3xl font-extrabold text-gray-900">
          <AnimatedNumber value={score} suffix="/100" />
        </span>
        <p className="text-[10px] text-gray-500 font-medium mt-0.5">Trust Score</p>
      </div>
    </div>
  );
}

function CheckRow({ result, index }: { result: VerificationCheckResult; index: number }) {
  const status = statusConfig[result.status];
  const StatusIcon = status.icon;
  const CheckIcon = iconMap[result.check.icon] || FileText;

  return (
    <motion.div
      className={`flex items-start gap-3 p-3 rounded-xl border ${status.border} ${status.bg} relative overflow-hidden`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <div className={`p-1.5 rounded-lg bg-white/80 ${status.color} flex-shrink-0 mt-0.5`}>
        <CheckIcon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-semibold text-gray-900 text-sm">{result.check.name}</h4>
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${status.bg} ${status.color} ${status.border} border flex-shrink-0`}>
            <StatusIcon className="h-3 w-3" />
            {status.label}
          </span>
        </div>
        <p className="text-xs text-gray-600 mt-1">{result.message}</p>
        {result.details && (
          <p className="text-[11px] text-gray-400 mt-1 font-mono truncate">{result.details}</p>
        )}
      </div>
    </motion.div>
  );
}

function TamperIndicatorCard({ indicator }: { indicator: TamperIndicator }) {
  const config = tamperSeverityConfig[indicator.severity];
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl ${config.bg}`}>
      <div className={`p-2 rounded-lg bg-white/80 ${config.color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm">{indicator.name}</p>
        <p className="text-xs text-gray-600">{indicator.description}</p>
      </div>
      <span className={`text-xs font-bold uppercase ${config.color}`}>
        {indicator.severity}
      </span>
    </div>
  );
}

export default function DocumentAuthenticationVerifier() {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'id' | 'upload'>('id');
  const [documentId, setDocumentId] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    signature: true,
    certificate: true,
    tamper: true,
    integrity: true,
    compliance: true,
  });
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const pendingVerifyRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const latestFileRef = useRef<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFile = e.dataTransfer.files[0];
      latestFileRef.current = newFile;
      setFile(newFile);
      setResult(null);
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFile = e.target.files[0];
      latestFileRef.current = newFile;
      setFile(newFile);
      setResult(null);
    }
  }, []);

  const runVerification = useCallback(async () => {
    setIsVerifying(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 1800));

      let verificationResult: VerificationResult;
      if (activeTab === 'id' && documentId.trim()) {
        verificationResult = simulateIdVerification(documentId.trim());
      } else if (activeTab === 'upload' && file) {
        verificationResult = simulateVerification(
          file.name,
          file.size < 1024 * 1024
            ? `${(file.size / 1024).toFixed(1)} KB`
            : `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
          file.type || 'unknown'
        );
      } else {
        setIsVerifying(false);
        return;
      }

      setResult(verificationResult);
    } catch {
      // Silently handle verification errors
    } finally {
      setIsVerifying(false);
    }
  }, [activeTab, documentId, file]);

  const handleVerifyClick = useCallback(() => {
    if (isVerifying) return;
    if (activeTab === 'id' && !documentId.trim()) return;
    if (activeTab === 'upload' && !file) return;

    if (!isAuthenticated) {
      pendingVerifyRef.current = true;
      setShowAuthModal(true);
      return;
    }

    runVerification();
  }, [activeTab, documentId, file, isVerifying, isAuthenticated, runVerification]);

  const handleAuthSuccess = useCallback(() => {
    setShowAuthModal(false);
    if (pendingVerifyRef.current) {
      pendingVerifyRef.current = false;
      runVerification();
    }
  }, [runVerification]);

  const resetVerification = useCallback(() => {
    setDocumentId('');
    setFile(null);
    setResult(null);
    latestFileRef.current = null;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const toggleCategory = useCallback((cat: string) => {
    setExpandedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }, []);

  const groupedChecks = result
    ? result.checks.reduce<Record<string, VerificationCheckResult[]>>((acc, cr) => {
        const cat = cr.check.category;
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(cr);
        return acc;
      }, {})
    : {};

  const categoryOrder = ['signature', 'certificate', 'tamper', 'integrity', 'compliance'];

  const generatePDFReport = useCallback(async () => {
    if (!result) return;
    setPdfGenerating(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, pageWidth, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('Document Authentication Report', pageWidth / 2, 20, { align: 'center' });
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('SpaceSign | space-sign.ai', pageWidth / 2, 30, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 37, { align: 'center' });

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Verification Summary', 20, 58);
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 61, pageWidth - 20, 61);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const summaryRows: [string, string][] = [
        ['Document ID', result.documentInfo.documentId],
        ['File Name', result.documentInfo.fileName],
        ['Trust Score', `${result.overallScore}/100`],
        ['Trust Level', `${result.trustLevel.level} - ${result.trustLevel.label}`],
        ['Signature Valid', result.signatureValid ? 'Yes' : 'No'],
        ['Certificate Status', result.certificateStatus.label],
        ['Verification Time', new Date(result.timestamp).toLocaleString()],
      ];

      let y = 68;
      summaryRows.forEach(([label, value]) => {
        doc.setFont('helvetica', 'normal');
        doc.text(label, 25, y);
        doc.setFont('helvetica', 'bold');
        doc.text(value, 120, y);
        y += 8;
      });

      y += 5;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Tamper Evidence', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      result.tamperIndicators.forEach((ti) => {
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(`${ti.name}: ${ti.severity.toUpperCase()}`, 25, y);
        y += 5;
        doc.setFont('helvetica', 'normal');
        doc.text(ti.description, 30, y);
        y += 8;
      });

      y += 5;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Detailed Checks', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      result.checks.forEach((cr) => {
        if (y > 255) {
          doc.addPage();
          y = 20;
        }
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(`[${cr.status.toUpperCase()}] ${cr.check.name}`, 25, y);
        y += 5;
        doc.setFont('helvetica', 'normal');
        doc.text(cr.message, 30, y);
        y += 8;
      });

      doc.setFillColor(245, 245, 250);
      doc.rect(0, 260, pageWidth, 37, 'F');
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text('This report is generated by SpaceSign Document Authentication Verifier.', pageWidth / 2, 272, { align: 'center' });
      doc.text('For more information, visit space-sign.ai', pageWidth / 2, 278, { align: 'center' });
      doc.text(`\u00a9 ${new Date().getFullYear()} Space AI Inc. All rights reserved.`, pageWidth / 2, 284, { align: 'center' });

      doc.save('SpaceSign-Authentication-Report.pdf');
    } catch {
      // Silently handle PDF generation errors
    } finally {
      setPdfGenerating(false);
    }
  }, [result]);

  const acceptedTypes = fileTypes.map((f) => f.mime).join(',');

  return (
    <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      {/* HERO */}
      <motion.div
        className="text-center max-w-4xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 rounded-full bg-indigo-100/80 border border-indigo-200/50 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <Fingerprint className="h-4 w-4 text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-800">Free Verification Tool</span>
        </motion.div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Document Authentication{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Verifier
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Verify document signatures, check certificate status, and detect tampering.
          Get instant trust verification with comprehensive authentication reports.
        </p>
      </motion.div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 mb-16">
        {/* INPUT PANEL */}
        <motion.div
          className="xl:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Search className="h-5 w-5 text-indigo-500" />
                Verify Document
              </h2>
              {result && (
                <motion.button
                  onClick={resetVerification}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reset
                </motion.button>
              )}
            </div>

            {/* Tab Switcher */}
            <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
              {[
                { key: 'id' as const, label: 'Document ID', icon: Hash },
                { key: 'upload' as const, label: 'File Upload', icon: Upload },
              ].map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setResult(null);
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
                      activeTab === tab.key
                        ? 'bg-white text-indigo-700 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <TabIcon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'id' ? (
                <motion.div
                  key="id-tab"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Document ID
                  </label>
                  <input
                    type="text"
                    value={documentId}
                    onChange={(e) => {
                      setDocumentId(e.target.value);
                      setResult(null);
                    }}
                    placeholder="e.g. DOC-A1B2C3-X9Y8"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 font-mono text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    Enter a document ID from your SpaceSign records
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="upload-tab"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                      dragActive
                        ? 'border-indigo-400 bg-indigo-50'
                        : file
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 bg-gray-50 hover:border-indigo-300 hover:bg-indigo-50/50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept={acceptedTypes}
                      onChange={handleFileChange}
                    />

                    {file ? (
                      <div className="space-y-3">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-green-100 flex items-center justify-center">
                          <FileText className="h-8 w-8 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 truncate max-w-[200px] mx-auto">{file.name}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                            latestFileRef.current = null;
                            setResult(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700"
                        >
                          <X className="h-4 w-4" />
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center">
                          <Upload className="h-8 w-8 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-700">
                            Drag & drop your document here
                          </p>
                          <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          {fileTypes.map((type) => {
                            const Icon = type.icon;
                            return (
                              <span
                                key={type.ext}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-gray-200 text-xs font-medium ${type.color}`}
                              >
                                <Icon className="h-3 w-3" />
                                {type.ext}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Verify Button */}
            <motion.button
              onClick={handleVerifyClick}
              disabled={isVerifying || (activeTab === 'id' && !documentId.trim()) || (activeTab === 'upload' && !file)}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-lg shadow-lg shadow-indigo-500/25 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden"
              whileHover={
                !isVerifying && ((activeTab === 'id' && documentId.trim()) || (activeTab === 'upload' && file))
                  ? { scale: 1.02, boxShadow: '0 20px 40px -12px rgba(99, 102, 241, 0.4)' }
                  : {}
              }
              whileTap={
                !isVerifying && ((activeTab === 'id' && documentId.trim()) || (activeTab === 'upload' && file))
                  ? { scale: 0.98 }
                  : {}
              }
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
              <ShieldCheck className="h-5 w-5 relative z-10" />
              <span className="relative z-10">{isVerifying ? 'Verifying...' : 'Verify Document'}</span>
            </motion.button>

            <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
              <Lock className="h-3 w-3" />
              Your file is processed locally and never uploaded
            </p>

            {/* Features List */}
            <div className="mt-8 space-y-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">We Verify</p>
              {[
                { icon: PenTool, label: 'Digital signature validity', color: 'text-purple-500' },
                { icon: Link, label: 'Certificate chain status', color: 'text-blue-500' },
                { icon: Scan, label: 'Tamper-evidence indicators', color: 'text-amber-500' },
                { icon: Scale, label: 'Regulatory compliance', color: 'text-indigo-500' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg bg-gray-50 ${item.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* RESULTS PANEL */}
        <motion.div
          className="xl:col-span-3"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {isVerifying ? (
              <motion.div
                key="verifying"
                className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-indigo-100 flex items-center justify-center mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      <Search className="h-10 w-10 text-indigo-600" />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Verifying Document...</h3>
                  <p className="text-gray-500 mb-6">Checking signature validity, certificate status, and integrity</p>
                  <div className="max-w-xs mx-auto space-y-3">
                    {[
                      'Validating digital signature...',
                      'Checking certificate chain...',
                      'Verifying document hash...',
                      'Scanning for tampering...',
                      'Generating report...',
                    ].map((step, i) => (
                      <motion.div
                        key={step}
                        className="flex items-center gap-3 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.4 }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-indigo-500"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 0.5, delay: i * 0.4 }}
                        />
                        <span className="text-gray-600">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : result ? (
              <motion.div
                key="results"
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {/* Trust Score Card */}
                <div className={`bg-gradient-to-r ${gradeConfig[result.trustLevel.level].gradient} rounded-2xl shadow-sm overflow-hidden text-white`}>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-white/80 text-sm font-medium">Overall Trust Score</p>
                        <div className="flex items-baseline gap-3 mt-1">
                          <span className="text-5xl font-extrabold">{result.overallScore}</span>
                          <span className="text-white/70 text-lg">/100</span>
                        </div>
                        <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm">
                          <BadgeCheck className="h-5 w-5" />
                          <span className="text-sm font-bold">
                            Grade {result.trustLevel.level} — {result.trustLevel.label}
                          </span>
                        </div>
                        <p className="text-sm text-white/70 mt-3 max-w-md">{result.trustLevel.description}</p>
                      </div>
                      <div className="hidden sm:block flex-shrink-0 ml-6">
                        <TrustScoreGauge score={result.overallScore} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Document Info */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-indigo-500" />
                      Document Information
                    </h3>
                    <motion.button
                      onClick={generatePDFReport}
                      disabled={pdfGenerating}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-sm transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {pdfGenerating ? (
                        <div className="h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      Export Report
                    </motion.button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: 'Document ID', value: result.documentInfo.documentId },
                      { label: 'File Type', value: result.documentInfo.fileType },
                      { label: 'File Size', value: result.documentInfo.fileSize },
                      { label: 'Pages', value: result.documentInfo.pages ? String(result.documentInfo.pages) : 'N/A' },
                    ].map((item) => (
                      <div key={item.label}>
                        <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">{item.label}</p>
                        <p className="text-sm font-semibold text-gray-900 mt-0.5 truncate font-mono">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Signature + Certificate Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Signature Status */}
                  <div className={`rounded-2xl border p-5 ${result.signatureValid ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-xl ${result.signatureValid ? 'bg-green-100' : 'bg-red-100'}`}>
                        <PenTool className={`h-5 w-5 ${result.signatureValid ? 'text-green-600' : 'text-red-600'}`} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Digital Signature</p>
                        <p className={`text-xs font-semibold ${result.signatureValid ? 'text-green-600' : 'text-red-600'}`}>
                          {result.signatureValid ? 'Valid' : 'Invalid / Not Found'}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs text-gray-600">
                        <span className="font-semibold">Algorithm:</span> ECDSA P-256 with SHA-256
                      </p>
                      <p className="text-xs text-gray-600">
                        <span className="font-semibold">Strength:</span> NIST SP 800-57 compliant
                      </p>
                    </div>
                  </div>

                  {/* Certificate Status */}
                  <div className={`rounded-2xl border p-5 ${result.certificateStatus.borderColor} ${result.certificateStatus.bgColor}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-xl ${result.certificateStatus.bgColor}`}>
                        <Link className={`h-5 w-5 ${result.certificateStatus.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Certificate Status</p>
                        <p className={`text-xs font-semibold ${result.certificateStatus.color}`}>
                          {result.certificateStatus.label}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600">{result.certificateStatus.description}</p>
                  </div>
                </div>

                {/* Tamper Evidence */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-amber-500" />
                    Tamper Evidence
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {result.tamperIndicators.map((indicator) => (
                      <TamperIndicatorCard key={indicator.id} indicator={indicator} />
                    ))}
                  </div>
                </div>

                {/* Detailed Checks by Category */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Verification Checks ({result.checks.length})
                  </h3>
                  <div className="space-y-4">
                    {categoryOrder.map((cat) => {
                      const checks = groupedChecks[cat];
                      if (!checks || checks.length === 0) return null;
                      const catCfg = categoryConfig[cat];
                      const CatIcon = catCfg.icon;
                      const expanded = expandedCategories[cat];
                      const passCount = checks.filter((c) => c.status === 'pass').length;

                      return (
                        <div key={cat} className={`rounded-xl border ${catCfg.borderColor} overflow-hidden`}>
                          <button
                            onClick={() => toggleCategory(cat)}
                            className={`w-full flex items-center justify-between p-4 ${catCfg.bgColor} hover:brightness-95 transition-all`}
                          >
                            <div className="flex items-center gap-3">
                              <CatIcon className={`h-5 w-5 ${catCfg.color}`} />
                              <span className={`font-bold text-sm ${catCfg.color}`}>{catCfg.label}</span>
                              <span className="text-xs text-gray-500 font-medium">
                                {passCount}/{checks.length} passed
                              </span>
                            </div>
                            {expanded ? (
                              <ChevronDown className="h-4 w-4 text-gray-400" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-400" />
                            )}
                          </button>
                          <AnimatePresence>
                            {expanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="p-3 space-y-2 bg-white">
                                  {checks.map((cr, i) => (
                                    <CheckRow key={cr.check.id} result={cr} index={i} />
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Verify Another */}
                <motion.button
                  onClick={resetVerification}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RefreshCw className="h-5 w-5" />
                  Verify Another Document
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center mb-6">
                    <Fingerprint className="h-10 w-10 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Verify</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Enter a document ID or upload a file to verify its authenticity.
                    Check signature validity, certificate status, and tamper-evidence indicators instantly.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* CTA SECTION */}
      <motion.div
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Trust Every Document
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            SpaceSign provides tamper-proof digital signatures, certificate management,
            and comprehensive audit trails for every document you send.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-700 shadow-xl"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.98 }}
            >
              View Pricing
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Global shimmer keyframes */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
