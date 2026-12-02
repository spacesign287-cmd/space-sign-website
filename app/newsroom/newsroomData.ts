export interface NewsPost {
  slug: string;
  type: "Press Release" | "Product" | "Service Update" | "Security";
  title: string;
  excerpt: string;
  date: string;
  dateISO: string;
  readTime: string;
  image: string;
  imageAlt: string;
  location: string;
  featured?: boolean;
  content: string;
}

export const newsPosts: NewsPost[] = [
  {
    slug: "space-sign-launches-ai-contract-intelligence-platform",
    type: "Press Release",
    title:
      "SpaceSign Launches AI-Native Contract Intelligence and E-Signature Platform for Modern Teams",
    excerpt:
      "SpaceSign today introduced a unified platform that combines AI-powered contract analysis, risk detection, and legally binding electronic signatures — helping teams review, approve, and sign agreements in one secure workspace.",
    date: "November 26, 2026",
    dateISO: "2026-11-26",
    readTime: "6 min read",
    image: "/images/newsroom/press-room-banner.svg",
    imageAlt:
      "SpaceSign Press Room banner — AI-powered contract analysis and electronic signatures",
    location: "Dubai, UAE",
    featured: true,
    content: `
**Dubai, 26th November 2026**: SpaceSign, the AI-native agreement platform, today announced the general availability of its unified contract intelligence and electronic signature workspace. The release brings AI-powered clause extraction, contract risk detection, and legally binding e-signatures together in a single product, so legal, sales, and operations teams can move from draft to signature without switching tools.

Most organisations still manage agreements across a patchwork of document editors, email threads, and standalone signature tools. SpaceSign closes that gap by reading the contract, surfacing the clauses and risks that matter, and routing the document to the right signatories — all while preserving a tamper-evident audit trail for every action.

## A Unified Workspace for the Full Agreement Lifecycle

SpaceSign is built around a simple premise: the people who review contracts and the people who sign them should not have to work in separate systems. The platform covers the full lifecycle of an agreement — draft, review, approve, sign, and archive — with AI assistance at each step.

Teams can upload a PDF or start from a template, then ask SpaceSign to summarise the document, extract key terms, and flag clauses that deviate from standard positions. When the document is ready, SpaceSign sends it for signature with role-based routing, reminders, and identity verification, then stores the completed agreement with a complete record of who signed, when, and from where.

> "Our customers told us the same thing over and over: review happens in one tool, signing happens in another, and nobody has a clean record of the whole journey. SpaceSign brings those steps together, with AI doing the repetitive reading so people can focus on judgment." — SpaceSign Product Team

## What's Included at Launch

The launch release focuses on the workflows that create the most friction for growing teams:

### AI Contract Analysis

Upload an agreement and receive a structured summary in seconds. SpaceSign extracts parties, effective dates, obligations, payment terms, renewal and termination conditions, and governing law, then presents them in a consistent, searchable format.

### Contract Risk Detection

SpaceSign compares contract language against configurable playbooks and highlights clauses that need attention — unlimited liability, unusual indemnities, auto-renewals, broad non-competes, and missing protections. Every flag links back to the exact passage in the source document so reviewers can verify the context.

### Electronic Signatures

Legally binding e-signatures support multiple signatories, signing order, reminders, and mobile signing. Signers can complete an agreement from a browser on any device without creating an account, and every signature is bound to an audit trail with timestamps and identity signals.

### Tamper-Evident Audit Trail

Every view, edit, comment, and signature is recorded. The audit trail is designed to support compliance and dispute resolution, and can be exported for internal review or regulatory requests.

## Built for Distributed, Regulated Teams

SpaceSign is designed for teams that operate across time zones and industries where documentation matters — legal, financial services, healthcare, real estate, procurement, and government. The platform supports role-based access controls, encryption in transit and at rest, and configurable retention policies. Organisations that need additional control can deploy SpaceSign in their own cloud environment.

> "The goal is not to replace professional judgment. It is to remove the hours of manual reading and chasing so that judgment can be applied where it counts." — SpaceSign Product Team

## Availability

SpaceSign is available today. Teams can start with a free trial, explore the contract analysis tools, and upgrade to add unlimited signatures, advanced risk playbooks, and enterprise controls. To see the platform in action, book a demo with the SpaceSign team.

**About SpaceSign**

SpaceSign is an AI-native agreement platform that helps organisations analyse contracts, detect risk, and collect legally binding electronic signatures. SpaceSign combines contract intelligence with a secure signing workflow so teams can review, approve, and sign agreements in one place. Learn more at space-sign.ai.

**Media contact**

SpaceSign Communications — press@space-sign.ai

— Ends —
    `,
  },
  {
    slug: "space-sign-microsoft-dynamics-365",
    type: "Press Release",
    title:
      "SpaceSign to Bring AI-Native Contract Intelligence to Microsoft Dynamics 365",
    excerpt:
      "SpaceSign is bringing native e-signature and AI contract review workflows to Microsoft Dynamics 365, so sales and legal teams can draft, review, and sign agreements without leaving their CRM.",
    date: "November 18, 2026",
    dateISO: "2026-11-18",
    readTime: "4 min read",
    image: "/images/newsroom/dynamics-365.svg",
    imageAlt:
      "SpaceSign integration with Microsoft Dynamics 365 for AI contract review and e-signature",
    location: "Dubai, UAE",
    content: `
**Dubai, 18th November 2026**: SpaceSign today announced an integration with Microsoft Dynamics 365 that brings AI-powered contract review and electronic signatures directly into the sales workflow. The integration is designed to reduce the time between a deal being won and an agreement being signed, without requiring teams to export documents or switch between applications.

Sales teams often close a deal in their CRM, then move to email, a document editor, and a separate signature tool to finalise the paperwork. Each handoff adds delay, and each system holds a different version of the truth. The SpaceSign integration keeps the agreement attached to the opportunity in Dynamics 365 while preserving a single, auditable record of the signing process.

## Review and Sign Without Leaving the CRM

With the integration, Dynamics 365 users can generate an agreement from an opportunity, send it to SpaceSign for AI review, and collect signatures — all from within the CRM. Key contract terms extracted by SpaceSign, such as renewal dates and payment terms, can be written back to the opportunity record so the sales team has an accurate view of the deal.

- **One-click document creation** — Generate agreements from CRM data using approved templates.
- **AI review before sending** — Catch non-standard clauses and missing terms before the customer sees the document.
- **Status in real time** — See whether an agreement has been viewed, signed, or is awaiting action without checking another inbox.
- **Complete audit trail** — Retain a tamper-evident record of every signature alongside the opportunity.

> "When the contract lives in the CRM, the sales team always knows where the deal stands. That visibility is what turns a signed agreement from a manual chore into a predictable part of the revenue process." — SpaceSign Partnerships Team

## Designed for Sales and Legal Together

The integration is built for the reality that sales and legal share responsibility for agreements. Sales teams get speed and visibility; legal teams get consistent templates, configurable approval rules, and a record of every document that was sent. Organisations can require AI review or legal approval before an agreement leaves the CRM, so speed does not come at the expense of control.

The integration is available to SpaceSign customers using Microsoft Dynamics 365 Sales. Existing customers can enable it from the SpaceSign integrations page, and new customers can request early access through the SpaceSign team.

**About SpaceSign**

SpaceSign is an AI-native agreement platform that helps organisations analyse contracts, detect risk, and collect legally binding electronic signatures. Learn more at space-sign.ai.

**Media contact**

SpaceSign Communications — press@space-sign.ai

— Ends —
    `,
  },
  {
    slug: "regional-infrastructure-maintenance-uae",
    type: "Service Update",
    title:
      "Official Service Update: Regional Infrastructure Maintenance in UAE",
    excerpt:
      "Scheduled maintenance across our UAE region may cause intermittent signing delays. All documents remain encrypted, and signing will resume automatically once maintenance completes.",
    date: "November 14, 2026",
    dateISO: "2026-11-14",
    readTime: "2 min read",
    image: "/images/newsroom/service-update.svg",
    imageAlt:
      "SpaceSign service update for scheduled regional infrastructure maintenance in the UAE",
    location: "UAE Region",
    content: `
**14th November 2026**: SpaceSign will perform scheduled infrastructure maintenance in our UAE region. The maintenance is part of our ongoing work to improve reliability and capacity for customers across the Middle East.

## What to Expect

During the maintenance window, some customers may experience brief, intermittent delays when opening documents or completing signatures. These delays are expected to be short, and the platform will retry automatically. No action is required from customers.

- **Documents remain secure** — All agreements stay encrypted at rest and in transit throughout the maintenance.
- **Signatures are not lost** — Any signing session interrupted by a delay resumes automatically when the service stabilises.
- **Audit trails stay intact** — Every recorded action is preserved and continues to be written once maintenance completes.
- **No data migration** — This is routine infrastructure work. Customer data is not being moved or exported.

## Maintenance Window

The maintenance is scheduled to take place during off-peak hours in the UAE region. We will update this notice if the window changes. Customers with time-sensitive signing deadlines are encouraged to complete critical agreements before the window begins.

## Support

If you experience an issue that does not resolve automatically, contact our support team at support@space-sign.ai and include the document ID. We will prioritise any signing disruption and provide updates as the maintenance progresses.

We apologise for any inconvenience and appreciate your patience while we make the platform more reliable for the year ahead.

**About SpaceSign**

SpaceSign is an AI-native agreement platform that helps organisations analyse contracts, detect risk, and collect legally binding electronic signatures. Learn more at space-sign.ai.

— Ends —
    `,
  },
  {
    slug: "soc2-type-ii-certification",
    type: "Security",
    title:
      "SpaceSign Achieves SOC 2 Type II Certification Across All Cloud Regions",
    excerpt:
      "An independent audit confirms SpaceSign's controls for security, availability, and confidentiality meet SOC 2 Type II standards — with zero exceptions reported.",
    date: "October 30, 2026",
    dateISO: "2026-10-30",
    readTime: "4 min read",
    image: "/images/newsroom/soc2.svg",
    imageAlt:
      "SpaceSign SOC 2 Type II certification badge for security, availability, and confidentiality",
    location: "Global",
    content: `
**30th October 2026**: SpaceSign has completed a SOC 2 Type II examination covering its platform and all cloud regions. The independent audit found that SpaceSign's controls for security, availability, and confidentiality met the applicable Trust Services Criteria, with zero exceptions reported.

SOC 2 Type II is a rigorous standard that evaluates not just whether controls are designed correctly, but whether they operated effectively over an extended period. For customers, the report provides independent evidence that SpaceSign's security practices are followed consistently, not only on the day of an assessment.

## What the Examination Covered

The audit examined the systems and processes that protect customer data across the full agreement lifecycle, including:

- **Security** — Access controls, encryption, vulnerability management, change management, and incident response.
- **Availability** — Monitoring, redundancy, backup, and disaster recovery procedures for the signing platform.
- **Confidentiality** — Handling of customer documents and the controls that restrict access to authorised personnel.
- **Processing integrity** — Safeguards that help ensure signatures and audit records are recorded accurately.

> "Security is not a feature we can add at the end. A SOC 2 Type II report gives customers an independent view of how we operate the platform every day, not just how we designed it." — SpaceSign Security Team

## Why It Matters for Signatures

Electronic signatures carry legal and financial weight. Customers need confidence that a signed agreement cannot be altered after the fact, that access to documents is controlled, and that the record of who signed is reliable. The SOC 2 Type II examination independently validates the controls behind those guarantees.

The certification complements SpaceSign's existing security programme, which includes encryption in transit and at rest, role-based access controls, configurable retention, and tamper-evident audit trails. Customers can request the SOC 2 report through their account team under a confidentiality agreement.

## Continuing Commitment

Compliance is ongoing work. SpaceSign will continue to undergo annual SOC 2 Type II examinations and will publish updates as new regions and services are added. Customers with specific security questionnaires or vendor reviews can reach the security team at security@space-sign.ai.

**About SpaceSign**

SpaceSign is an AI-native agreement platform that helps organisations analyse contracts, detect risk, and collect legally binding electronic signatures. Learn more at space-sign.ai.

— Ends —
    `,
  },
  {
    slug: "space-sign-zapier-integration",
    type: "Product",
    title: "Automate Agreement Workflows with SpaceSign on Zapier",
    excerpt:
      "Connect SpaceSign to 7,000+ apps and trigger signing workflows automatically — from HR onboarding to sales contracts — without writing a single line of code.",
    date: "October 12, 2026",
    dateISO: "2026-10-12",
    readTime: "3 min read",
    image: "/images/newsroom/zapier.svg",
    imageAlt:
      "SpaceSign Zapier integration for automated agreement and e-signature workflows",
    location: "Global",
    content: `
**12th October 2026**: SpaceSign is now available on Zapier, making it possible to trigger agreement workflows automatically from thousands of connected apps. Teams can send documents for signature when a deal closes, an employee is hired, or a form is submitted — without manual steps or custom code.

The integration is aimed at operations teams that already rely on automation to keep work moving. Instead of copying data between systems, teams can connect SpaceSign to their existing tools and let the agreement follow the process.

## Common Workflows

The SpaceSign Zapier integration supports triggers and actions across the agreement lifecycle. Popular starting points include:

- **HR onboarding** — When a new hire is added in your HRIS, send an offer letter and policy acknowledgements for signature automatically.
- **Sales contracts** — When a deal is marked closed-won in your CRM, generate and send the agreement to the customer.
- **Vendor onboarding** — When a supplier completes an intake form, send the standard terms and collect a signature.
- **Compliance acknowledgements** — When a policy is updated, distribute the acknowledgement to the relevant teams and track completion.
- **Document archiving** — When a signature is completed, store the final agreement in your cloud storage and notify the right channel.

## No-Code Setup

Connecting SpaceSign to Zapier takes minutes. Teams choose an event in their source app, select the corresponding SpaceSign action, map the document fields, and turn the workflow on. No engineering resources are required, and workflows can be paused or adjusted at any time.

> "The best automation is the one a team can set up themselves. Zapier lets our customers connect SpaceSign to the tools they already use, without waiting on a development sprint." — SpaceSign Product Team

## Getting Started

SpaceSign customers can connect their account from the Zapier app directory or from the integrations page in SpaceSign. A free trial of SpaceSign is available for teams that want to explore automated signing workflows.

**About SpaceSign**

SpaceSign is an AI-native agreement platform that helps organisations analyse contracts, detect risk, and collect legally binding electronic signatures. Learn more at space-sign.ai.

**Media contact**

SpaceSign Communications — press@space-sign.ai

— Ends —
    `,
  },
];

export const getNewsPost = (slug: string): NewsPost | undefined =>
  newsPosts.find((post) => post.slug === slug);

export const featuredNews = newsPosts.find((post) => post.featured) ?? newsPosts[0];

export const otherNews = newsPosts.filter((post) => post.slug !== featuredNews.slug);
