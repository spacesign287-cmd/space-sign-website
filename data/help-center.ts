export type HelpIconName =
  | 'BookOpen'
  | 'GraduationCap'
  | 'Compass'
  | 'Code2'
  | 'HelpCircle'
  | 'LifeBuoy'
  | 'Wrench'
  | 'ShieldCheck'
  | 'FileText'
  | 'Signature'
  | 'Sparkles'
  | 'Users';

export type HelpSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
  steps?: string[];
  note?: string;
};

export type HelpArticle = {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  updated: string;
  keywords: string[];
  sections: HelpSection[];
};

export type HelpCollectionKey = 'docs' | 'tutorials' | 'guides' | 'api';

export type HelpCollection = {
  key: HelpCollectionKey;
  title: string;
  shortTitle: string;
  description: string;
  icon: HelpIconName;
  accent: string;
  articles: HelpArticle[];
};

export const helpCollections: Record<HelpCollectionKey, HelpCollection> = {
  docs: {
    key: 'docs',
    title: 'Documentation',
    shortTitle: 'Docs',
    description:
      'Product documentation for uploading documents, analyzing contracts with AI, sending agreements, and managing signatures.',
    icon: 'BookOpen',
    accent: 'purple',
    articles: [
      {
        slug: 'getting-started',
        title: 'Get started with SpaceSign',
        description:
          'Create an account, understand the workspace, and run your first upload-to-signature workflow.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['getting started', 'account', 'onboarding', 'first document', 'workflow'],
        sections: [
          {
            heading: 'What you can do with SpaceSign',
            body: [
              'SpaceSign combines AI contract analysis with an electronic signature workflow. You can upload a PDF, ask questions about it, review extracted clauses and potential risks, and then send the same document out for signature with a tamper-evident audit trail.',
            ],
            bullets: [
              'Upload and analyze PDF agreements, NDAs, leases, and other business documents.',
              'Chat with a single document or a batch of documents to find terms quickly.',
              'Extract clauses such as confidentiality, termination, payment, liability, governing law, and force majeure.',
              'Send signature requests with sequential or parallel signing routes.',
              'Track recipient status and keep a record of every signing event.',
            ],
          },
          {
            heading: 'Create your account',
            steps: [
              'Open the sign-in page and choose the option to create a free account.',
              'Verify your email address using the one-time code that is sent to you.',
              'Complete your profile so agreements show the correct sender name.',
              'Choose a plan or start on the free tier to trial the platform.',
            ],
            note:
              'A free tier is available for light usage. Plan limits and monthly document allowances are listed on the pricing page.',
          },
          {
            heading: 'Run your first workflow',
            steps: [
              'Upload a PDF from your device or drag it into the workspace.',
              'Open the AI analysis panel and review the summary, clauses, and potential risks.',
              'Ask a question in document chat, for example "What is the termination notice period?"',
              'When the agreement is ready, add recipients and signature fields.',
              'Send the request and follow the status until every recipient has signed.',
            ],
          },
          {
            heading: 'Where to go next',
            body: [
              'If you already know what you want to do, jump straight to the relevant guide. Otherwise the tutorials walk through complete workflows step by step.',
            ],
          },
        ],
      },
      {
        slug: 'uploading-and-analyzing-documents',
        title: 'Upload and analyze documents',
        description:
          'How document upload works, what the AI analysis produces, and how to read AI output responsibly.',
        readTime: '7 min read',
        updated: '2026-01-12',
        keywords: ['upload', 'PDF', 'AI analysis', 'metadata', 'clauses', 'document chat'],
        sections: [
          {
            heading: 'Supported uploads',
            body: [
              'SpaceSign works with PDF documents. Upload a single file to analyze it on its own, or add several files when you want to review a batch. Very large files and scanned documents are supported, but text-based PDFs generally produce more reliable extraction than low-quality scans.',
            ],
            bullets: [
              'Use text-based PDFs where possible for the most accurate clause extraction.',
              'Name files clearly so they are easy to find later in the workspace.',
              'Remove duplicate or outdated versions before sending a document for signature.',
            ],
          },
          {
            heading: 'What the AI analysis produces',
            bullets: [
              'An executive summary that describes the document and its main obligations.',
              'Extracted metadata such as parties, dates, renewal terms, and key sections.',
              'A clause list covering common categories including confidentiality, termination, payment, liability, governing law, and force majeure.',
              'Potential risk highlights that point to clauses worth a closer review.',
              'Cited answers in document chat, drawn from the uploaded file.',
            ],
          },
          {
            heading: 'Reading AI output responsibly',
            body: [
              'AI output is assistive. It can miss or misread terms, especially in unusual formatting, tables, or scanned pages. Treat every summary, clause, and risk flag as a starting point for review rather than a final legal opinion.',
            ],
            note:
              'Have a qualified person check the original document before making a legal or business decision. SpaceSign does not replace legal advice.',
          },
          {
            heading: 'Asking questions in document chat',
            steps: [
              'Open your document and select the chat panel.',
              'Ask a specific question such as "Which party can terminate for convenience?"',
              'Check the cited passage against the source document.',
              'Ask follow-up questions to compare obligations across sections.',
            ],
          },
        ],
      },
      {
        slug: 'sending-documents-for-signature',
        title: 'Send documents for signature',
        description:
          'Add recipients, place signature fields, choose a signing route, and send an agreement.',
        readTime: '7 min read',
        updated: '2026-01-12',
        keywords: ['send', 'recipients', 'signature fields', 'routing', 'sequential', 'parallel'],
        sections: [
          {
            heading: 'Before you send',
            body: [
              'Confirm the document is final, the parties are correct, and every signer appears in the recipient list. Once a request is sent, changes to the document may require a new request depending on your configuration.',
            ],
            bullets: [
              'Verify party names, titles, and email addresses.',
              'Decide whether signing should happen in order or at the same time.',
              'Check that the correct fields are assigned to each recipient.',
            ],
          },
          {
            heading: 'Add recipients and fields',
            steps: [
              'Open the document you want to send.',
              'Add each recipient with a name and email address.',
              'Place signature, initials, date, and text fields where they belong.',
              'Assign each field to the correct recipient.',
              'Review the field order and any optional instructions.',
            ],
          },
          {
            heading: 'Choose a signing route',
            body: [
              'A sequential route asks recipients to sign in a defined order, so each person can see the document after the previous signer has completed it. A parallel route sends the request to everyone at once, which is faster when the order does not matter.',
            ],
            bullets: [
              'Use sequential routing for approvals that depend on a prior review.',
              'Use parallel routing for counterparties who can sign independently.',
              'Add reminders so recipients are prompted before a deadline.',
            ],
          },
          {
            heading: 'After sending',
            body: [
              'The workspace shows the status of every recipient: waiting, viewed, signed, or declined. When all signatures are collected, the completed document and its audit trail are available for download.',
            ],
          },
        ],
      },
      {
        slug: 'the-signing-experience',
        title: 'The signing experience',
        description:
          'What recipients see, how they apply a signature, and what happens after they sign.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['signer', 'signature', 'draw', 'type', 'mobile', 'identity'],
        sections: [
          {
            heading: 'Opening a signing link',
            body: [
              'Recipients receive a secure link by email or SMS, or you can share a direct link. The link opens the document in a browser on desktop or mobile, so no application install is required.',
            ],
          },
          {
            heading: 'Applying a signature',
            body: [
              'A signer can adopt a signature by typing their name, drawing it, or uploading an image of their signature. The chosen method is recorded with the signing event.',
            ],
            steps: [
              'Review the document and any instructions from the sender.',
              'Select each assigned field to enter a signature, initials, date, or text.',
              'Confirm consent to sign electronically when prompted.',
              'Submit the completed document.',
            ],
          },
          {
            heading: 'Identity and consent',
            body: [
              'Depending on how the request is configured, signers may be asked to verify their email address or provide additional confirmation. Consent to do business electronically is captured as part of the signing flow.',
            ],
            note:
              'The level of identity verification depends on your plan and configuration. Discuss higher-assurance requirements with the SpaceSign team before relying on a workflow for regulated documents.',
          },
          {
            heading: 'After signing',
            body: [
              'The signer sees a confirmation screen and receives the completed document or a download link. The sender sees the updated status in the workspace, and the audit trail records the signing event with a timestamp.',
            ],
          },
        ],
      },
      {
        slug: 'audit-trails-and-signing-certificates',
        title: 'Audit trails and signing records',
        description:
          'Understand what is captured in an audit trail and how it supports the evidence behind a signed agreement.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['audit trail', 'certificate', 'timestamp', 'evidence', 'record'],
        sections: [
          {
            heading: 'What an audit trail records',
            body: [
              'An audit trail is a chronological record of the events that happen to a document during its signing lifecycle. It is the main evidence that the agreement followed the process you intended.',
            ],
            bullets: [
              'Who was invited to sign and when the request was sent.',
              'When each recipient viewed and signed the document.',
              'The signature method used and the consent captured from the signer.',
              'Any declines, reassignments, or reminders.',
              'Timestamps associated with each event.',
            ],
          },
          {
            heading: 'Why timestamps matter',
            body: [
              'A reliable timestamp helps show that a document existed in a particular state at a particular time. For higher-assurance workflows, discuss with the SpaceSign team whether qualified or trusted timestamping is required for your jurisdiction.',
            ],
          },
          {
            heading: 'Downloading evidence',
            body: [
              'When a request is complete, the sender can download the signed document together with its audit trail. Store both together so the record can be presented if the agreement is later questioned.',
            ],
          },
          {
            heading: 'Related reading',
            body: [
              'For a broader explanation of how audit records fit into legal evidence, see the Audit Trail Explained page linked from the help hub.',
            ],
          },
        ],
      },
      {
        slug: 'templates-and-reusable-workflows',
        title: 'Templates and reusable workflows',
        description:
          'Use the template library and platform libraries to standardize repeated agreement processes.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['templates', 'library', 'reuse', 'workflow', 'standardize'],
        sections: [
          {
            heading: 'Template library',
            body: [
              'The contract template library provides ready-to-use starting points for common agreements. Templates help keep language consistent and reduce the time spent rebuilding the same document.',
            ],
            bullets: [
              'Browse templates by agreement type.',
              'Adapt a template to your organization before sending.',
              'Keep a tracked master copy so changes are deliberate.',
            ],
          },
          {
            heading: 'Platform libraries',
            body: [
              'SpaceSign groups capabilities into reusable libraries so a workflow can combine signing, analysis, and tracking in one place. See the Platform Libraries page for the full list of building blocks.',
            ],
          },
          {
            heading: 'Building a repeatable workflow',
            steps: [
              'Pick the agreement type you send most often.',
              'Standardize the fields, recipients, and routing for that type.',
              'Turn the setup into a template or reusable configuration.',
              'Review the workflow periodically as your process changes.',
            ],
          },
        ],
      },
      {
        slug: 'security-and-data-protection',
        title: 'Security and data protection',
        description:
          'How SpaceSign protects documents with encryption, access controls, and deployment options.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['security', 'encryption', 'RBAC', 'data protection', 'privacy', 'self-hosted'],
        sections: [
          {
            heading: 'Protection in transit and at rest',
            body: [
              'SpaceSign uses encryption for data in transit and at rest. Access to documents is limited by role-based controls so team members only see the work they are meant to handle.',
            ],
          },
          {
            heading: 'Access controls',
            bullets: [
              'Assign roles that match each person’s responsibilities.',
              'Limit who can send, download, or delete completed agreements.',
              'Review access when a team member changes role or leaves.',
            ],
          },
          {
            heading: 'Deployment options',
            body: [
              'Organizations that need more control can choose a self-hosted deployment so documents and metadata stay on their own infrastructure. Enterprise options also add integrations and API access.',
            ],
            note:
              'Certification status and contractual security commitments should be confirmed with the SpaceSign team before procurement. Published pages describe capabilities, not a guarantee of any specific certification.',
          },
          {
            heading: 'Reporting a security issue',
            body: [
              'If you believe you have found a vulnerability, contact the SpaceSign team directly rather than posting details publicly. Include enough information to reproduce the issue.',
            ],
          },
        ],
      },
      {
        slug: 'self-hosted-and-enterprise-deployment',
        title: 'Self-hosted and enterprise deployment',
        description:
          'Options for organizations that need data residency, custom integrations, or API access.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['enterprise', 'self-hosted', 'deployment', 'integration', 'API', 'data residency'],
        sections: [
          {
            heading: 'When self-hosting makes sense',
            body: [
              'Self-hosting is a fit when an organization must keep documents on its own infrastructure, has strict data residency requirements, or needs deeper customization of the signing environment.',
            ],
          },
          {
            heading: 'What enterprise options add',
            bullets: [
              'Self-hosted deployment on your infrastructure.',
              'Integration support for your existing systems.',
              'API access for building signing and analysis into internal tools.',
              'Account management for larger rollouts.',
            ],
          },
          {
            heading: 'Planning a rollout',
            steps: [
              'Define the document types and teams that will use the platform first.',
              'Confirm security, residency, and integration requirements with the SpaceSign team.',
              'Agree a deployment model and a support path.',
              'Start with one workflow before expanding to the wider organization.',
            ],
            note:
              'Enterprise scope, pricing, and support terms are agreed in a contract. Start with a demo or contact the sales team to scope your requirements.',
          },
        ],
      },
    ],
  },
  tutorials: {
    key: 'tutorials',
    title: 'Tutorials',
    shortTitle: 'Tutorials',
    description:
      'Step-by-step walkthroughs that take you from a blank workspace to a completed, signed agreement.',
    icon: 'GraduationCap',
    accent: 'blue',
    articles: [
      {
        slug: 'review-your-first-contract-with-ai',
        title: 'Tutorial: Review your first contract with AI',
        description:
          'Upload a PDF, read the AI summary, extract clauses, and ask a question about the agreement.',
        readTime: '8 min read',
        updated: '2026-01-12',
        keywords: ['tutorial', 'review', 'AI', 'summary', 'clauses', 'chat'],
        sections: [
          {
            heading: 'Before you start',
            body: [
              'You will need a sample agreement in PDF format and a SpaceSign account. Use a document you are comfortable uploading for a trial run.',
            ],
          },
          {
            heading: 'Step 1: Upload the document',
            steps: [
              'Open the workspace and choose the upload option.',
              'Select a text-based PDF for the most reliable extraction.',
              'Wait for the analysis to finish before opening the panel.',
            ],
          },
          {
            heading: 'Step 2: Read the summary',
            body: [
              'The summary gives you orientation, not a verdict. Use it to decide which parts of the document deserve the closest reading.',
            ],
            bullets: [
              'Check that the parties and dates match the document.',
              'Note any obligations that the summary highlights.',
              'Mark anything that seems missing or inconsistent.',
            ],
          },
          {
            heading: 'Step 3: Review clauses and risks',
            bullets: [
              'Open the clause list and look at termination, liability, and payment terms first.',
              'Read each potential risk flag against the original passage.',
              'Decide whether the clause needs negotiation, legal review, or no action.',
            ],
          },
          {
            heading: 'Step 4: Ask a question',
            steps: [
              'Open document chat.',
              'Ask "What are the notice requirements for termination?"',
              'Read the cited answer and confirm it against the document text.',
              'Ask a follow-up about renewal or governing law.',
            ],
            note:
              'AI output is assistive. Always check the cited text before relying on it.',
          },
        ],
      },
      {
        slug: 'create-and-send-a-signature-request',
        title: 'Tutorial: Create and send a signature request',
        description:
          'Prepare an agreement, add two recipients, place fields, and send for signature.',
        readTime: '9 min read',
        updated: '2026-01-12',
        keywords: ['tutorial', 'signature request', 'recipients', 'fields', 'send'],
        sections: [
          {
            heading: 'Before you start',
            body: [
              'Have the final PDF ready and know the name and email address of each signer. Decide whether they should sign one after another or at the same time.',
            ],
          },
          {
            heading: 'Step 1: Add recipients',
            steps: [
              'Open the document and select the option to send for signature.',
              'Add the first recipient with a name and email address.',
              'Add the second recipient and confirm the order if signing is sequential.',
            ],
          },
          {
            heading: 'Step 2: Place fields',
            steps: [
              'Drag a signature field onto the signature line.',
              'Add initials and date fields where your process requires them.',
              'Assign every field to the correct recipient.',
              'Zoom in to confirm fields sit in the right position.',
            ],
          },
          {
            heading: 'Step 3: Review and send',
            bullets: [
              'Check the document is the version you intend to send.',
              'Confirm the recipient order and any instructions.',
              'Send the request and watch the status update for each recipient.',
            ],
          },
          {
            heading: 'Step 4: Collect signatures',
            body: [
              'When every recipient has signed, download the completed document and its audit trail. Store them together for your records.',
            ],
          },
        ],
      },
      {
        slug: 'compare-two-contract-versions',
        title: 'Tutorial: Compare two contract versions',
        description:
          'Run an AI comparison between two versions and review the changes that matter.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['tutorial', 'compare', 'versions', 'redline', 'changes'],
        sections: [
          {
            heading: 'Before you start',
            body: [
              'You need two PDF versions of the same agreement. Clear file names such as original and revised make the result easier to read.',
            ],
          },
          {
            heading: 'Step 1: Upload both versions',
            steps: [
              'Upload the original document.',
              'Upload the revised document.',
              'Open the comparison feature and select both files.',
            ],
          },
          {
            heading: 'Step 2: Review the comparison',
            bullets: [
              'Read the summary of major and minor changes first.',
              'Check every change that affects money, liability, or termination.',
              'Confirm the change against both source documents before accepting it.',
            ],
            note:
              'Comparison confidence indicators are not independently validated accuracy benchmarks. Use them as an aid to review, not as proof that a change is correct.',
          },
          {
            heading: 'Step 3: Decide next actions',
            body: [
              'List the changes you accept, the changes you want to negotiate, and the changes that need legal review. Share the reviewed document with the counterparty through your normal process.',
            ],
          },
        ],
      },
      {
        slug: 'build-a-signing-workflow-from-a-template',
        title: 'Tutorial: Build a signing workflow from a template',
        description:
          'Turn a recurring agreement into a reusable signing workflow with consistent fields and routing.',
        readTime: '7 min read',
        updated: '2026-01-12',
        keywords: ['tutorial', 'template', 'workflow', 'reusable', 'routing'],
        sections: [
          {
            heading: 'Before you start',
            body: [
              'Choose an agreement you send often, such as a standard NDA or service order. Identify the fields and recipients that almost never change.',
            ],
          },
          {
            heading: 'Step 1: Start from a template',
            steps: [
              'Open the contract template library.',
              'Select the agreement type that matches your process.',
              'Adapt the language to your organization.',
            ],
          },
          {
            heading: 'Step 2: Standardize the fields',
            bullets: [
              'Place signature, initials, and date fields in consistent positions.',
              'Assign roles rather than individual names where possible.',
              'Keep optional fields clearly labeled.',
            ],
          },
          {
            heading: 'Step 3: Standardize the route',
            body: [
              'Decide the default order of signers. A sequential route is usually better for internal approvals; a parallel route is usually better for independent counterparties.',
            ],
          },
          {
            heading: 'Step 4: Test and iterate',
            steps: [
              'Send the workflow to yourself or a colleague first.',
              'Check that every field is assigned and the document completes correctly.',
              'Adjust the template, then use it for real requests.',
            ],
          },
        ],
      },
    ],
  },
  guides: {
    key: 'guides',
    title: 'Guides',
    shortTitle: 'Guides',
    description:
      'Practical explanations of the concepts behind AI contract review, electronic signatures, and notarization.',
    icon: 'Compass',
    accent: 'emerald',
    articles: [
      {
        slug: 'ai-contract-analysis-explained',
        title: 'AI contract analysis explained',
        description:
          'What AI contract analysis does, where it helps, and where human review is still essential.',
        readTime: '8 min read',
        updated: '2026-01-12',
        keywords: ['AI contract analysis', 'clauses', 'risk', 'review', 'limits'],
        sections: [
          {
            heading: 'What it is',
            body: [
              'AI contract analysis uses language models to read a contract and produce structured output: a summary, extracted clauses, key dates and obligations, and flags for terms that may deserve attention. It is a way to get oriented in a document quickly.',
            ],
          },
          {
            heading: 'Where it helps most',
            bullets: [
              'Finding a specific clause in a long agreement.',
              'Creating a first-pass summary for review.',
              'Comparing obligations between two versions.',
              'Triaging a large batch of documents before human review.',
            ],
          },
          {
            heading: 'Where it needs caution',
            body: [
              'AI can misread unusual formatting, miss terms in scanned pages, or summarize a clause in a way that loses legal nuance. Output should be checked against the original text and reviewed by a qualified person for any decision that carries legal risk.',
            ],
          },
          {
            heading: 'A practical review routine',
            steps: [
              'Read the AI summary for orientation.',
              'Check the parties, dates, and money terms against the document.',
              'Review flagged clauses in the original text.',
              'Record the decisions and the rationale.',
            ],
            note:
              'AI output is not legal advice. SpaceSign helps you review faster, not replace professional judgment.',
          },
        ],
      },
      {
        slug: 'electronic-signature-legality',
        title: 'Electronic signature legality',
        description:
          'How electronic signatures are treated under ESIGN, UETA, and eIDAS, and what makes a signature reliable.',
        readTime: '9 min read',
        updated: '2026-01-12',
        keywords: ['ESIGN', 'UETA', 'eIDAS', 'legal', 'compliance', 'signature'],
        sections: [
          {
            heading: 'The short version',
            body: [
              'Electronic signatures are widely recognised in law, but a valid signature depends on consent, intent, and a process that can be shown to link the signer to the document. The law also sets different requirements for different document types.',
            ],
          },
          {
            heading: 'United States: ESIGN and UETA',
            body: [
              'The federal ESIGN Act and the state-level UETA establish that electronic records and signatures can be legally binding when the parties consent and the process is reliable. Certain documents, such as some family-law matters and certain notices, are excluded.',
            ],
          },
          {
            heading: 'European Union: eIDAS',
            body: [
              'eIDAS defines electronic signatures in tiers: simple, advanced, and qualified. A qualified electronic signature has specific legal effects across the EU, while simple and advanced signatures are valid but may need additional evidence in a dispute.',
            ],
          },
          {
            heading: 'What supports reliability',
            bullets: [
              'A clear consent step before signing.',
              'A record of who signed, when, and with which method.',
              'An audit trail that is difficult to alter without detection.',
              'Controls that match the risk of the document.',
            ],
            note:
              'Requirements vary by jurisdiction and document type. Confirm the right approach with legal counsel before relying on any workflow for a high-value or regulated agreement.',
          },
        ],
      },
      {
        slug: 'contract-lifecycle-management-basics',
        title: 'Contract lifecycle management basics',
        description:
          'The stages of a contract, from request to renewal, and where signing and AI analysis fit.',
        readTime: '7 min read',
        updated: '2026-01-12',
        keywords: ['CLM', 'lifecycle', 'renewal', 'obligations', 'contract management'],
        sections: [
          {
            heading: 'The lifecycle in five stages',
            steps: [
              'Intake: a team requests an agreement and the right template is chosen.',
              'Draft and review: terms are negotiated and the document is analyzed.',
              'Approval: the right reviewers confirm the agreement is acceptable.',
              'Signature: recipients sign and the evidence is recorded.',
              'Manage and renew: obligations are tracked and renewals are handled on time.',
            ],
          },
          {
            heading: 'Where AI helps',
            body: [
              'AI is most useful during review and during ongoing management. It can summarize obligations, extract dates, and help find renewal or termination terms that would otherwise be buried in a long document.',
            ],
          },
          {
            heading: 'Where a process helps',
            bullets: [
              'A small set of approved templates reduces negotiation time.',
              'A clear approval route prevents late-stage surprises.',
              'A single place to track status avoids lost documents.',
              'Renewal reminders prevent agreements from rolling over unintentionally.',
            ],
          },
          {
            heading: 'Getting started without a big project',
            body: [
              'Start with one high-volume agreement type. Standardize it, sign it electronically, and track it consistently. Expand to other types once the first workflow is working.',
            ],
          },
        ],
      },
      {
        slug: 'online-notarization-explained',
        title: 'Online notarization explained',
        description:
          'How remote online notarization works, what to expect from the session, and when it is appropriate.',
        readTime: '7 min read',
        updated: '2026-01-12',
        keywords: ['notary', 'RON', 'remote online notarization', 'identity', 'video'],
        sections: [
          {
            heading: 'What remote online notarization is',
            body: [
              'Remote online notarization (RON) lets a notary and the signer complete a notarial act over a live video session. Identity is verified, consent is recorded, and a digital seal and certificate are applied to the document.',
            ],
          },
          {
            heading: 'What to expect in a session',
            steps: [
              'Join the session from a device with a camera and a stable connection.',
              'Show a government-issued photo ID when asked.',
              'Answer the identity verification checks.',
              'Review the document on screen and sign when instructed.',
              'Wait for the notary to apply the seal and confirm completion.',
            ],
          },
          {
            heading: 'Documents that commonly need notarization',
            bullets: [
              'Powers of attorney.',
              'Some real estate and property documents.',
              'Certain affidavits and sworn statements.',
              'Documents where a counterparty or registry requires a notarial certificate.',
            ],
          },
          {
            heading: 'Before you book',
            body: [
              'Check that the receiving party accepts a remotely notarized document and that the notary is authorized for the relevant jurisdiction. Availability of RON and the rules that apply vary by location.',
            ],
            note:
              'For your specific document, confirm the requirements with the receiving institution and a qualified professional.',
          },
        ],
      },
      {
        slug: 'evaluating-an-esignature-provider',
        title: 'Evaluating an e-signature provider',
        description:
          'A practical checklist for comparing providers on workflow, evidence, security, and cost.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['evaluate', 'compare', 'provider', 'procurement', 'checklist'],
        sections: [
          {
            heading: 'Start with your workflow, not the feature list',
            body: [
              'Write down the agreement types you send, who signs them, and what evidence you need to keep. A provider that fits those requirements is more valuable than one with the longest feature list.',
            ],
          },
          {
            heading: 'Compare on these dimensions',
            bullets: [
              'Signing routes: sequential, parallel, and reassignment.',
              'Evidence: audit trails, timestamps, and downloadable records.',
              'Security: encryption, access controls, and deployment options.',
              'Integrations: the systems your team already uses.',
              'Support: response expectations for your plan.',
              'Cost: total cost at your expected volume, not just the entry price.',
            ],
          },
          {
            heading: 'Questions to ask a vendor',
            steps: [
              'Can you show a complete signing flow with an audit trail?',
              'How is identity verified, and can it be configured per document?',
              'What is captured in the evidence package?',
              'Can the platform be self-hosted if we need it?',
              'What happens to our data if we leave?',
            ],
          },
          {
            heading: 'Run a short trial',
            body: [
              'Send two or three real agreement types through a trial. Include one document with an unusual layout and one with multiple signers. The trial will reveal more than a demo.',
            ],
          },
        ],
      },
    ],
  },
  api: {
    key: 'api',
    title: 'API Reference',
    shortTitle: 'API',
    description:
      'Integration concepts for building SpaceSign signing and analysis into your own systems.',
    icon: 'Code2',
    accent: 'amber',
    articles: [
      {
        slug: 'api-overview',
        title: 'API overview',
        description:
          'What the SpaceSign API is for, who can access it, and how to plan an integration.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['API', 'integration', 'GraphQL', 'enterprise', 'overview'],
        sections: [
          {
            heading: 'What the API covers',
            body: [
              'The SpaceSign platform exposes programmatic access for teams that need to create documents, send signature requests, and retrieve status or audit information from their own applications. Availability depends on your plan and is agreed with the SpaceSign team.',
            ],
          },
          {
            heading: 'Access and environments',
            bullets: [
              'API access is an enterprise capability. Request credentials through the sales team.',
              'Use a separate environment for testing before you connect production systems.',
              'Keep credentials in a secret manager and never commit them to source control.',
            ],
            note:
              'Endpoint names, request shapes, and rate limits are provided in the integration agreement for your account. This page describes the integration model, not a public contract.',
          },
          {
            heading: 'Planning an integration',
            steps: [
              'Map the workflow you want to automate, from document creation to completion.',
              'Decide which events your system needs to react to.',
              'Agree authentication, environments, and rate limits with the SpaceSign team.',
              'Build against a test environment, then promote to production.',
            ],
          },
        ],
      },
      {
        slug: 'authentication-and-access',
        title: 'Authentication and access',
        description:
          'How access tokens work and how to keep integration credentials secure.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['authentication', 'token', 'bearer', 'credentials', 'security'],
        sections: [
          {
            heading: 'Token-based access',
            body: [
              'Authenticated requests carry a bearer token issued for your account. The token identifies the caller and the permissions attached to it, so treat it like a password.',
            ],
            bullets: [
              'Send the token in an Authorization header using the Bearer scheme.',
              'Store tokens in a server-side secret manager, not in browser code.',
              'Rotate tokens on a schedule and immediately after any suspected exposure.',
            ],
          },
          {
            heading: 'Permissions',
            body: [
              'Access is scoped to the caller. A token should only be able to perform the operations the integration needs. Request the narrowest scope that supports your workflow.',
            ],
          },
          {
            heading: 'Handling failures',
            bullets: [
              'Treat expired or revoked tokens as a configuration error, not a retry loop.',
              'Log authentication failures without logging the token itself.',
              'Alert your team when a credential is rejected repeatedly.',
            ],
            note:
              'Do not paste production tokens into support tickets or screenshots.',
          },
        ],
      },
      {
        slug: 'documents-and-analysis',
        title: 'Documents and analysis',
        description:
          'The lifecycle of a document in an integration, from upload to structured analysis output.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['documents', 'upload', 'analysis', 'metadata', 'status'],
        sections: [
          {
            heading: 'Document lifecycle',
            steps: [
              'Upload the document and receive an identifier.',
              'Poll or wait for analysis to reach a terminal status.',
              'Read the structured output: summary, clauses, metadata, and risk flags.',
              'Attach the document to a signature request when it is ready.',
            ],
          },
          {
            heading: 'Designing for asynchronous work',
            body: [
              'Analysis is not instant. Build your integration to handle a pending state, retry with backoff, and surface a clear status to your users instead of blocking a request thread.',
            ],
            bullets: [
              'Store the document identifier so you can resume after a restart.',
              'Use idempotency keys for upload operations where supported.',
              'Handle partial failures without duplicating documents.',
            ],
          },
          {
            heading: 'Keeping output reviewable',
            body: [
              'Store enough of the source reference alongside any AI output that a reviewer can trace a finding back to the original passage. This mirrors the source-attribution approach described on the trust pages.',
            ],
          },
        ],
      },
      {
        slug: 'signature-requests',
        title: 'Signature requests',
        description:
          'How to model recipients, fields, routing, and completion status in an integration.',
        readTime: '6 min read',
        updated: '2026-01-12',
        keywords: ['signature requests', 'recipients', 'fields', 'routing', 'status'],
        sections: [
          {
            heading: 'Core objects',
            bullets: [
              'A document: the file being signed.',
              'Recipients: the people asked to sign, with a signing order.',
              'Fields: signature, initials, date, and text placed on the document.',
              'A request: the container that ties the document, recipients, and route together.',
            ],
          },
          {
            heading: 'Routing rules',
            body: [
              'Sequential routing advances only after the current signer completes. Parallel routing invites everyone at once. Decide the route before sending, because changing it mid-request can confuse recipients and weaken the record.',
            ],
          },
          {
            heading: 'Completion and evidence',
            steps: [
              'Listen for or poll the request status until it is complete or declined.',
              'Retrieve the completed document and its audit record together.',
              'Store both in your system of record with a stable reference.',
            ],
          },
        ],
      },
      {
        slug: 'audit-and-events',
        title: 'Audit data and events',
        description:
          'How to retrieve signing evidence and react to document events in your integration.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['audit', 'events', 'webhooks', 'status', 'evidence'],
        sections: [
          {
            heading: 'Retrieving audit data',
            body: [
              'Audit data describes the sequence of events for a document: sending, viewing, signing, declines, and completion. Retrieve it when a request completes and store it alongside the signed file.',
            ],
          },
          {
            heading: 'Reacting to events',
            bullets: [
              'Prefer event-driven notifications over tight polling where your integration supports them.',
              'Verify the authenticity of any inbound notification before acting on it.',
              'Make event handlers idempotent so repeated delivery does not duplicate work.',
            ],
          },
          {
            heading: 'Retention',
            body: [
              'Keep signed documents and audit records for as long as your legal and regulatory obligations require. Define a retention policy before you go live, not after.',
            ],
          },
        ],
      },
      {
        slug: 'errors-and-troubleshooting',
        title: 'Errors and troubleshooting',
        description:
          'Common integration problems and a practical approach to diagnosing them.',
        readTime: '5 min read',
        updated: '2026-01-12',
        keywords: ['errors', 'troubleshooting', 'retries', 'rate limits', 'debugging'],
        sections: [
          {
            heading: 'A practical debugging routine',
            steps: [
              'Record the request identifier and timestamp before you retry.',
              'Check authentication first: expired or revoked credentials are a common cause.',
              'Confirm the document and recipient identifiers exist in the environment you are calling.',
              'Reproduce with the smallest possible request.',
              'Escalate with the request identifier, not with credentials.',
            ],
          },
          {
            heading: 'Retries and rate limits',
            body: [
              'Retry transient failures with exponential backoff and a cap. Do not retry authentication or validation errors without changing the request. Respect the rate limits agreed for your account.',
            ],
          },
          {
            heading: 'When to contact support',
            body: [
              'Contact support with the request identifier, the time of the failure, the endpoint you called, and the response you received. Never include a live credential in the report.',
            ],
          },
        ],
      },
    ],
  },
};

