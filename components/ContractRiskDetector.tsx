'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  FileSearch,
  Upload,
  FileText,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Info,
  Sparkles,
  ArrowRight,
  Download,
  RefreshCw,
  X,
  ScanLine,
  ClipboardPaste,
  FileUp,
  Gavel,
  Lock,
  Loader2,
  Scale,
  ListChecks,
  ChevronRight,
} from 'lucide-react';
import { jsPDF } from 'jspdf';

type Severity = 'high' | 'medium' | 'low' | 'positive';

interface Finding {
  id: string;
  category: string;
  severity: Severity;
  title: string;
  description: string;
  excerpt?: string;
  recommendation: string;
}

interface ClauseCoverage {
  name: string;
  present: boolean;
  important: boolean;
}

interface RiskReport {
  score: number;
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low' | 'Minimal';
  totalFindings: number;
  high: number;
  medium: number;
  low: number;
  findings: Finding[];
  coverage: ClauseCoverage[];
  missingImportant: number;
  wordCount: number;
  analyzedAt: string;
  sourceName: string;
}

interface RiskRule {
  id: string;
  category: string;
  severity: 'high' | 'medium' | 'low';
  title: string;
  pattern: string;
  description: string;
  recommendation: string;
}

const riskRules: RiskRule[] = [
  {
    id: 'unlimited-liability',
    category: 'Liability',
    severity: 'high',
    title: 'Unlimited or uncapped liability',
    pattern:
      'unlimited liability|uncapped liability|liability (shall|will) not be limited|without (any )?limitation of liability|no limitation of liability',
    description:
      'Language suggests liability may be unlimited or uncapped, exposing you to potentially unbounded financial risk.',
    recommendation:
      'Negotiate a liability cap tied to fees paid (e.g., 12 months of fees) and exclude indirect/consequential damages.',
  },
  {
    id: 'broad-indemnity',
    category: 'Indemnification',
    severity: 'high',
    title: 'Broad indemnification (incl. negligence)',
    pattern:
      'indemnif.{0,80}(negligence|gross negligence|willful misconduct|strict liability)|hold harmless.{0,80}(negligence|gross negligence)',
    description:
      'You may be required to indemnify the other party even for their own negligence or misconduct.',
    recommendation:
      'Limit indemnities to third-party claims arising from your breach, and carve out the other party’s negligence.',
  },
  {
    id: 'auto-renewal',
    category: 'Term & Renewal',
    severity: 'high',
    title: 'Automatic renewal / evergreen term',
    pattern:
      'automatic(ally)? renew|auto-?renew|renew(ed|al)? automatically|shall automatically (renew|extend)|automatically (renew|extend)',
    description:
      'The agreement renews automatically, which can lock you into additional terms or payment obligations.',
    recommendation:
      'Add a clear opt-out window and calendar reminder, or convert to an explicit renewal with written consent.',
  },
  {
    id: 'non-compete',
    category: 'Restrictive Covenant',
    severity: 'high',
    title: 'Non-compete / exclusivity restriction',
    pattern:
      'non-?compet|exclusiv(e|ity)\\b|shall not (engage|compete|solicit)|restrict(ed|ion) from (competing|engaging)',
    description:
      'Exclusivity or non-compete language may restrict your ability to work with other customers or markets.',
    recommendation:
      'Narrow the scope by geography, duration, and activity, and confirm it is enforceable in the governing jurisdiction.',
  },
  {
    id: 'ip-assignment',
    category: 'Intellectual Property',
    severity: 'high',
    title: 'Broad IP assignment / work made for hire',
    pattern:
      'assign(s|ed|ment)? (all|any) (right|title|interest)|work made for hire|intellectual property.{0,60}(assign|transfer|vest)',
    description:
      'Intellectual property you create may be assigned away or treated as work made for hire.',
    recommendation:
      'Carve out pre-existing IP and tools, and limit assignment to deliverables specifically paid for.',
  },
  {
    id: 'liquidated-damages',
    category: 'Financial',
    severity: 'high',
    title: 'Penalties / liquidated damages',
    pattern:
      'liquidated damages|penalt(y|ies)|late (fee|charge|payment)|interest.{0,20}(per month|per annum|%)',
    description:
      'The contract includes penalties, liquidated damages, or interest charges that increase your cost of non-performance.',
    recommendation:
      'Confirm the amounts are reasonable and proportionate; excessive penalties may be unenforceable.',
  },
  {
    id: 'unilateral-change',
    category: 'Control',
    severity: 'high',
    title: 'Unilateral modification rights',
    pattern:
      '(may|reserves the right to) (modify|change|amend|update|vary).{0,50}(at any time|without notice|sole discretion)|sole discretion to (modify|change|amend)',
    description:
      'The other party can change terms at any time or at its sole discretion, creating uncertainty.',
    recommendation:
      'Require written notice and mutual agreement for material changes, with a right to terminate.',
  },
  {
    id: 'rights-waiver',
    category: 'Dispute',
    severity: 'high',
    title: 'Jury / class-action / rights waiver',
    pattern:
      'waive.{0,40}(jury|class action|right to (sue|litigate|a trial))|class action waiver|waiver of (jury|rights)',
    description:
      'You may be waiving important legal rights, including jury trials or the ability to join a class action.',
    recommendation:
      'Review with counsel before accepting; consider narrowing the waiver or adding a carve-out.',
  },
  {
    id: 'non-solicit',
    category: 'Restrictive Covenant',
    severity: 'medium',
    title: 'Non-solicitation clause',
    pattern: 'non-?solicit|solicit.{0,30}(employee|customer|client|contractor)',
    description:
      'You may be restricted from hiring the other party’s staff or contacting their customers.',
    recommendation:
      'Limit the restriction to active, direct solicitation and set a reasonable duration.',
  },
  {
    id: 'assignment-consent',
    category: 'Assignment',
    severity: 'medium',
    title: 'Assignment requires consent',
    pattern:
      'assign.{0,60}without (the )?(prior )?(written )?consent|may not assign|shall not assign',
    description:
      'The contract restricts assignment, which can block a merger, acquisition, or restructuring.',
    recommendation:
      'Add an exception for assignments to affiliates or in connection with a merger or sale of assets.',
  },
  {
    id: 'arbitration',
    category: 'Dispute',
    severity: 'medium',
    title: 'Mandatory arbitration',
    pattern: 'binding arbitration|arbitrat(e|ion).{0,40}(shall|will|binding)|dispute.{0,40}arbitrat',
    description:
      'Disputes must be resolved through arbitration, which can limit appeals and public proceedings.',
    recommendation:
      'Confirm the seat, rules, and cost allocation; consider a small-claims or injunctive-relief carve-out.',
  },
  {
    id: 'long-payment-terms',
    category: 'Financial',
    severity: 'medium',
    title: 'Extended payment terms',
    pattern:
      'net\\s*(45|60|90|120)|payment.{0,40}(45|60|90|120)\\s*days|payable within (45|60|90|120) days',
    description:
      'Payment terms of 45 days or more can create cash-flow pressure on your business.',
    recommendation:
      'Negotiate shorter terms (Net 30) or early-payment discounts; add clear invoicing milestones.',
  },
  {
    id: 'perpetual',
    category: 'Term & Renewal',
    severity: 'medium',
    title: 'Perpetual / irrevocable license',
    pattern: 'perpetual|irrevocable|royalty-free|in perpetuity',
    description:
      'Perpetual or irrevocable rights may survive termination and cannot easily be undone.',
    recommendation:
      'Limit perpetual rights to narrowly defined uses and tie them to payment and compliance.',
  },
  {
    id: 'termination-convenience',
    category: 'Termination',
    severity: 'medium',
    title: 'Termination for convenience',
    pattern: 'terminate.{0,40}for convenience|termination for convenience',
    description:
      'The contract may be terminated for convenience, potentially without cause or compensation.',
    recommendation:
      'Add notice periods and payment for work performed or committed costs up to termination.',
  },
  {
    id: 'confidentiality-perpetual',
    category: 'Confidentiality',
    severity: 'medium',
    title: 'Perpetual confidentiality obligation',
    pattern:
      'confidential.{0,80}(perpetual|indefinite|survive indefinitely|in perpetuity)',
    description:
      'Confidentiality duties may last indefinitely, creating a long-term compliance burden.',
    recommendation:
      'Cap confidentiality at a defined period (e.g., 3–5 years) and exclude publicly available information.',
  },
  {
    id: 'as-is',
    category: 'Warranty',
    severity: 'low',
    title: '“As is” / warranty disclaimer',
    pattern: 'as[- ]is|disclaim.{0,40}(warrant|liability)|no warrant(y|ies)',
    description:
      'Warranties may be disclaimed, reducing your recourse if the product or service fails.',
    recommendation:
      'Negotiate baseline warranties for performance, compliance, and non-infringement.',
  },
  {
    id: 'audit-rights',
    category: 'Compliance',
    severity: 'low',
    title: 'Audit rights',
    pattern: 'audit.{0,40}(right|inspect|examine)|right to (audit|inspect)',
    description:
      'The other party may have audit or inspection rights that require internal resources.',
    recommendation:
      'Limit frequency, scope, notice, and cost of audits; exclude confidential and privileged material.',
  },
];

