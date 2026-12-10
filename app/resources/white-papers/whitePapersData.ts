export type WhitePaperCategory =
  | "AI & Automation"
  | "Compliance & Security"
  | "Contract Management"
  | "Digital Signatures"
  | "Industry Insights";

export interface WhitePaperSection {
  heading: string;
  body: string[];
}

export interface WhitePaper {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: WhitePaperCategory;
  author: string;
  date: string;
  pages: number;
  readingTime: string;
  icon: string;
  accent: string;
  takeaways: string[];
  sections: WhitePaperSection[];
}

export const whitePapersData: WhitePaper[] = [
  {
    id: 1,
    slug: "artificial-intelligence-and-esignatures-in-business",
    title: "Artificial Intelligence and E-Signatures in Business",
    description:
      "Artificial intelligence is changing how teams read, negotiate, and sign agreements. This white paper introduces the key AI tools behind modern e-signature platforms, shares practical examples, and shows how combining AI review with electronic signatures removes friction from the agreement lifecycle.",
    category: "AI & Automation",
    author: "SpaceSign Research",
    date: "Jan 2026",
    pages: 28,
    readingTime: "18 min read",
    icon: "sparkles",
    accent: "from-violet-600 via-purple-700 to-indigo-800",
    takeaways: [
      "Where AI adds measurable value in contract review and signing.",
      "How clause detection, summarization, and document chat work together.",
      "A practical framework for adopting AI without losing human control.",
    ],
    sections: [
      {
        heading: "Why AI belongs in the agreement workflow",
        body: [
          "Most agreement delays are not caused by the signing step itself. They come from slow review cycles, missing information, and repeated back-and-forth between legal, sales, and operations. Artificial intelligence shortens those cycles by reading documents in seconds, surfacing risky clauses, and answering questions in plain language.",
          "This paper maps the agreement lifecycle and identifies the points where AI creates the most leverage: intake, review, negotiation, approval routing, and post-signature obligation tracking.",
        ],
      },
      {
        heading: "The AI toolkit behind the platform",
        body: [
          "Modern e-signature platforms combine large language models, document parsing, retrieval, and policy checks. Each tool has a role. Parsing turns an uploaded PDF into structured data, retrieval grounds answers in the actual document, and policy checks compare clauses against a company playbook.",
          "We explain how those components work together in a production system and why grounding, evaluation, and audit logging matter as much as raw model quality.",
        ],
      },
      {
        heading: "Adopting AI with confidence",
        body: [
          "AI should accelerate people, not replace judgment. The strongest programs keep a human in the loop for high-value decisions, measure model output against reviewed benchmarks, and log every suggestion for audit.",
          "The paper closes with a phased adoption plan that lets teams start with low-risk document review and expand into automated routing and obligation monitoring.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "an-introduction-to-digital-agreement-twins",
    title: "An Introduction to Digital Agreement Twins",
    description:
      "A signed contract is usually where visibility ends. A digital agreement twin turns static documents into living models that track obligations, deadlines, risk, and renewals. This paper explains what agreement twins are, why businesses need them, and how to build one from documents you already have.",
    category: "Contract Management",
    author: "SpaceSign Product Team",
    date: "Dec 2025",
    pages: 24,
    readingTime: "16 min read",
    icon: "network",
    accent: "from-sky-500 via-blue-700 to-indigo-900",
    takeaways: [
      "The difference between a stored contract and a living agreement model.",
      "Which obligations, dates, and dependencies a twin should track.",
      "How to connect a twin to signing, AI review, and renewal alerts.",
    ],
    sections: [
      {
        heading: "From static documents to living models",
        body: [
          "Most organizations treat a signed agreement as a file in a folder. The obligations inside it, however, keep running for months or years. A digital agreement twin extracts those obligations and represents them as connected objects: parties, clauses, milestones, payments, and renewal dates.",
          "Once an agreement is modeled, teams can query it, visualize it, and simulate the effect of a change before it happens.",
        ],
      },
      {
        heading: "What a useful twin tracks",
        body: [
          "A twin earns its keep by tracking the things that create operational or financial risk: notice periods, auto-renewal windows, service levels, payment milestones, and dependent agreements.",
          "This paper presents a minimum viable data model and explains how to enrich it over time without turning the project into a multi-year data migration.",
        ],
      },
      {
        heading: "Building the twin on real workflows",
        body: [
          "The best twins are built incrementally. Start with the agreement types that carry the highest risk or the most renewals, connect them to signing events and AI-extracted metadata, then add alerts and dashboards.",
          "We show how a twin integrates with an e-signature platform so that every signature updates the model automatically.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "the-complete-guide-to-esignature-compliance",
    title: "The Complete Guide to E-Signature Compliance",
    description:
      "Electronic signatures are legally recognized in most jurisdictions, but compliance depends on how identity, intent, consent, and records are handled. This guide explains the frameworks behind ESIGN, UETA, eIDAS, and industry rules, and how to design a signing process that stands up to audit.",
    category: "Compliance & Security",
    author: "SpaceSign Legal Team",
    date: "Nov 2025",
    pages: 32,
    readingTime: "22 min read",
    icon: "shield",
    accent: "from-emerald-600 via-teal-700 to-slate-900",
    takeaways: [
      "The four pillars of a defensible electronic signature.",
      "How ESIGN, UETA, and eIDAS differ in practice.",
      "Which audit-trail evidence auditors actually ask for.",
    ],
    sections: [
      {
        heading: "The four pillars of a valid e-signature",
        body: [
          "A defensible signature shows who signed, what they signed, that they intended to sign, and that the record is tamper-evident. Identity verification, clear consent, a complete audit trail, and immutable storage are the foundations.",
          "This paper walks through each pillar and the design decisions that support it, from authentication methods to disclosure presentation.",
        ],
      },
      {
        heading: "Understanding the regulatory landscape",
        body: [
          "ESIGN and UETA establish the baseline in the United States, while eIDAS defines electronic identification and trust services in the European Union. Sector rules such as HIPAA, FDA 21 CFR Part 11, and FINRA add requirements on top.",
          "We compare the frameworks side by side and highlight the practical differences that change how a global signing workflow should be configured.",
        ],
      },
      {
        heading: "Designing for audit",
        body: [
          "Auditors rarely ask whether a signature looked convincing. They ask for the evidence package: timestamps, IP and device data, authentication logs, document hashes, and a clear chain of custody.",
          "The guide shows what a complete evidence package contains and how to retain it in a way that survives internal reviews, disputes, and regulatory examinations.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "intelligent-agreement-management-for-enterprise",
    title: "Intelligent Agreement Management for the Enterprise",
    description:
      "Large organizations run thousands of agreements across disconnected teams and systems. Intelligent agreement management connects intake, authoring, review, signing, and post-signature analytics into one governed process. Learn how enterprises reduce cycle time while keeping legal and risk teams in control.",
    category: "Contract Management",
    author: "SpaceSign Enterprise",
    date: "Nov 2025",
    pages: 26,
    readingTime: "17 min read",
    icon: "building",
    accent: "from-slate-700 via-slate-800 to-black",
    takeaways: [
      "Why point solutions create agreement silos at scale.",
      "A reference architecture for governed agreement operations.",
      "Metrics that prove cycle-time and risk improvements.",
    ],
    sections: [
      {
        heading: "The cost of fragmented agreements",
        body: [
          "When sales, procurement, HR, and legal each manage their own templates and tools, the organization loses visibility and negotiating leverage. Version drift, inconsistent terms, and missed renewals become systemic rather than accidental.",
          "This paper quantifies the hidden cost of fragmentation and outlines the operating model that replaces it.",
        ],
      },
      {
        heading: "A reference architecture",
        body: [
          "Intelligent agreement management rests on a shared intake layer, a governed template library, AI-assisted review against a playbook, and a signing service that writes standardized events to a single system of record.",
          "We describe how these layers connect to ERP, CRM, and identity providers without forcing every department onto an identical workflow.",
        ],
      },
      {
        heading: "Measuring what matters",
        body: [
          "The right metrics focus on outcomes: time to signature, percentage of agreements on standard terms, review hours saved, and renewals captured before expiry.",
          "The paper provides a scorecard teams can adopt and a rollout sequence that delivers visible wins in the first quarter.",
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "why-use-esignatures-in-education-and-research",
    title: "Why Use E-Signatures in Education and Research",
    description:
      "Enrollment forms, financial aid, research consent, and vendor agreements all move faster when signatures are digital. This paper explains how institutions use e-signatures to serve students and researchers while meeting records-retention and privacy requirements.",
    category: "Industry Insights",
    author: "SpaceSign Education Team",
    date: "Oct 2025",
    pages: 20,
    readingTime: "13 min read",
    icon: "graduation",
    accent: "from-amber-500 via-orange-600 to-rose-700",
    takeaways: [
      "High-volume education workflows that benefit most from e-signatures.",
      "How to handle consent, minors, and records retention.",
      "A phased rollout model for campuses and research offices.",
    ],
    sections: [
      {
        heading: "Where paper still slows institutions down",
        body: [
          "From admissions to athletics to sponsored research, paper forms create queues, lost documents, and manual data entry. Students expect digital experiences and staff need time back for higher-value work.",
          "The paper catalogs the highest-volume workflows and the measurable time saved when signatures move online.",
        ],
      },
      {
        heading: "Privacy, consent, and retention",
        body: [
          "Education records are sensitive. Institutions must reconcile FERPA-style privacy requirements with the need for accessible, auditable signatures.",
          "We explain how consent capture, role-based access, and configurable retention policies apply to common campus documents.",
        ],
      },
      {
        heading: "Rolling out across a campus",
        body: [
          "Successful rollouts start with one department, prove the value with concrete cycle-time data, then expand through a shared template library and central administration.",
          "The final section offers a readiness checklist and a sample governance model for academic institutions.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "multimethod-agreement-automation-for-business",
    title: "Multimethod Agreement Automation for Business Applications",
    description:
      "Template-based generation, rule-based routing, and AI-assisted review each solve a different part of the agreement problem. This paper defines multimethod automation, shows how to combine the approaches, and explains how to choose the right method for a given business process.",
    category: "AI & Automation",
    author: "SpaceSign Research",
    date: "Oct 2025",
    pages: 30,
    readingTime: "20 min read",
    icon: "workflow",
    accent: "from-rose-500 via-pink-600 to-purple-800",
    takeaways: [
      "When to use templates, rules, or AI for a given workflow.",
      "How the three methods share data and hand off between steps.",
      "A decision framework for novice and advanced automation teams.",
    ],
    sections: [
      {
        heading: "Three approaches, one process",
        body: [
          "Templates provide control and consistency, rules provide deterministic routing and approvals, and AI provides judgment where inputs are unstructured. Real agreement processes usually need all three.",
          "This paper moves from theory to practice, building a multimethod workflow that drafts an agreement, reviews non-standard clauses, and routes exceptions to the right approver.",
        ],
      },
      {
        heading: "Choosing the right method",
        body: [
          "The choice depends on variability, risk, and the maturity of the underlying data. High-volume standard agreements favor templates, regulated approvals favor rules, and messy third-party paper favors AI review.",
          "We present a simple decision matrix and explain how to migrate a workflow from one method to another without a rebuild.",
        ],
      },
      {
        heading: "Designing for change",
        body: [
          "Agreement processes change constantly. A well-designed multimethod system separates business logic from document content so teams can update terms, routes, and review policies independently.",
          "The paper closes with architecture guidance and lessons from organizations that have made the transition.",
        ],
      },
    ],
  },
  {
    id: 7,
    slug: "esignature-software-comparison",
    title: "E-Signature Software Comparison",
    description:
      "Buying e-signature software is not only about signature capture. This comparison examines how leading platforms differ across identity verification, AI review, integration depth, compliance evidence, and total cost of ownership, and recommends how to run a fair evaluation.",
    category: "Digital Signatures",
    author: "SpaceSign Analyst Team",
    date: "Sep 2025",
    pages: 22,
    readingTime: "15 min read",
    icon: "scale",
    accent: "from-cyan-500 via-sky-700 to-blue-900",
    takeaways: [
      "The criteria that actually separate leading platforms.",
      "How licensing models affect long-term cost.",
      "A practical scorecard for running a vendor evaluation.",
    ],
    sections: [
      {
        heading: "Beyond the signature box",
        body: [
          "Every major platform can place a signature on a page. The differences emerge in authentication, audit evidence, AI-assisted review, mobile experience, and the depth of API and integration support.",
          "This paper defines a consistent set of comparison criteria so buyers can evaluate platforms on the capabilities they will rely on after year one.",
        ],
      },
      {
        heading: "Cost and licensing",
        body: [
          "Per-envelope pricing looks simple but can scale poorly for high-volume teams. Flat platform fees, AI add-ons, notarization, and integration charges all change the total cost of ownership.",
          "We model several usage profiles and show where each pricing model helps or hurts.",
        ],
      },
      {
        heading: "Running a fair evaluation",
        body: [
          "A fair evaluation uses the same documents, the same users, and the same success criteria across vendors. The paper provides a scorecard covering functionality, compliance, usability, and support.",
          "It also lists the questions vendors rarely volunteer to answer.",
        ],
      },
    ],
  },
  {
    id: 8,
    slug: "developing-disruptive-business-strategies-with-digital-agreements",
    title: "Developing Disruptive Business Strategies with Digital Agreements",
    description:
      "Innovation creates growth but also uncertainty. Traditional analysis struggles to support bold strategic decisions in emerging markets. This paper shows how digital agreement data and scenario modeling help leaders test strategies, reduce risk, and move faster.",
    category: "Industry Insights",
    author: "SpaceSign Strategy Group",
    date: "Sep 2025",
    pages: 25,
    readingTime: "16 min read",
    icon: "trending",
    accent: "from-indigo-600 via-blue-800 to-slate-900",
    takeaways: [
      "How agreement data reveals strategic risk early.",
      "Using scenario modeling to test commercial strategies.",
      "Building an evidence-driven decision cadence.",
    ],
    sections: [
      {
        heading: "Strategy under uncertainty",
        body: [
          "Bold strategic moves are often delayed because the available analysis cannot model the combinations of partners, pricing, and regulation involved. Agreement data offers a structured view of those relationships.",
          "This paper explains how to turn signed agreements into a model that can be queried and stress-tested.",
        ],
      },
      {
        heading: "Scenario modeling in practice",
        body: [
          "By modeling obligations, renewal dates, and dependencies, leaders can ask concrete questions: what happens if a key partner exits, a renewal fails, or a regulation changes?",
          "We walk through several scenarios and the decision signals each one produces.",
        ],
      },
      {
        heading: "From insight to action",
        body: [
          "The value of scenario modeling comes from repetition. Teams that review agreement-driven risk on a fixed cadence spot problems earlier and negotiate from a stronger position.",
          "The paper outlines a decision cadence and the roles required to sustain it.",
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "remote-online-notarization-a-practical-guide",
    title: "Remote Online Notarization: A Practical Guide",
    description:
      "Remote online notarization (RON) lets signers complete notarized transactions from anywhere, but it introduces new requirements around identity proofing, audio-video records, and jurisdiction. This guide explains how RON works and how to adopt it safely.",
    category: "Compliance & Security",
    author: "SpaceSign Notary Team",
    date: "Aug 2025",
    pages: 21,
    readingTime: "14 min read",
    icon: "file",
    accent: "from-teal-500 via-emerald-700 to-slate-900",
    takeaways: [
      "The steps of a compliant remote notarization session.",
      "Identity proofing and audio-video record requirements.",
      "How to choose a provider and prepare signers.",
    ],
    sections: [
      {
        heading: "How RON works",
        body: [
          "A remote notarization session combines identity proofing, a live audio-video connection with a commissioned notary, electronic signing, and a sealed record of the session.",
          "This paper walks through a complete session and explains the role of each participant and system.",
        ],
      },
      {
        heading: "Meeting legal requirements",
        body: [
          "RON rules vary by state and country and typically require credential analysis, knowledge-based authentication, and retention of the audio-video record.",
          "We summarize the common requirements and the questions to ask before operating across jurisdictions.",
        ],
      },
      {
        heading: "Preparing signers and notaries",
        body: [
          "Most failed sessions are caused by preparation, not technology. Clear instructions, device checks, and document readiness dramatically improve completion rates.",
          "The guide includes a pre-session checklist and tips for supporting signers with accessibility needs.",
        ],
      },
    ],
  },
  {
    id: 10,
    slug: "ai-document-review-for-legal-teams",
    title: "AI Document Review for Legal Teams",
    description:
      "Legal teams face rising contract volume and limited review capacity. This paper explains how AI-assisted document review accelerates first-pass analysis, improves consistency against a playbook, and frees lawyers to focus on judgment and negotiation.",
    category: "AI & Automation",
    author: "SpaceSign Legal Team",
    date: "Aug 2025",
    pages: 27,
    readingTime: "19 min read",
    icon: "bot",
    accent: "from-fuchsia-600 via-purple-700 to-indigo-900",
    takeaways: [
      "What AI review can and cannot reliably do today.",
      "Building a playbook that produces consistent results.",
      "Measuring review quality and lawyer trust over time.",
    ],
    sections: [
      {
        heading: "The review bottleneck",
        body: [
          "As deal volume grows, legal teams spend more time on repetitive first-pass review and less on the negotiation and strategy that require human judgment.",
          "AI review attacks the repetitive layer: identifying clause types, flagging deviations from standard terms, and summarizing obligations.",
        ],
      },
      {
        heading: "From playbook to output",
        body: [
          "A useful AI review system starts with an explicit playbook. Each rule defines the preferred position, acceptable fallbacks, and the escalation path for exceptions.",
          "This paper explains how to encode a playbook and how to evaluate model output against it using reviewed benchmarks.",
        ],
      },
      {
        heading: "Building trust with lawyers",
        body: [
          "Trust grows when AI suggestions are explainable, consistent, and easy to verify. Highlighting the exact clause, citing the playbook rule, and logging every decision all help.",
          "We describe a rollout that begins with assisted review and expands to automated triage as confidence grows.",
        ],
      },
    ],
  },
];

export const whitePaperCategories: WhitePaperCategory[] = [
  "AI & Automation",
  "Compliance & Security",
  "Contract Management",
  "Digital Signatures",
  "Industry Insights",
];
