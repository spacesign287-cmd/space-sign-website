import type { FaqItem } from '@/lib/schema';

/**
 * Canonical FAQ content for the /faq page.
 *
 * Answers are intentionally conservative and limited to capabilities that are
 * already described on the public website. Quantitative claims (customers,
 * uptime, AI accuracy, certifications) are omitted until the business owner
 * supplies verified evidence.
 */
export const faqs: FaqItem[] = [
  {
    question: 'What is SpaceSign?',
    answer:
      'SpaceSign is an AI-powered contract analysis and electronic signature platform. Teams upload PDF documents to get clause extraction, potential risk highlights, and conversational document chat, then send agreements for secure electronic signature with an audit trail.',
  },
  {
    question: 'What is AI-powered contract management?',
    answer:
      'AI-powered contract management uses machine learning and natural language processing to read contracts, extract key clauses, flag potential issues, and summarize obligations. SpaceSign applies these capabilities across contract review, signing, and lifecycle tracking so teams spend less time on manual reading.',
  },
  {
    question: 'How does SpaceSign work?',
    answer:
      'You upload a PDF to SpaceSign. The platform analyzes the document, surfaces clauses and potential risks, and lets you ask questions about it in a chat interface. When an agreement is ready, you add signing fields, invite recipients, and collect electronic signatures with a tamper-evident audit trail.',
  },
  {
    question: 'How do users create and send digital agreements?',
    answer:
      'Users can start from the contract template library or upload an existing PDF, add recipients and signature fields, and send the agreement through a signing workflow. SpaceSign supports sequential and parallel signing routes and tracks status in one place.',
  },
  {
    question: 'How does electronic signing work in SpaceSign?',
    answer:
      'Recipients open a secure signing link, review the document, and apply an electronic signature by typing, drawing, or uploading a signature. Each signing event is recorded in an audit trail that captures who signed and when, supporting the requirements of e-signature laws such as the ESIGN Act, UETA, and eIDAS.',
  },
  {
    question: "How does SpaceSign's AI help review contracts?",
    answer:
      "SpaceSign's AI reads the document to extract clauses, highlight potential risks, and answer natural-language questions such as \"What is the termination clause?\" Answers are drawn from the uploaded document. AI output is assistive and should be reviewed by a qualified person before legal or business decisions.",
  },
  {
    question: 'Which clause types can the AI identify?',
    answer:
      "SpaceSign's AI can identify and extract common clause types including confidentiality, termination, payment, liability, governing law, and force majeure clauses, helping users locate critical terms quickly.",
  },
  {
    question: 'What contract management features are available?',
    answer:
      'Capabilities include AI contract analysis, document chat, clause extraction, risk highlighting, electronic signature, audit trails, contract lifecycle management, document intelligence, online notarization, and self-hosted deployment for organizations that need it.',
  },
  {
    question: 'How can businesses manage documents and workflows?',
    answer:
      'Businesses can upload and organize PDF documents, route them through signing workflows, track status in real time, and keep a tamper-evident record of each action. Enterprise options add integrations, API access, and self-hosted deployment.',
  },
  {
    question: 'What security features are available?',
    answer:
      'SpaceSign uses encryption for data at rest and in transit, role-based access controls, and tamper-evident audit trails. Self-hosting is available for organizations that need to keep data on their own infrastructure. Certification status such as SOC 2 or HIPAA should be confirmed with the SpaceSign team before procurement.',
  },
  {
    question: 'Is SpaceSign compliant with e-signature laws?',
    answer:
      'SpaceSign is designed to comply with the ESIGN Act and UETA in the United States and eIDAS in the European Union. Compliance depends on how a document and signing process are configured, so contact the team for jurisdiction-specific guidance.',
  },
  {
    question: 'Who can use SpaceSign?',
    answer:
      'SpaceSign is built for small and mid-sized businesses and enterprises. It is used by legal, sales, operations, procurement, HR, and finance teams, and by organizations in industries including construction, healthcare, legal, real estate, insurance, government, education, and life sciences.',
  },
  {
    question: 'What business problems does SpaceSign solve?',
    answer:
      'SpaceSign reduces time spent reading contracts manually, helps teams spot potentially risky clauses earlier, speeds up signature collection, and creates a searchable record of signed agreements. It is aimed at organizations that handle frequent contracts without a large legal team.',
  },
  {
    question: 'How can users get started?',
    answer:
      'You can create a free account to trial the platform or request a guided demo. A free tier includes up to 5 documents per month, and paid plans start at $7 per month according to the published pricing page.',
  },
  {
    question: 'What integrations are supported?',
    answer:
      'SpaceSign provides API access and webhook support, and can connect with other tools through automation platforms such as Zapier. Integration scope varies by plan; contact the team for specific requirements.',
  },
  {
    question: 'What pricing options are available?',
    answer:
      'Published plans include a free tier with up to 5 documents per month, an Individual plan at $7 per month, a Lite plan at $10 per month, and a Pro plan at $15 per month. Confirm current pricing on the pricing page, as plans may change.',
  },
  {
    question: 'What file formats are supported?',
    answer:
      'SpaceSign supports PDF documents for signing and AI-assisted analysis.',
  },
  {
    question: 'How can users contact support?',
    answer:
      'Email info@spaceaiapp.com for general and sales questions or support@spaceaiapp.com for customer support. You can also call +65 8611 1900 or request a demo through the website.',
  },
];

export const faqRelatedLinks = [
  { href: '/ai-contract-analysis', label: 'AI Contract Analysis' },
  { href: '/electronic-signature-software', label: 'Electronic Signature Software' },
  { href: '/products/ai-document-intelligence', label: 'AI Document Intelligence' },
  { href: '/products/iam', label: 'Intelligent Agreement Management' },
  { href: '/online-notary-services', label: 'Online Notary Services' },
  { href: '/contract-template-library', label: 'Contract Template Library' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/security', label: 'Security' },
  { href: '/compliance', label: 'Compliance' },
  { href: '/tools', label: 'Free Tools' },
  { href: '/request-a-demo', label: 'Request a Demo' },
];