interface CoverageRule {
  name: string;
  pattern: string;
  important: boolean;
  recommendation: string;
}

const coverageRules: CoverageRule[] = [
  {
    name: 'Limitation of Liability',
    pattern: 'limitation of liability|aggregate liability|liability.{0,30}(cap|exceed)',
    important: true,
    recommendation: 'Add a mutual liability cap tied to fees paid.',
  },
  {
    name: 'Termination Clause',
    pattern: 'terminat',
    important: true,
    recommendation: 'Add clear termination rights, notice periods, and effect of termination.',
  },
  {
    name: 'Confidentiality',
    pattern: 'confidential',
    important: true,
    recommendation: 'Add mutual confidentiality obligations with a defined survival period.',
  },
  {
    name: 'Governing Law',
    pattern: 'governing law|choice of law|laws of',
    important: true,
    recommendation: 'Specify the governing law and jurisdiction for disputes.',
  },
  {
    name: 'Dispute Resolution',
    pattern: 'arbitrat|dispute resolution|venue|courts of',
    important: true,
    recommendation: 'Add a dispute-resolution mechanism (courts or arbitration) and venue.',
  },
  {
    name: 'Indemnification',
    pattern: 'indemnif',
    important: false,
    recommendation: 'Define mutual indemnities limited to third-party claims.',
  },
  {
    name: 'Intellectual Property',
    pattern: 'intellectual property|work made for hire|ip ownership',
    important: false,
    recommendation: 'Clarify ownership of pre-existing and newly created IP.',
  },
  {
    name: 'Payment Terms',
    pattern: 'payment|invoice|\\bfees?\\b|compensation',
    important: false,
    recommendation: 'State amounts, invoicing schedule, and due dates.',
  },
  {
    name: 'Force Majeure',
    pattern: 'force majeure|act of god',
    important: false,
    recommendation: 'Add a force majeure clause excusing delays beyond reasonable control.',
  },
  {
    name: 'Data Protection',
    pattern: 'gdpr|data protection|personal data|ccpa|privacy',
    important: false,
    recommendation: 'Add data-protection obligations and a processing addendum if personal data is involved.',
  },
  {
    name: 'Entire Agreement',
    pattern: 'entire agreement',
    important: false,
    recommendation: 'Add an entire-agreement clause to define the complete contract.',
  },
  {
    name: 'Severability',
    pattern: 'severab',
    important: false,
    recommendation: 'Add a severability clause so invalid terms do not void the contract.',
  },
];

