export type EventType =
  | 'Webinar'
  | 'Training'
  | 'Workshop'
  | 'User Group'
  | 'Conference';

export type EventFormat = 'Online' | 'On-site' | 'Hybrid';

export interface TrainingEvent {
  id: string;
  title: string;
  type: EventType;
  startDate: string;
  endDate?: string;
  displayMonth: string;
  displayDay: string;
  displayYear: string;
  displayDate: string;
  time: string;
  location: string;
  format: EventFormat;
  host: string;
  description: string;
  href: string;
  price: string;
  priceUSD: number;
  featured?: boolean;
}

export const eventTypes: Array<'All' | EventType> = [
  'All',
  'Webinar',
  'Training',
  'Workshop',
  'User Group',
  'Conference',
];

export const trainingEvents: TrainingEvent[] = [
  {
    id: 'live-onboarding-december',
    title: 'SpaceSign Live Onboarding: Send and Sign Your First Agreement',
    type: 'Webinar',
    startDate: '2026-12-09',
    displayMonth: 'Dec',
    displayDay: '09',
    displayYear: '2026',
    displayDate: 'December 9, 2026',
    time: '10:00–11:00 SGT (UTC+8)',
    location: 'Online',
    format: 'Online',
    host: 'SpaceSign Academy',
    description:
      'A guided walkthrough of the signing workspace: upload a document, add signers, place fields, and track completion from one dashboard.',
    href: '/request-a-demo',
    price: 'Free',
    priceUSD: 0,
    featured: true,
  },
  {
    id: 'administrator-certification-december',
    title: 'SpaceSign Administrator Certification',
    type: 'Training',
    startDate: '2026-12-15',
    endDate: '2026-12-16',
    displayMonth: 'Dec',
    displayDay: '15',
    displayYear: '2026',
    displayDate: 'December 15–16, 2026',
    time: '09:00–13:00 SGT (UTC+8)',
    location: 'Online',
    format: 'Online',
    host: 'SpaceSign Academy',
    description:
      'Two hands-on days for workspace admins covering user management, brand controls, templates, audit trails, and retention policies.',
    href: '#request-training',
    price: '$499',
    priceUSD: 499,
    featured: true,
  },
  {
    id: 'ai-contract-review-workshop-january',
    title: 'AI Contract Review Workshop: Risk Detection in Practice',
    type: 'Workshop',
    startDate: '2027-01-14',
    displayMonth: 'Jan',
    displayDay: '14',
    displayYear: '2027',
    displayDate: 'January 14, 2027',
    time: '15:00–17:00 SGT (UTC+8)',
    location: 'Online',
    format: 'Online',
    host: 'SpaceSign AI Team',
    description:
      'Work through real redlined contracts with AI clause extraction, risk scoring, and document chat, then build a reusable review checklist.',
    href: '#request-training',
    price: '$199',
    priceUSD: 199,
  },
  {
    id: 'legal-ops-user-group-january',
    title: 'SpaceSign User Group: Legal Operations',
    type: 'User Group',
    startDate: '2027-01-28',
    displayMonth: 'Jan',
    displayDay: '28',
    displayYear: '2027',
    displayDate: 'January 28, 2027',
    time: '16:00–18:00 SGT (UTC+8)',
    location: 'Singapore',
    format: 'Hybrid',
    host: 'SpaceSign Community',
    description:
      'An open forum for legal operations teams to share workflow designs, benchmark turnaround times, and shape the product roadmap.',
    href: '#request-training',
    price: 'Free',
    priceUSD: 0,
  },
  {
    id: 'signature-compliance-webinar-february',
    title: 'Signature Compliance Essentials for Regulated Teams',
    type: 'Webinar',
    startDate: '2027-02-11',
    displayMonth: 'Feb',
    displayDay: '11',
    displayYear: '2027',
    displayDate: 'February 11, 2027',
    time: '11:00–12:00 SGT (UTC+8)',
    location: 'Online',
    format: 'Online',
    host: 'SpaceSign Trust Team',
    description:
      'Understand eIDAS, ESIGN, UETA, and audit-trail requirements, and see how identity verification and tamper-evident records map to each.',
    href: '#request-training',
    price: 'Free',
    priceUSD: 0,
  },
  {
    id: 'developer-api-workshop-february',
    title: 'Developer Workshop: SpaceSign API, Webhooks, and Embedded Signing',
    type: 'Workshop',
    startDate: '2027-02-24',
    endDate: '2027-02-25',
    displayMonth: 'Feb',
    displayDay: '24',
    displayYear: '2027',
    displayDate: 'February 24–25, 2027',
    time: '14:00–18:00 SGT (UTC+8)',
    location: 'Online',
    format: 'Online',
    host: 'SpaceSign Engineering',
    description:
      'A build-along session for engineering teams: authenticate, create envelopes, embed signing, subscribe to webhooks, and sync status to your CRM.',
    href: '#request-training',
    price: '$399',
    priceUSD: 399,
  },
  {
    id: 'esign-automation-summit-march',
    title: 'eSignature Automation Summit 2027',
    type: 'Conference',
    startDate: '2027-03-10',
    displayMonth: 'Mar',
    displayDay: '10',
    displayYear: '2027',
    displayDate: 'March 10, 2027',
    time: '09:00–17:00 SGT (UTC+8)',
    location: 'Singapore',
    format: 'Hybrid',
    host: 'SpaceSign',
    description:
      'A full-day customer conference with roadmap sessions, customer stories, hands-on labs, and the annual SpaceSign community awards.',
    href: '#request-training',
    price: '$249',
    priceUSD: 249,
    featured: true,
  },
];