export const helpCollectionOrder: HelpCollectionKey[] = ['docs', 'tutorials', 'guides', 'api'];

export function getCollection(key: string): HelpCollection | undefined {
  return helpCollections[key as HelpCollectionKey];
}

export function getArticle(collectionKey: string, slug: string): HelpArticle | undefined {
  return getCollection(collectionKey)?.articles.find((article) => article.slug === slug);
}

export type HelpSearchItem = {
  title: string;
  description: string;
  href: string;
  collection: string;
  collectionKey: HelpCollectionKey;
  keywords: string[];
};

export function getAllHelpArticles(): HelpSearchItem[] {
  return helpCollectionOrder.flatMap((key) => {
    const collection = helpCollections[key];
    return collection.articles.map((article) => ({
      title: article.title,
      description: article.description,
      href: `/help/${key}/${article.slug}`,
      collection: collection.title,
      collectionKey: key,
      keywords: article.keywords,
    }));
  });
}

export function getCollectionStaticParams() {
  return helpCollectionOrder.map((key) => ({ collection: key }));
}

export function getArticleStaticParams() {
  return helpCollectionOrder.flatMap((key) =>
    helpCollections[key].articles.map((article) => ({ collection: key, slug: article.slug }))
  );
}

export const popularArticles = [
  { collection: 'docs' as const, slug: 'getting-started' },
  { collection: 'docs' as const, slug: 'sending-documents-for-signature' },
  { collection: 'tutorials' as const, slug: 'review-your-first-contract-with-ai' },
  { collection: 'guides' as const, slug: 'electronic-signature-legality' },
  { collection: 'docs' as const, slug: 'security-and-data-protection' },
  { collection: 'api' as const, slug: 'api-overview' },
];

export const helpResourceLinks: {
  title: string;
  description: string;
  href: string;
  icon: HelpIconName;
}[] = [
  {
    title: 'FAQ',
    description: 'Short answers to the most common product questions.',
    href: '/faq',
    icon: 'HelpCircle',
  },
  {
    title: 'Support',
    description: 'Contact channels, communities, and plan-based support.',
    href: '/resources/support',
    icon: 'LifeBuoy',
  },
  {
    title: 'Free tools',
    description: 'ROI calculators, risk detectors, and document utilities.',
    href: '/tools',
    icon: 'Wrench',
  },
  {
    title: 'Security',
    description: 'How documents and data are protected.',
    href: '/security',
    icon: 'ShieldCheck',
  },
  {
    title: 'Contract templates',
    description: 'Ready-to-use agreements to start from.',
    href: '/contract-template-library',
    icon: 'FileText',
  },
  {
    title: 'Videos',
    description: 'Product demos and walkthroughs.',
    href: '/videos',
    icon: 'Users',
  },
];