const severityConfig = {
  high: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: AlertCircle, label: 'High' },
  medium: { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', icon: AlertTriangle, label: 'Medium' },
  low: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', icon: Info, label: 'Low' },
  positive: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', icon: CheckCircle, label: 'Good' },
} as const;

const riskLevelConfig = {
  Critical: { color: 'text-red-700', bg: 'bg-red-100', gradient: 'from-red-600 to-rose-600' },
  High: { color: 'text-orange-700', bg: 'bg-orange-100', gradient: 'from-orange-500 to-red-600' },
  Medium: { color: 'text-amber-700', bg: 'bg-amber-100', gradient: 'from-amber-500 to-orange-600' },
  Low: { color: 'text-lime-700', bg: 'bg-lime-100', gradient: 'from-lime-500 to-green-600' },
  Minimal: { color: 'text-green-700', bg: 'bg-green-100', gradient: 'from-green-500 to-emerald-600' },
} as const;

const severityRank: Record<Severity, number> = { high: 0, medium: 1, low: 2, positive: 3 };

const MIN_TEXT_CHARS = 40;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

function countNonWhitespace(value: string): number {
  return value.replace(/\s+/g, '').length;
}

function getFileKind(file: File): 'pdf' | 'text' | null {
  const name = file.name.toLowerCase();
  if (file.type === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
  if (
    file.type === 'text/plain' ||
    file.type === 'text/markdown' ||
    name.endsWith('.txt') ||
    name.endsWith('.md')
  ) {
    return 'text';
  }
  return null;
}

function validateFile(file: File): string | null {
  if (file.size === 0) return 'This file is empty. Please choose a different file.';
  if (file.size > MAX_FILE_BYTES) return 'File is too large. Please upload a file smaller than 20 MB.';
  if (!getFileKind(file)) return 'Unsupported file type. Please upload a PDF, TXT, or MD file, or paste the text instead.';
  return null;
}

function buildRegex(source: string, flags: string) {
  try {
    return new RegExp(source, flags);
  } catch {
    return null;
  }
}

function countMatches(content: string, source: string): number {
  const regex = buildRegex(source, 'gi');
  if (!regex) return 0;
  return content.match(regex)?.length ?? 0;
}

function findExcerpt(content: string, source: string): string | undefined {
  const regex = buildRegex(source, 'i');
  if (!regex) return undefined;
  const match = content.match(regex);
  if (!match || match.index === undefined) return undefined;
  const start = Math.max(0, match.index - 70);
  const end = Math.min(content.length, match.index + match[0].length + 90);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < content.length ? '…' : '';
  return `${prefix}${content.slice(start, end).replace(/\s+/g, ' ').trim()}${suffix}`;
}

function analyzeContract(text: string, sourceName: string): RiskReport {
  const content = text.replace(/\s+/g, ' ').trim();
  const findings: Finding[] = [];
  let idCounter = 0;

  riskRules.forEach((rule) => {
    const count = countMatches(content, rule.pattern);
    if (count === 0) return;
    findings.push({
      id: String(++idCounter),
      category: rule.category,
      severity: rule.severity,
      title: count > 1 ? `${rule.title} (${count} matches)` : rule.title,
      description: rule.description,
      excerpt: findExcerpt(content, rule.pattern),
      recommendation: rule.recommendation,
    });
  });

  const coverage: ClauseCoverage[] = coverageRules.map((rule) => ({
    name: rule.name,
    present: countMatches(content, rule.pattern) > 0,
    important: rule.important,
  }));

  let missingImportant = 0;
  coverage.forEach((clause) => {
    if (clause.present) return;
    const rule = coverageRules.find((r) => r.name === clause.name);
    const severity: Severity = clause.important ? 'medium' : 'low';
    if (clause.important) missingImportant += 1;
    findings.push({
      id: String(++idCounter),
      category: 'Missing Clause',
      severity,
      title: `Missing: ${clause.name}`,
      description: `The contract does not appear to contain a ${clause.name.toLowerCase()} clause.`,
      recommendation: rule?.recommendation ?? `Add a ${clause.name.toLowerCase()} clause.`,
    });
  });

  findings.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);

  const high = findings.filter((f) => f.severity === 'high').length;
  const medium = findings.filter((f) => f.severity === 'medium').length;
  const low = findings.filter((f) => f.severity === 'low').length;

  const penalty = high * 16 + medium * 7 + low * 3;
  const score = Math.max(0, Math.min(100, Math.round(100 * Math.exp(-penalty / 110))));
  const riskLevel: RiskReport['riskLevel'] =
    score >= 85 ? 'Minimal' : score >= 65 ? 'Low' : score >= 45 ? 'Medium' : score >= 25 ? 'High' : 'Critical';

  return {
    score,
    riskLevel,
    totalFindings: findings.length,
    high,
    medium,
    low,
    findings,
    coverage,
    missingImportant,
    wordCount: content.split(/\s+/).filter(Boolean).length,
    analyzedAt: new Date().toLocaleString(),
    sourceName,
  };
}

function readTextFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? '').replace(/^\uFEFF/, ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

async function extractPdfText(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({
    data: bytes,
    standardFontDataUrl: '/standard_fonts/',
  }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const pageContent = await page.getTextContent();
    const strings = pageContent.items.map((item) => ('str' in item ? item.str : ''));
    text += `${strings.join(' ')}\n\n`;
  }
  return text;
}

function AnimatedNumber({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  return (
    <span>
      {`${new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value)}${suffix}`}
    </span>
  );
}

function ScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference * 0.75;
  const color = score >= 85 ? '#22c55e' : score >= 65 ? '#84cc16' : score >= 45 ? '#eab308' : score >= 25 ? '#f97316' : '#ef4444';

  return (
    <div className="relative flex items-center justify-center">
      <svg width="140" height="120" viewBox="0 0 140 120">
        <circle
          cx="70"
          cy="65"
          r="45"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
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
          stroke={color}
          strokeWidth="10"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          strokeLinecap="round"
          transform="rotate(135, 70, 65)"
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </svg>
      <div className="absolute text-center text-white">
        <span className="text-2xl font-extrabold">
          <AnimatedNumber value={score} suffix="/100" />
        </span>
        <p className="text-[10px] text-white/70 font-medium mt-0.5">Safety Score</p>
      </div>
    </div>
  );
}

function FindingCard({ finding, index }: { finding: Finding; index: number }) {
  const config = severityConfig[finding.severity];
  const Icon = config.icon;
  return (
    <motion.div
      className={`rounded-xl border ${config.border} ${config.bg} p-4`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 12px -4px rgba(0,0,0,0.1)' }}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg bg-white/70`}>
          <Icon className={`h-5 w-5 ${config.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                {finding.category}
              </span>
              <h4 className="font-semibold text-gray-900 text-sm">{finding.title}</h4>
            </div>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-white ${config.color} ${config.border} border`}
            >
              {config.label}
            </span>
          </div>
          <p className="text-xs text-gray-600 mb-2">{finding.description}</p>
          {finding.excerpt && (
            <blockquote className="text-xs italic text-gray-500 border-l-2 border-gray-300 pl-2 mb-2">
              “{finding.excerpt}”
            </blockquote>
          )}
          <div className="flex items-start gap-1.5 text-xs">
            <Sparkles className="h-3 w-3 text-purple-500 mt-0.5 flex-shrink-0" />
            <span className="text-purple-700 font-medium">{finding.recommendation}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ContractRiskDetector() {
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [inputMode, setInputMode] = useState<'paste' | 'upload'>('paste');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<RiskReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = useCallback(() => {
    setText('');
    setFile(null);
    setReport(null);
    setError(null);
    setDragActive(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const dropped = e.dataTransfer.files?.[0];
    if (!dropped) return;
    setInputMode('upload');
    setReport(null);
    const validationError = validateFile(dropped);
    if (validationError) {
      setFile(null);
      setError(validationError);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFile(dropped);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setInputMode('upload');
    setReport(null);
    const validationError = validateFile(selected);
    if (validationError) {
      setFile(null);
      setError(validationError);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFile(selected);
    setError(null);
  }, []);

  const hasInput =
    inputMode === 'paste' ? countNonWhitespace(text) >= MIN_TEXT_CHARS : Boolean(file);

  const runAnalysis = useCallback(async () => {
    setError(null);
    setIsAnalyzing(true);
    setReport(null);
    try {
      let content = '';
      let sourceName = 'Pasted contract';

      if (inputMode === 'upload' && file) {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          return;
        }
        sourceName = file.name;
        if (getFileKind(file) === 'pdf') {
          content = await extractPdfText(file);
        } else {
          content = await readTextFile(file);
        }
      } else {
        content = text;
      }

      if (countNonWhitespace(content) < MIN_TEXT_CHARS) {
        setError(
          'We could not read enough text from this document. Try another file or paste the contract text directly.'
        );
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 900));
      setReport(analyzeContract(content, sourceName));
    } catch {
      setError('Unable to analyze this document. Please try again or paste the text directly.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [file, inputMode, text]);

  const handleAnalyzeClick = useCallback(() => {
    if (!hasInput || isAnalyzing) return;
    runAnalysis();
  }, [hasInput, isAnalyzing, runAnalysis]);

  const generatePdfReport = useCallback(async () => {
    if (!report) return;
    setPdfGenerating(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(124, 58, 237);
      doc.rect(0, 0, pageWidth, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('Contract Risk Report', pageWidth / 2, 20, { align: 'center' });
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('SpaceSign | space-sign.ai', pageWidth / 2, 30, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 37, { align: 'center' });

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Summary', 20, 58);
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 61, pageWidth - 20, 61);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const rows: [string, string][] = [
        ['Source', report.sourceName],
        ['Safety Score', `${report.score}/100`],
        ['Risk Level', report.riskLevel],
        ['Total Findings', `${report.totalFindings}`],
        ['High / Medium / Low', `${report.high} / ${report.medium} / ${report.low}`],
        ['Missing Key Clauses', `${report.missingImportant}`],
        ['Word Count', `${report.wordCount}`],
      ];

      let y = 68;
      rows.forEach(([label, value]) => {
        doc.setFont('helvetica', 'normal');
        doc.text(label, 25, y);
        doc.setFont('helvetica', 'bold');
        doc.text(value, 120, y);
        y += 8;
      });

      y += 4;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Findings', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      const footerTop = 280;
      const contentBottom = 272;

      report.findings.forEach((finding) => {
        const titleLines = doc.splitTextToSize(
          `[${finding.severity.toUpperCase()}] ${finding.title}`,
          pageWidth - 50
        );
        const descLines = doc.splitTextToSize(finding.description, pageWidth - 55);
        const recLines = doc.splitTextToSize(`Recommendation: ${finding.recommendation}`, pageWidth - 55);
        const blockHeight = titleLines.length * 5.5 + descLines.length * 5 + recLines.length * 5 + 10;

        if (y + blockHeight > contentBottom) {
          doc.addPage();
          y = 25;
        }

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(titleLines, 25, y);
        y += titleLines.length * 5.5 + 1;
        doc.setFont('helvetica', 'normal');
        doc.text(descLines, 30, y);
        y += descLines.length * 5 + 2;
        doc.setFont('helvetica', 'italic');
        doc.text(recLines, 30, y);
        y += recLines.length * 5 + 6;
      });

      const pageCount = doc.getNumberOfPages();
      for (let p = 1; p <= pageCount; p++) {
        doc.setPage(p);
        doc.setFillColor(245, 245, 250);
        doc.rect(0, footerTop, pageWidth, 297 - footerTop, 'F');
        doc.setTextColor(100, 100, 100);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.text('Generated by SpaceSign Contract Risk Detector. Not legal advice.', pageWidth / 2, footerTop + 6, { align: 'center' });
        doc.text('For professional review, consult qualified legal counsel.', pageWidth / 2, footerTop + 11, { align: 'center' });
        doc.text(
          `© ${new Date().getFullYear()} Space AI Inc. All rights reserved.  |  Page ${p} of ${pageCount}`,
          pageWidth / 2,
          footerTop + 16,
          { align: 'center' }
        );
      }

      doc.save('SpaceSign-Contract-Risk-Report.pdf');
    } catch {
      setError('Unable to generate the PDF report. Please try again.');
    } finally {
      setPdfGenerating(false);
    }
  }, [report]);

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
          className="inline-flex items-center gap-2 rounded-full bg-violet-100/80 border border-violet-200/50 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <ShieldAlert className="h-4 w-4 text-violet-600" />
          <span className="text-sm font-semibold text-violet-800">Free Contract Risk Detector</span>
        </motion.div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Contract Risk{' '}
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Detector
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Paste a contract or upload a PDF to instantly flag risky clauses, missing protections,
          and one-sided terms — with a risk score and fix recommendations.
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
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FileSearch className="h-5 w-5 text-violet-500" />
                Review Contract
              </h2>
              {(text || file) && (
                <motion.button
                  onClick={reset}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reset
                </motion.button>
              )}
            </div>

            {/* Mode Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-gray-100 mb-5">
              {[
                { mode: 'paste' as const, label: 'Paste text', icon: ClipboardPaste },
                { mode: 'upload' as const, label: 'Upload file', icon: FileUp },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = inputMode === tab.mode;
                return (
                  <button
                    key={tab.mode}
                    onClick={() => {
                      if (inputMode === tab.mode) return;
                      setInputMode(tab.mode);
                      setReport(null);
                      setError(null);
                    }}
                    className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                      active ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {inputMode === 'paste' ? (
              <div>
                <textarea
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    setReport(null);
                    setError(null);
                  }}
                  placeholder="Paste your contract, NDA, MSA, or terms of service here..."
                  className="w-full h-56 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-300 resize-none"
                />
                <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
                  <span>{text.trim().split(/\s+/).filter(Boolean).length} words</span>
                  <span>Minimum 40 characters</span>
                </div>
              </div>
            ) : (
              <div
                className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  dragActive
                    ? 'border-violet-400 bg-violet-50'
                    : file
                    ? 'border-green-300 bg-green-50'
                    : 'border-gray-200 bg-gray-50 hover:border-violet-300 hover:bg-violet-50/50'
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
                  accept=".pdf,.txt,.md,application/pdf,text/plain"
                  onChange={handleFileChange}
                />

                {file ? (
                  <div className="space-y-3">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-green-100 flex items-center justify-center">
                      <FileText className="h-7 w-7 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 truncate max-w-[220px] mx-auto">{file.name}</p>
                      <p className="text-sm text-gray-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                        setReport(null);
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
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center">
                      <Upload className="h-7 w-7 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Drag & drop your contract</p>
                      <p className="text-sm text-gray-500 mt-1">or click to browse — PDF or TXT</p>
                    </div>
                    <p className="text-xs text-gray-400">For Word documents, paste the text instead.</p>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <motion.button
              onClick={handleAnalyzeClick}
              disabled={!hasInput || isAnalyzing}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-violet-500/25 disabled:opacity-60 disabled:cursor-not-allowed"
              whileHover={hasInput && !isAnalyzing ? { scale: 1.02, boxShadow: '0 20px 40px -12px rgba(124,58,237,0.4)' } : {}}
              whileTap={hasInput && !isAnalyzing ? { scale: 0.98 } : {}}
            >
              {isAnalyzing ? <Loader2 className="h-5 w-5 animate-spin" /> : <ScanLine className="h-5 w-5" />}
              {isAnalyzing ? 'Analyzing...' : 'Analyze Contract'}
            </motion.button>

            <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
              <Lock className="h-3 w-3" />
              Processed locally in your browser — never uploaded
            </p>

            <div className="mt-8 space-y-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">What we check</p>
              {[
                { icon: AlertTriangle, label: 'Risky & one-sided clauses', color: 'text-red-500' },
                { icon: Scale, label: 'Liability caps & indemnities', color: 'text-amber-500' },
                { icon: ListChecks, label: 'Missing key protections', color: 'text-blue-500' },
                { icon: Gavel, label: 'Dispute & governing-law terms', color: 'text-violet-500' },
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
            {isAnalyzing ? (
              <motion.div
                key="analyzing"
                className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-violet-100 flex items-center justify-center mb-6">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                      <FileSearch className="h-10 w-10 text-violet-600" />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Reviewing Contract...</h3>
                  <p className="text-gray-500 mb-6">Scanning clauses against common risk patterns</p>
                  <div className="max-w-xs mx-auto space-y-3">
                    {['Extracting text...', 'Detecting risky clauses...', 'Checking missing protections...', 'Scoring risk...'].map((step, i) => (
                      <motion.div
                        key={step}
                        className="flex items-center gap-3 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.35 }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-violet-500"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 0.5, delay: i * 0.35 }}
                        />
                        <span className="text-gray-600">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : report ? (
              <motion.div key="results" className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className={`bg-gradient-to-r ${riskLevelConfig[report.riskLevel].gradient} p-6 text-white`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-sm font-medium">Contract Safety Score</p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-4xl font-extrabold">{report.score}</span>
                          <span className="text-white/80">/100</span>
                        </div>
                        <div className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full ${riskLevelConfig[report.riskLevel].bg} ${riskLevelConfig[report.riskLevel].color} text-sm font-semibold`}>
                          <ShieldAlert className="h-4 w-4" />
                          {report.riskLevel} Risk
                        </div>
                      </div>
                      <ScoreGauge score={report.score} />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 divide-x divide-gray-100">
                    {[
                      { label: 'Findings', value: report.totalFindings, color: 'text-gray-900' },
                      { label: 'High', value: report.high, color: 'text-red-600' },
                      { label: 'Medium', value: report.medium, color: 'text-amber-600' },
                      { label: 'Missing', value: report.missingImportant, color: 'text-violet-600' },
                    ].map((stat) => (
                      <div key={stat.label} className="p-4 text-center">
                        <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                        <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File info / export */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-gray-100 flex-shrink-0">
                        <FileText className="h-5 w-5 text-gray-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{report.sourceName}</p>
                        <p className="text-xs text-gray-500">
                          {report.wordCount} words • Analyzed {report.analyzedAt}
                        </p>
                      </div>
                    </div>
                    <motion.button
                      onClick={generatePdfReport}
                      disabled={pdfGenerating}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-sm transition-colors flex-shrink-0"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {pdfGenerating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      Export
                    </motion.button>
                  </div>
                </div>

                {/* Findings */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Findings ({report.findings.length})
                  </h3>
                  <div className="space-y-3">
                    {report.findings.map((finding, index) => (
                      <FindingCard key={finding.id} finding={finding} index={index} />
                    ))}
                    {report.findings.length === 0 && (
                      <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-xl p-4">
                        <CheckCircle className="h-5 w-5" />
                        No common risk patterns detected. Still have a professional review high-value contracts.
                      </div>
                    )}
                  </div>
                </div>

                {/* Clause coverage */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ListChecks className="h-5 w-5 text-violet-500" />
                    Clause Coverage
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {report.coverage.map((clause) => (
                      <div
                        key={clause.name}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm border ${
                          clause.present
                            ? 'bg-green-50 border-green-200 text-green-800'
                            : clause.important
                            ? 'bg-red-50 border-red-200 text-red-800'
                            : 'bg-gray-50 border-gray-200 text-gray-600'
                        }`}
                      >
                        {clause.present ? (
                          <CheckCircle className="h-4 w-4 flex-shrink-0" />
                        ) : (
                          <X className="h-4 w-4 flex-shrink-0" />
                        )}
                        <span className="truncate">{clause.name}</span>
                        {!clause.present && clause.important && (
                          <span className="ml-auto text-[10px] font-semibold uppercase">Key</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Disclaimer + CTA */}
                <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl border border-violet-100 p-6">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-violet-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-gray-600">
                      This tool uses automated pattern matching for educational purposes and is not legal advice.
                      Contract language is nuanced — always have qualified counsel review important agreements.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://sign.pmspace.ai/signin"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition"
                    >
                      Automate review with SpaceSign
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50 transition"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Check another contract
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center mb-6">
                    <ShieldAlert className="h-10 w-10 text-violet-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Review</h3>
                  <p className="text-gray-500 max-w-md mx-auto mb-8">
                    Add a contract to surface risky clauses, liability traps, and missing protections
                    before you sign.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-lg mx-auto">
                    {[
                      { title: 'Risk score', desc: '0–100 safety rating' },
                      { title: 'Clause excerpts', desc: 'See the exact wording' },
                      { title: 'Fix suggestions', desc: 'Actionable next steps' },
                    ].map((item) => (
                      <div key={item.title} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800">
                          <ChevronRight className="h-4 w-4 text-violet-500" />
                          {item.title}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