export interface TrainingDay {
  id: string;
  label: string;
  title: string;
  summary: string;
  items: string[];
}

export const trainingProgram: TrainingDay[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    title: 'Foundations and signing workflows',
    summary:
      'Get comfortable in the workspace and complete a full agreement cycle from upload to signed certificate.',
    items: [
      'Introduction to AI-assisted agreement workflows — theory and demo',
      'Getting familiar with the SpaceSign workspace — guided demo',
      'Creating, sending, and tracking your first signing workflow — exercise',
      'Templates, forms, and reusable document libraries — theory',
      'Audit trails, certificates, and legal enforceability — theory',
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    title: 'AI review and automation',
    summary:
      'Put AI to work on real documents and connect signing to the systems your team already uses.',
    items: [
      'AI contract review and risk detection — hands-on exercise',
      'Clause extraction, obligations, and document chat — exercise',
      'Approval, routing, and conditional workflow logic — theory',
      'Integrations: API, webhooks, CRM, and cloud storage — exercise',
      'Identity verification and e-notarization — theory',
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    title: 'Advanced administration and scale',
    summary:
      'Configure governance, roll out to teams, and tailor the platform to your own agreement portfolio.',
    items: [
      'Admin console, roles, and team management — exercise',
      'Bulk send, branding, and conditional fields — exercise',
      'Compliance reporting, retention, and legal hold — theory',
      'Optional: developer deep dive on authentication and webhooks',
      'Optional: industry playbooks for legal, HR, sales, and procurement',
      'Questions, project clinics, and certification review',
    ],
  },
];

export interface TrainingTestimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const trainingTestimonials: TrainingTestimonial[] = [
  {
    quote:
      'The workshop moved us from ad-hoc signing to a documented workflow in two days. Our team left with templates, approval rules, and a clear owner for every step.',
    name: 'Legal Operations Lead',
    role: 'Legal Operations',
    company: 'Professional services firm',
  },
  {
    quote:
      'The AI review clinic was the most practical training I have attended. We tested our own contracts, found real risks, and built a checklist we still use every week.',
    name: 'Contract Manager',
    role: 'Commercial Contracts',
    company: 'Technology company',
  },
  {
    quote:
      'Our developers had embedded signing and webhook status syncing working before lunch on day two. The instructors knew exactly where teams usually get stuck.',
    name: 'Engineering Manager',
    role: 'Platform Engineering',
    company: 'Financial services company',
  },
  {
    quote:
      'The administrator certification gave our IT and compliance teams a shared language. Onboarding new departments is now a repeatable process instead of a project.',
    name: 'IT Director',
    role: 'IT and Security',
    company: 'Healthcare organization',
  },
  {
    quote:
      'We brought training on-site for a mixed group of legal, HR, and sales. The program was tailored to our document types and every participant left with a working workflow.',
    name: 'Head of Operations',
    role: 'Business Operations',
    company: 'Construction company',
  },
  {
    quote:
      'Clear, hands-on, and never theoretical for the sake of it. The instructors answered questions about our own edge cases and followed up with examples the next day.',
    name: 'Compliance Manager',
    role: 'Risk and Compliance',
    company: 'Insurance company',
  },
];
