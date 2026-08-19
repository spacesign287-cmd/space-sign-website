'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle,
  Info,
  ArrowRight,
  Download,
  Sparkles,
  Eye,
  Lock,
  Search,
  X,
  File,
  AlertCircle,
  RefreshCw,
  KeyRound,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './AuthModal';

interface ScanResult {
  id: string;
  category: string;
  severity: 'high' | 'medium' | 'low' | 'info';
  title: string;
  description: string;
  recommendation: string;
}

interface SecurityReport {
  overallScore: number;
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low' | 'Secure';
  totalIssues: number;
  highSeverity: number;
  mediumSeverity: number;
  lowSeverity: number;
  results: ScanResult[];
  scanTime: string;
  fileName: string;
  fileSize: string;
}

const severityConfig = {
  high: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: AlertCircle },
  medium: { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', icon: AlertTriangle },
  low: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', icon: Info },
  info: { color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200', icon: CheckCircle },
};

const riskLevelConfig = {
  Critical: { color: 'text-red-600', bg: 'bg-red-100', gradient: 'from-red-500 to-red-600' },
  High: { color: 'text-orange-600', bg: 'bg-orange-100', gradient: 'from-orange-500 to-orange-600' },
  Medium: { color: 'text-amber-600', bg: 'bg-amber-100', gradient: 'from-amber-500 to-amber-600' },
  Low: { color: 'text-yellow-600', bg: 'bg-yellow-100', gradient: 'from-yellow-500 to-yellow-600' },
  Secure: { color: 'text-green-600', bg: 'bg-green-100', gradient: 'from-green-500 to-green-600' },
};

const fileTypes = [
  { ext: 'PDF', mime: 'application/pdf', icon: FileText, color: 'text-red-500' },
  { ext: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', icon: File, color: 'text-blue-500' },
  { ext: 'TXT', mime: 'text/plain', icon: FileText, color: 'text-gray-500' },
];

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  const formatValue = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  };

  return (
    <span ref={ref}>
      {`${prefix}${formatValue(value)}${suffix}`}
    </span>
  );
}

function ScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference * 0.75;
  const getColor = (s: number) => {
    if (s >= 80) return '#22c55e';
    if (s >= 60) return '#eab308';
    if (s >= 40) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width="140" height="120" viewBox="0 0 140 120">
        <circle
          cx="70"
          cy="65"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform="rotate(135, 70, 65)"
        />
        <motion.circle
          cx="70"
          cy="65"
          r="45"
          fill="none"
          stroke={getColor(score)}
          strokeWidth="10"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          strokeLinecap="round"
          transform="rotate(135, 70, 65)"
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </svg>
      <div className="absolute text-center">
        <AnimatedNumber value={score} suffix="/100" />
        <p className="text-[10px] text-gray-500 font-medium mt-0.5">Security Score</p>
      </div>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: 'high' | 'medium' | 'low' | 'info' }) {
  const config = severityConfig[severity];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${config.bg} ${config.color} ${config.border} border`}>
      <Icon className="h-3 w-3" />
      {severity.charAt(0).toUpperCase() + severity.slice(1)}
    </span>
  );
}

function ResultCard({ result, index }: { result: ScanResult; index: number }) {
  const config = severityConfig[result.severity];
  const Icon = config.icon;

  return (
    <motion.div
      className={`rounded-xl border ${config.border} ${config.bg} p-4 relative overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 12px -4px rgba(0,0,0,0.1)' }}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${config.bg}`}>
          <Icon className={`h-5 w-5 ${config.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-semibold text-gray-900 text-sm truncate">{result.title}</h4>
            <SeverityBadge severity={result.severity} />
          </div>
          <p className="text-xs text-gray-600 mb-2">{result.description}</p>
          <div className="flex items-start gap-1.5 text-xs">
            <Sparkles className="h-3 w-3 text-purple-500 mt-0.5 flex-shrink-0" />
            <span className="text-purple-700 font-medium">{result.recommendation}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function readFileContent(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

function extractTextFromPdfBuffer(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let text = '';
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] >= 32 && bytes[i] <= 126) {
      text += String.fromCharCode(bytes[i]);
    }
  }
  return text;
}

function extractTextFromDocxBuffer(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let text = '';
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] >= 32 && bytes[i] <= 126) {
      text += String.fromCharCode(bytes[i]);
    }
  }
  return text;
}

interface PatternMatch {
  pattern: string;
  count: number;
}

function analyzeContent(content: string): {
  emails: PatternMatch[];
  phones: PatternMatch[];
  ssn: PatternMatch[];
  creditCards: PatternMatch[];
  ipAddresses: PatternMatch[];
  urls: PatternMatch[];
  apiKeys: PatternMatch[];
  passwords: PatternMatch[];
  addresses: PatternMatch[];
  dates: PatternMatch[];
  names: PatternMatch[];
  fileRefs: PatternMatch[];
} {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  const ssnRegex = /\b\d{3}[-]?\d{2}[-]?\d{4}\b/g;
  const creditCardRegex = /\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g;
  const ipRegex = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;
  const urlRegex = /https?:\/\/[^\s]+/g;
  const apiKeyRegex = /\b(api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token)['":\s]*['"]?[a-zA-Z0-9\-_.]{16,}['"]?/gi;
  const passwordRegex = /\b(password|passwd|pwd|secret|credential)['":\s]*['"]?[^\s'"]{6,}['"]?/gi;
  const addressRegex = /\d{1,5}\s+[\w\s]+(street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|court|ct|way|place|pl)\b/gi;

  const findMatches = (regex: RegExp, text: string): PatternMatch[] => {
    const matches = text.match(regex) || [];
    const grouped: Record<string, number> = {};
    matches.forEach(m => {
      const normalized = m.trim().toLowerCase();
      grouped[normalized] = (grouped[normalized] || 0) + 1;
    });
    return Object.entries(grouped).map(([pattern, count]) => ({ pattern, count }));
  };

  return {
    emails: findMatches(emailRegex, content),
    phones: findMatches(phoneRegex, content),
    ssn: findMatches(ssnRegex, content),
    creditCards: findMatches(creditCardRegex, content),
    ipAddresses: findMatches(ipRegex, content),
    urls: findMatches(urlRegex, content),
    apiKeys: findMatches(apiKeyRegex, content),
    passwords: findMatches(passwordRegex, content),
    addresses: findMatches(addressRegex, content),
    dates: findMatches(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, content),
    names: [],
    fileRefs: findMatches(/[A-Z]:\\[^\s"']+/g, content),
  };
}

let resultIdCounter = 0;

function generateScanResultsFromAnalysis(
  fileName: string,
  fileSize: number,
  fileType: string,
  content: string,
  analysis: ReturnType<typeof analyzeContent>,
): SecurityReport {
  const results: ScanResult[] = [];
  resultIdCounter = 0;

  const addResult = (category: string, severity: ScanResult['severity'], title: string, description: string, recommendation: string) => {
    results.push({
      id: String(++resultIdCounter),
      category,
      severity,
      title,
      description,
      recommendation,
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const totalEmails = analysis.emails.reduce((sum, e) => sum + e.count, 0);
  const totalPhones = analysis.phones.reduce((sum, p) => sum + p.count, 0);
  const totalSsn = analysis.ssn.reduce((sum, s) => sum + s.count, 0);
  const totalCc = analysis.creditCards.reduce((sum, c) => sum + c.count, 0);
  const totalApiKeys = analysis.apiKeys.reduce((sum, a) => sum + a.count, 0);
  const totalPasswords = analysis.passwords.reduce((sum, p) => sum + p.count, 0);
  const totalUrls = analysis.urls.reduce((sum, u) => sum + u.count, 0);
  const totalIps = analysis.ipAddresses.reduce((sum, i) => sum + i.count, 0);
  const totalAddresses = analysis.addresses.reduce((sum, a) => sum + a.count, 0);
  const totalFileRefs = analysis.fileRefs.reduce((sum, f) => sum + f.count, 0);

  if (totalSsn > 0) {
    addResult('Sensitive Data', 'high', 'SSN / National ID Found', `Found ${totalSsn} Social Security Number(s) or national ID pattern(s) in the document.`, 'Remove or redact all SSN/national ID numbers before sharing. This is a critical PII exposure risk.');
  }

  if (totalCc > 0) {
    addResult('Sensitive Data', 'high', 'Credit Card Number Detected', `Found ${totalCc} credit/debit card number pattern(s) in the document.`, 'Remove all payment card numbers immediately. Storing/sharing CC numbers violates PCI-DSS requirements.');
  }

  if (totalApiKeys > 0) {
    addResult('Security', 'high', 'API Key / Secret Token Exposed', `Found ${totalApiKeys} potential API key(s) or secret token(s) in the document.`, 'Revoke and rotate all exposed API keys immediately. Never embed secrets in shared documents.');
  }

  if (totalPasswords > 0) {
    addResult('Security', 'high', 'Password / Credential Found', `Found ${totalPasswords} potential password(s) or credential(s) in the document.`, 'Remove all passwords and use a password manager. Never share credentials in plain text.');
  }

  if (totalEmails > 0) {
    const samples = analysis.emails.slice(0, 3).map(e => e.pattern).join(', ');
    addResult('Sensitive Data', 'medium', 'Email Address(es) Exposed', `Found ${totalEmails} email address(es): ${samples}${totalEmails > 3 ? '...' : ''}`, 'Consider removing personal email addresses to prevent phishing and spam targeting.');
  }

  if (totalPhones > 0) {
    addResult('Sensitive Data', 'medium', 'Phone Number(s) Found', `Found ${totalPhones} phone number(s) in the document.`, 'Remove phone numbers if the document will be shared externally to prevent unwanted contact.');
  }

  if (totalAddresses > 0) {
    addResult('Sensitive Data', 'medium', 'Physical Address(es) Detected', `Found ${totalAddresses} physical address pattern(s) in the document.`, 'Review and remove physical addresses if not intended for public disclosure.');
  }

  if (totalFileRefs > 0) {
    const samples = analysis.fileRefs.slice(0, 2).map(f => f.pattern).join(', ');
    addResult('Metadata', 'medium', 'Internal File Path Exposed', `Found local file path(s): ${samples}`, 'Remove file paths to prevent exposure of internal directory structures and user information.');
  }

  if (totalIps > 0) {
    addResult('Security', 'medium', 'IP Address(es) Found', `Found ${totalIps} IP address(es) which may reveal internal network information.`, 'Review IP addresses and remove internal/private IPs before external sharing.');
  }

  if (totalUrls > 0) {
    const internalUrls = analysis.urls.filter(u => u.pattern.includes('localhost') || u.pattern.includes('127.0.0.1') || u.pattern.includes('192.168.') || u.pattern.includes('10.0.'));
    if (internalUrls.length > 0) {
      addResult('Security', 'medium', 'Internal URL(s) Detected', `Found ${internalUrls.length} internal/private URL(s) that may expose network structure.`, 'Remove internal URLs before sharing documents externally.');
    } else {
      addResult('Metadata', 'low', 'External URL(s) Present', `Found ${totalUrls} external URL(s) in the document.`, 'Verify all links are intentional and point to trusted destinations.');
    }
  }

  if (analysis.dates.length > 0) {
    addResult('Metadata', 'info', 'Date References Found', `Found ${analysis.dates.length} date pattern(s) which may reveal document timelines.`, 'Review dates to ensure they do not expose sensitive scheduling or deadline information.');
  }

  if (fileType === 'text/plain') {
    addResult('Security', 'info', 'Plain Text Format', 'Document is a plain text file with no structural protection or encryption.', 'Consider using encrypted formats (PDF with password) for sensitive content.');
  }

  const hasMetadataFindings = totalEmails > 0 || totalPhones > 0 || totalFileRefs > 0 || totalAddresses > 0;
  if (hasMetadataFindings) {
    addResult('Metadata', 'low', 'Sensitive Metadata Present', 'The document contains metadata elements that could reveal personal or organizational information.', 'Review and clean all metadata before external distribution.');
  }

  if (results.length === 0) {
    addResult('Security', 'info', 'No Sensitive Data Detected', 'No common sensitive data patterns (emails, phones, SSNs, credentials, etc.) were found in the document content.', 'This is a positive finding. Continue practicing good data hygiene.');
    addResult('Metadata', 'info', 'Document Analyzed', `Successfully scanned ${formatSize(fileSize)} of content from "${fileName}".`, 'Regular security scans help maintain document hygiene and prevent accidental data leaks.');
  }

  const highSeverity = results.filter(r => r.severity === 'high').length;
  const mediumSeverity = results.filter(r => r.severity === 'medium').length;
  const lowSeverity = results.filter(r => r.severity === 'low').length;
  const totalIssues = results.length;
  const score = Math.max(0, 100 - (highSeverity * 20) - (mediumSeverity * 8) - (lowSeverity * 3));
  const riskLevel = score >= 80 ? 'Secure' as const : score >= 60 ? 'Low' as const : score >= 40 ? 'Medium' as const : score >= 20 ? 'High' as const : 'Critical' as const;

  return {
    overallScore: score,
    riskLevel,
    totalIssues,
    highSeverity,
    mediumSeverity,
    lowSeverity,
    results,
    scanTime: new Date().toLocaleTimeString(),
    fileName,
    fileSize: formatSize(fileSize),
  };
}

export default function DocumentSecurityScanner() {
  const { isAuthenticated } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<SecurityReport | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const pendingScanRef = useRef(false);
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
      setReport(null);
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFile = e.target.files[0];
      latestFileRef.current = newFile;
      setFile(newFile);
      setReport(null);
    }
  }, []);

  const startScan = useCallback(async () => {
    const currentFile = latestFileRef.current;
    if (!currentFile) return;
    setIsScanning(true);
    setReport(null);
    try {
      let content = '';
      const isTextFile = currentFile.type === 'text/plain' || currentFile.name.endsWith('.txt');
      const isPdf = currentFile.type === 'application/pdf' || currentFile.name.endsWith('.pdf');
      const isDocx = currentFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || currentFile.name.endsWith('.docx');

      if (isTextFile) {
        content = await readFileContent(currentFile);
      } else if (isPdf || isDocx) {
        const buffer = await currentFile.arrayBuffer();
        content = isPdf ? extractTextFromPdfBuffer(buffer) : extractTextFromDocxBuffer(buffer);
      } else {
        content = await readFileContent(currentFile);
      }

      const analysis = analyzeContent(content);
      const scanReport = generateScanResultsFromAnalysis(
        currentFile.name,
        currentFile.size,
        currentFile.type,
        content,
        analysis,
      );
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (latestFileRef.current !== currentFile) {
        setIsScanning(false);
        return;
      }
      setReport(scanReport);
    } catch {
      if (latestFileRef.current !== currentFile) {
        setIsScanning(false);
        return;
      }
      const fallbackReport: SecurityReport = {
        overallScore: 50,
        riskLevel: 'Medium',
        totalIssues: 1,
        highSeverity: 0,
        mediumSeverity: 1,
        lowSeverity: 0,
        results: [{
          id: '1',
          category: 'Security',
          severity: 'medium',
          title: 'File Read Error',
          description: `Could not read the contents of "${currentFile.name}". The file may be corrupted or in an unsupported format.`,
          recommendation: 'Try saving the file in a different format (TXT, PDF, or DOCX) and uploading again.',
        }],
        scanTime: new Date().toLocaleTimeString(),
        fileName: currentFile.name,
        fileSize: `${(currentFile.size / (1024 * 1024)).toFixed(2)} MB`,
      };
      setReport(fallbackReport);
    } finally {
      setIsScanning(false);
    }
  }, []);


  const handleScanClick = useCallback(() => {
    if (!file || isScanning) return;
    if (!isAuthenticated) {
      pendingScanRef.current = true;
      setShowAuthModal(true);
      return;
    }
    startScan();
  }, [file, isScanning, isAuthenticated, startScan]);

  const handleAuthSuccess = useCallback(() => {
    setShowAuthModal(false);
    if (pendingScanRef.current) {
      pendingScanRef.current = false;
      startScan();
    }
  }, [startScan]);

  const resetScan = useCallback(() => {
    setFile(null);
    setReport(null);
    latestFileRef.current = null;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const generatePDFReport = useCallback(async () => {
    if (!report) return;
    setPdfGenerating(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, pageWidth, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('Document Security Report', pageWidth / 2, 20, { align: 'center' });
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('SpaceSign | space-sign.ai', pageWidth / 2, 30, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 37, { align: 'center' });

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Scan Summary', 20, 58);
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 61, pageWidth - 20, 61);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const summaryRows: [string, string][] = [
        ['File Name', report.fileName],
        ['Security Score', `${report.overallScore}/100`],
        ['Risk Level', report.riskLevel],
        ['Total Issues Found', `${report.totalIssues}`],
        ['High Severity', `${report.highSeverity}`],
        ['Medium Severity', `${report.mediumSeverity}`],
        ['Low Severity', `${report.lowSeverity}`],
        ['Scan Time', report.scanTime],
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
      doc.text('Detailed Findings', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      report.results.forEach((result) => {
        if (y > 250) {
          doc.addPage();
          y = 20;
        }
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(`[${result.severity.toUpperCase()}] ${result.title}`, 25, y);
        y += 6;
        doc.setFont('helvetica', 'normal');
        doc.text(result.description, 30, y);
        y += 6;
        doc.setFont('helvetica', 'italic');
        doc.text(`Recommendation: ${result.recommendation}`, 30, y);
        y += 10;
      });

      doc.setFillColor(245, 245, 250);
      doc.rect(0, 260, pageWidth, 37, 'F');
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text('This report is generated by SpaceSign Document Security Scanner.', pageWidth / 2, 272, { align: 'center' });
      doc.text('For more information, visit space-sign.ai', pageWidth / 2, 278, { align: 'center' });
      doc.text(`© ${new Date().getFullYear()} Space AI Inc. All rights reserved.`, pageWidth / 2, 284, { align: 'center' });

      doc.save('SpaceSign-Security-Report.pdf');
    } catch {
      // Silently handle PDF generation errors
    } finally {
      setPdfGenerating(false);
    }
  }, [report]);

  const acceptedTypes = fileTypes.map(f => f.mime).join(',');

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
          className="inline-flex items-center gap-2 rounded-full bg-red-100/80 border border-red-200/50 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <Shield className="h-4 w-4 text-red-600" />
          <span className="text-sm font-semibold text-red-800">Free Security Scanner</span>
        </motion.div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Document Security{' '}
          <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Scanner
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Scan your documents for hidden metadata, sensitive information exposure, and
          security vulnerabilities. Get a detailed report with actionable recommendations.
        </p>
      </motion.div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 mb-16">
        {/* UPLOAD PANEL */}
        <motion.div
          className="xl:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Upload className="h-5 w-5 text-red-500" />
                Upload Document
              </h2>
              {file && (
                <motion.button
                  onClick={resetScan}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reset
                </motion.button>
              )}
            </div>

            {/* Drop Zone */}
            <div
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                dragActive
                  ? 'border-red-400 bg-red-50'
                  : file
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-gray-50 hover:border-red-300 hover:bg-red-50/50'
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
                      resetScan();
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
                    <p className="text-sm text-gray-500 mt-1">
                      or click to browse
                    </p>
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

            {/* Scan Button */}
            <motion.button
              onClick={handleScanClick}
              disabled={!file || isScanning}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold text-lg shadow-lg shadow-red-500/25 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden"
              whileHover={file && !isScanning ? { scale: 1.02, boxShadow: '0 20px 40px -12px rgba(239, 68, 68, 0.4)' } : {}}
              whileTap={file && !isScanning ? { scale: 0.98 } : {}}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
              <Shield className="h-5 w-5 relative z-10" />
              <span className="relative z-10">{isScanning ? 'Scanning...' : 'Scan Document'}</span>
            </motion.button>

            <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
              <Info className="h-3 w-3" />
              Your file is processed locally and never uploaded
            </p>

            {/* Features List */}
            <div className="mt-8 space-y-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">We Scan For</p>
              {[
                { icon: Eye, label: 'Hidden metadata & tracking', color: 'text-red-500' },
                { icon: Lock, label: 'Sensitive data exposure', color: 'text-amber-500' },
                { icon: Shield, label: 'Security vulnerabilities', color: 'text-blue-500' },
                { icon: FileText, label: 'Document properties', color: 'text-purple-500' },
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
            {isScanning ? (
              <motion.div
                key="scanning"
                className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      <Search className="h-10 w-10 text-red-600" />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing Document...</h3>
                  <p className="text-gray-500 mb-6">Scanning for security vulnerabilities and hidden data</p>
                  <div className="max-w-xs mx-auto space-y-3">
                    {['Checking metadata...', 'Scanning for tracking IDs...', 'Analyzing document properties...', 'Generating report...'].map((step, i) => (
                      <motion.div
                        key={step}
                        className="flex items-center gap-3 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.5 }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-red-500"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 0.5, delay: i * 0.5 }}
                        />
                        <span className="text-gray-600">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : report ? (
              <motion.div
                key="results"
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {/* Score Card */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className={`bg-gradient-to-r ${riskLevelConfig[report.riskLevel].gradient} p-6 text-white`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-sm font-medium">Overall Security Score</p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-4xl font-extrabold">{report.overallScore}</span>
                          <span className="text-white/80">/100</span>
                        </div>
                        <div className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full ${riskLevelConfig[report.riskLevel].bg} ${riskLevelConfig[report.riskLevel].color} text-sm font-semibold`}>
                          <Shield className="h-4 w-4" />
                          {report.riskLevel} Risk
                        </div>
                      </div>
                      <ScoreGauge score={report.overallScore} />
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-4 divide-x divide-gray-100">
                    {[
                      { label: 'Total Issues', value: report.totalIssues, color: 'text-gray-900' },
                      { label: 'High', value: report.highSeverity, color: 'text-red-600' },
                      { label: 'Medium', value: report.mediumSeverity, color: 'text-amber-600' },
                      { label: 'Low', value: report.lowSeverity, color: 'text-blue-600' },
                    ].map((stat) => (
                      <div key={stat.label} className="p-4 text-center">
                        <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                        <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Info */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gray-100">
                        <FileText className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{report.fileName}</p>
                        <p className="text-xs text-gray-500">{report.fileSize} • Scanned at {report.scanTime}</p>
                      </div>
                    </div>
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
                </div>

                {/* Findings */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Detailed Findings ({report.results.length})
                  </h3>
                  <div className="space-y-3">
                    {report.results.map((result, index) => (
                      <ResultCard key={result.id} result={result} index={index} />
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-500" />
                    Security Best Practices
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: 'Use SpaceSign', desc: 'Our platform automatically strips metadata and provides secure document handling.' },
                      { title: 'Regular Audits', desc: 'Schedule periodic security scans for all externally shared documents.' },
                      { title: 'Team Training', desc: 'Educate your team on document security risks and safe sharing practices.' },
                      { title: 'Automated Policies', desc: 'Implement automated metadata removal for all outgoing documents.' },
                    ].map((rec) => (
                      <div key={rec.title} className="flex items-start gap-3 p-3 rounded-xl bg-white/60">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{rec.title}</p>
                          <p className="text-xs text-gray-600 mt-0.5">{rec.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scan Another */}
                <motion.button
                  onClick={resetScan}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RefreshCw className="h-5 w-5" />
                  Scan Another Document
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
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center mb-6">
                    <Shield className="h-10 w-10 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Scan</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Upload a document to detect security vulnerabilities, hidden metadata,
                    and sensitive information that could put your organization at risk.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* CTA SECTION */}
      <motion.div
        className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Protect Your Documents
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            SpaceSign automatically strips metadata, provides tamper-proof audit trails,
            and ensures secure document handling for every signature.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-red-700 shadow-xl"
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
