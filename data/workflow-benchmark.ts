export interface BenchmarkQuestion {
  id: number;
  question: string;
  subtitle?: string;
  options: {
    text: string;
    points: number;
    tag: string;
  }[];
}

export interface BenchmarkRecommendation {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface MaturityLevel {
  level: string;
  range: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export const benchmarkQuestions: BenchmarkQuestion[] = [
  {
    id: 1,
    question: 'How large is your team that handles document signing and approvals?',
    subtitle: 'Include all people who touch documents before or after signatures.',
    options: [
      { text: 'Just me / 1–2 people', points: 10, tag: 'solo' },
      { text: 'Small team (3–10 people)', points: 25, tag: 'small-team' },
      { text: 'Medium team (11–50 people)', points: 40, tag: 'medium-team' },
      { text: 'Large department (50+ people)', points: 50, tag: 'large-team' },
    ],
  },
  {
    id: 2,
    question: 'How many documents does your team process for signature per month?',
    subtitle: 'Estimate total across all document types.',
    options: [
      { text: 'Under 10', points: 10, tag: 'low-volume' },
      { text: '10–50', points: 25, tag: 'medium-volume' },
      { text: '51–200', points: 40, tag: 'high-volume' },
      { text: '200+', points: 50, tag: 'very-high-volume' },
    ],
  },
  {
    id: 3,
    question: 'What is your average document turnaround time (from send to fully signed)?',
    subtitle: 'Time elapsed between sending a document and all parties signing.',
    options: [
      { text: 'More than 7 days', points: 10, tag: 'slow-turnaround' },
      { text: '3–7 days', points: 25, tag: 'moderate-turnaround' },
      { text: '1–3 days', points: 40, tag: 'fast-turnaround' },
      { text: 'Under 24 hours', points: 50, tag: 'instant-turnaround' },
    ],
  },
  {
    id: 4,
    question: 'How do you currently collect signatures?',
    subtitle: 'Select the primary method your team relies on.',
    options: [
      { text: 'Print, sign on paper, scan/email back', points: 5, tag: 'paper' },
      { text: 'PDFs with typed/drawn signatures', points: 15, tag: 'basic-digital' },
      { text: 'A basic e-signature tool (DocuSign, Adobe Sign, etc.)', points: 30, tag: 'basic-esign' },
      { text: 'An integrated e-signature platform with workflows', points: 50, tag: 'integrated-esign' },
    ],
  },
  {
    id: 5,
    question: 'How do you track document status and follow up on pending signatures?',
    subtitle: 'How do you know if a document has been viewed or signed?',
    options: [
      { text: 'We don\'t — we follow up manually via email/phone', points: 5, tag: 'no-tracking' },
      { text: 'Basic email notifications from a signing tool', points: 20, tag: 'email-tracking' },
      { text: 'Dashboard showing sent/viewed/signed status', points: 35, tag: 'dashboard-tracking' },
      { text: 'Automated reminders + real-time status + reporting', points: 50, tag: 'advanced-tracking' },
    ],
  },
  {
    id: 6,
    question: 'How does your team handle document templates and reusable contracts?',
    subtitle: 'Consider NDAs, agreements, proposals, and standard forms.',
    options: [
      { text: 'Every document is created from scratch', points: 5, tag: 'no-templates' },
      { text: 'We have some Word/PDF templates stored locally', points: 20, tag: 'local-templates' },
      { text: 'Centralized templates with fillable fields', points: 35, tag: 'central-templates' },
      { text: 'Automated template generation with dynamic fields', points: 50, tag: 'auto-templates' },
    ],
  },
  {
    id: 7,
    question: 'How do you store and search for signed documents?',
    subtitle: 'Think about how easy it is to retrieve a past agreement.',
    options: [
      { text: 'Email attachments / local folders / no system', points: 5, tag: 'unorganized' },
      { text: 'Shared drive (Google Drive, Dropbox, etc.)', points: 20, tag: 'cloud-storage' },
      { text: 'Dedicated document management system', points: 35, tag: 'dms' },
      { text: 'Integrated platform with AI-powered search', points: 50, tag: 'ai-search' },
    ],
  },
  {
    id: 8,
    question: 'Does your industry require compliance with e-signature regulations?',
    subtitle: 'ESIGN Act, UETA, eIDAS, or sector-specific rules.',
    options: [
      { text: 'No regulatory requirements', points: 20, tag: 'no-compliance' },
      { text: 'Some requirements, but not strictly enforced', points: 30, tag: 'light-compliance' },
      { text: 'Yes — audit trails and tamper evidence are required', points: 45, tag: 'strict-compliance' },
      { text: 'Yes — with specific certifications or industry standards', points: 50, tag: 'certified-compliance' },
    ],
  },
  {
    id: 9,
    question: 'How do external parties (clients, vendors, partners) sign your documents?',
    subtitle: 'Consider the experience from the counterparty\'s perspective.',
    options: [
      { text: 'They print, sign, and scan back', points: 5, tag: 'external-paper' },
      { text: 'They sign PDFs with a basic tool or email', points: 20, tag: 'external-basic' },
      { text: 'They use an e-signature link we send them', points: 35, tag: 'external-esign' },
      { text: 'They have a branded signing portal / embedded experience', points: 50, tag: 'external-branded' },
    ],
  },
  {
    id: 10,
    question: 'How do you handle document versioning and collaboration before signing?',
    subtitle: 'When multiple people review or edit before a document is finalized.',
    options: [
      { text: 'Email chains with attachments — no version control', points: 5, tag: 'email-collab' },
      { text: 'Shared docs with comments (Google Docs, etc.)', points: 20, tag: 'basic-collab' },
      { text: 'Review/approval workflow in a contract tool', points: 35, tag: 'workflow-collab' },
      { text: 'AI-assisted review with risk flagging and clause suggestions', points: 50, tag: 'ai-collab' },
    ],
  },
];

export const maturityLevels: MaturityLevel[] = [
  {
    level: 'Reactive',
    range: '0–25%',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    description: 'Your document workflow relies heavily on manual processes, creating delays, errors, and compliance gaps. Significant efficiency gains are available.',
  },
  {
    level: 'Developing',
    range: '26–50%',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description: 'You have some digital tools in place but they\'re fragmented. Standardizing and integrating your processes will unlock measurable improvements.',
  },
  {
    level: 'Structured',
    range: '51–75%',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Your team uses dedicated tools with good adoption. Focus now shifts to automation, analytics, and eliminating remaining manual bottlenecks.',
  },
  {
    level: 'Optimized',
    range: '76–100%',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    description: 'Your workflow is mature with integrated systems, automated templates, and compliance built in. You\'re positioned for continuous improvement.',
  },
];

export const industryBenchmarks = [
  { name: 'Average Across All Industries', score: 48 },
  { name: 'Legal & Compliance', score: 55 },
  { name: 'Financial Services', score: 62 },
  { name: 'Real Estate', score: 44 },
  { name: 'Healthcare', score: 38 },
  { name: 'Technology / SaaS', score: 68 },
  { name: 'Manufacturing', score: 35 },
  { name: 'Human Resources', score: 50 },
];
