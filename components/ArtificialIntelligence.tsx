"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useInView } from "framer-motion";
import {
  Sparkles,
  FileSearch,
  MessagesSquare,
  GitCompareArrows,
  PenLine,
  ShieldCheck,
  ArrowRight,
  Check,
  AlertTriangle,
  CircleCheck,
  ScanLine,
  RotateCcw,
  Workflow,
  Lock,
  Plug,
  Users,
  Scale,
  ChevronDown,
  CalendarDays,
  Building2,
  Stethoscope,
  Quote,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const contractClauses = [
  {
    label: "Payment terms",
    text: "Client shall pay all invoices within ninety (90) days of receipt.",
    risk: "high",
    note: "90-day terms exceed the typical 30–60 day benchmark.",
  },
  {
    label: "Termination",
    text: "Either party may terminate this Agreement for convenience with thirty (30) days notice.",
    risk: "medium",
    note: "Convenience termination may leave renewal revenue exposed.",
  },
  {
    label: "Confidentiality",
    text: "Each party shall protect the other party's confidential information for five (5) years.",
    risk: "low",
    note: "Mutual confidentiality with a defined survival period.",
  },
  {
    label: "Governing law",
    text: "This Agreement shall be governed by the laws of the State of Delaware.",
    risk: "low",
    note: "Standard governing-law clause with no unusual venue.",
  },
];

const capabilities = [
  {
    id: "review",
    label: "AI review",
    icon: FileSearch,
    title: "Read every clause, not just the first page",
    description:
      "SpaceSign AI extracts clauses, flags unusual language, and summarizes obligations so reviewers start from insight instead of a blank page.",
    points: [
      "Clause extraction with source references",
      "Risk scoring against common benchmarks",
      "Plain-language summaries for non-lawyers",
    ],
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "chat",
    label: "Document chat",
    icon: MessagesSquare,
    title: "Ask a contract a question, get a cited answer",
    description:
      "Skip the search-and-scroll loop. Ask about renewal dates, liability caps, or notice periods and get answers grounded in the document.",
    points: [
      "Natural-language questions on any file",
      "Answers linked back to the exact clause",
      "Follow-up questions without losing context",
    ],
    accent: "from-sky-500 to-cyan-500",
  },
  {
    id: "compare",
    label: "Version compare",
    icon: GitCompareArrows,
    title: "See what actually changed between drafts",
    description:
      "Compare two versions side by side and surface semantic changes — altered dates, shifted obligations, and removed protections.",
    points: [
      "Side-by-side change highlighting",
      "Semantic diffs beyond simple redlines",
      "Fast review of counterparty edits",
    ],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "sign",
    label: "Review to signature",
    icon: PenLine,
    title: "Turn AI findings into signed agreements",
    description:
      "Route findings into approvals, e-signature, and notarization inside one workflow, with a complete audit trail from first draft to final signature.",
    points: [
      "Approval routing tied to AI findings",
      "Legally binding e-signature",
      "Immutable audit trail for every action",
    ],
    accent: "from-amber-500 to-orange-500",
  },
];

const workflow = [
  {
    title: "Upload",
    icon: ScanLine,
    summary: "Bring in any contract format.",
    detail:
      "Drop in PDFs, Word files, or scans. SpaceSign keeps the original document intact and prepares it for analysis.",
    bullets: ["PDF, DOCX, and image support", "Scanned document handling", "Original file preserved"],
  },
  {
    title: "Analyze",
    icon: Sparkles,
    summary: "AI extracts what matters.",
    detail:
      "The document is parsed for clauses, key dates, parties, and obligations, then scored for risk and summarized.",
    bullets: ["Clause and metadata extraction", "Risk flags with explanations", "Executive summary in seconds"],
  },
  {
    title: "Review",
    icon: Users,
    summary: "Your team stays in control.",
    detail:
      "Reviewers accept, edit, or escalate each finding. Every AI output is traceable to the source text.",
    bullets: ["Human-in-the-loop decisions", "Comments and approvals", "Source-linked findings"],
  },
  {
    title: "Sign",
    icon: PenLine,
    summary: "Close the loop securely.",
    detail:
      "Send for e-signature or notarization, then store the completed agreement with a full audit trail.",
    bullets: ["E-signature and notarization", "Automated reminders", "Tamper-evident audit trail"],
  },
];

const reasons = [
  {
    title: "One workflow, not five tools",
    description:
      "AI review, approvals, e-signature, notarization, and audit trails live together, so insights turn into signed agreements without handoffs.",
    icon: Workflow,
  },
  {
    title: "Human judgment stays central",
    description:
      "Every finding is presented for review with references. Teams decide what to accept, edit, or escalate before anything is signed.",
    icon: Users,
  },
  {
    title: "Open APIs and integrations",
    description:
      "Connect SpaceSign to your CRM, ERP, storage, and identity systems so agreement data stays in sync across the stack.",
    icon: Plug,
  },
  {
    title: "Security built for contracts",
    description:
      "Encryption in transit and at rest, role-based access, and isolated tenant data protect sensitive agreement content.",
    icon: Lock,
  },
  {
    title: "Transparent AI governance",
    description:
      "Clear documentation of models, data handling, validation, and limits makes AI easier to approve with legal and security teams.",
    icon: ShieldCheck,
  },
  {
    title: "Purpose-built for legal language",
    description:
      "Document intelligence understands clauses, obligations, and contract structure rather than generic text alone.",
    icon: Scale,
  },
];

const caseStudies = [
  {
    title: "Law firm contract analysis with AI",
    description:
      "A legal team standardizes clause review and risk flagging so attorneys spend time on judgment, not manual reading.",
    href: "/case-studies/law-firm-contract-analysis-ai",
    icon: Scale,
    tag: "Legal",
  },
  {
    title: "Healthcare network goes HIPAA-ready",
    description:
      "A regional provider digitizes patient and vendor agreements while keeping sensitive data inside approved workflows.",
    href: "/case-studies/midwest-healthcare-network-hipaa",
    icon: Stethoscope,
    tag: "Healthcare",
  },
  {
    title: "Global construction firm signs faster",
    description:
      "Project teams route subcontractor agreements through AI review and e-signature across regions and time zones.",
    href: "/case-studies/global-construction-firm-esignature",
    icon: Building2,
    tag: "Construction",
  },
];

const riskStyles: Record<string, string> = {
  high: "bg-rose-50 text-rose-700 ring-rose-200",
  medium: "bg-amber-50 text-amber-700 ring-amber-200",
  low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export default function ArtificialIntelligence({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const heroRef = useRef<HTMLElement>(null);
  const glowFrame = useRef<number | null>(null);
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (scanState !== "scanning") return;
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return Math.min(current + 4, 100);
      });
    }, 45);
    return () => window.clearInterval(interval);
  }, [scanState]);

  useEffect(() => {
    if (scanState === "scanning" && progress >= 100) {
      const timeout = window.setTimeout(() => setScanState("done"), 350);
      return () => window.clearTimeout(timeout);
    }
  }, [progress, scanState]);

  const startScan = () => {
    setProgress(0);
    setScanState("scanning");
  };

  const resetScan = () => {
    setProgress(0);
    setScanState("idle");
  };

  const activeCapability = capabilities[activeTab];
  const ActiveCapabilityIcon = activeCapability.icon;
  const activeWorkflow = workflow[activeStep];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-slate-950 text-white"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          if (glowFrame.current) window.cancelAnimationFrame(glowFrame.current);
          glowFrame.current = window.requestAnimationFrame(() => {
            heroRef.current?.style.setProperty("--glow-x", `${x}%`);
            heroRef.current?.style.setProperty("--glow-y", `${y}%`);
          });
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(600px circle at var(--glow-x, 70%) var(--glow-y, 25%), rgba(139,92,246,0.28), transparent 55%)",
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
          animate={{ y: [0, 26, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl"
          animate={{ y: [0, -30, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              SpaceSign AI
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease }}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Review, understand, and sign contracts{" "}
              {/* <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                with AI
              </span> */}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              SpaceSign combines document intelligence with e-signature, notarization, and
              agreement management. Surface risk earlier and move from analysis to signature in one
              secure workflow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.19, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="https://sign.pmspace.ai"
                className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-slate-900 shadow-[0_12px_32px_-12px_rgba(139,92,246,0.7)] ring-1 ring-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgba(139,92,246,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/70 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Start free trial</span>
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <Link
                href="/request-a-demo"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto"
              >
                <CalendarDays className="h-4 w-4 text-violet-200 transition-transform duration-300 group-hover:scale-110" />
                Book a demo
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400"
            >
              {["Human-in-the-loop", "SOC 2 controls", "Audit-ready"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 text-emerald-400" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-violet-950/50 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-medium text-slate-400">Master Services Agreement.pdf</span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Risk score
                    </span>
                    <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                      Medium
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
                      initial={{ width: "0%" }}
                      animate={{ width: "68%" }}
                      transition={{ duration: 1.4, delay: 0.6, ease }}
                    />
                  </div>
                </div>

                {[
                  { label: "Payment terms", value: "90 days", tone: "text-rose-300" },
                  { label: "Liability cap", value: "1x fees", tone: "text-amber-300" },
                  { label: "Renewal", value: "Auto 12 mo", tone: "text-emerald-300" },
                ].map((row, index) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.12, ease }}
                    className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2.5"
                  >
                    <span className="text-sm text-slate-300">{row.label}</span>
                    <span className={`text-sm font-semibold ${row.tone}`}>{row.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.3, ease }}
              className="absolute -bottom-5 left-2 flex max-w-[calc(100%-1rem)] items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur sm:-bottom-6 sm:-left-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15">
                <Check className="h-4 w-4 text-emerald-400" />
              </span>
              <div>
                <p className="text-xs text-slate-400">Analysis complete</p>
                <p className="text-sm font-semibold text-white">12 clauses extracted</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
<br />
      <section className="relative -mt-8 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                { value: 6, suffix: "", label: "Built-in platform libraries" },
                { value: 4, suffix: "", label: "Localized language sites" },
                { value: 24, suffix: "/7", label: "Online notarization access" },
                { value: 1, suffix: "", label: "Unified agreement workflow" },
              ].map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="text-3xl font-bold text-slate-900 sm:text-4xl">
                    <CountUp value={metric.value} suffix={metric.suffix} />
                  </p>
                  <p className="mt-2 text-sm leading-snug text-slate-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
              <Sparkles className="h-4 w-4" />
              Try it live
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Watch AI review a contract
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              This is a simulated preview of how SpaceSign AI surfaces risky clauses and explains
              them in plain language.
            </p>
          </Reveal>

          <Reveal className="mt-10" delay={0.08}>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100">
                      <FileSearch className="h-4 w-4 text-violet-600" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Master Services Agreement</p>
                      <p className="text-xs text-slate-500">4 clauses · simulated demo</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    PDF
                  </span>
                </div>

                <div className="relative space-y-3 p-5">
                  {contractClauses.map((clause, index) => (
                    <div
                      key={clause.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition"
                      style={{ transitionDelay: `${index * 40}ms` }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {clause.label}
                        </span>
                        <AnimatePresence>
                          {scanState === "done" && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: index * 0.12 }}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${riskStyles[clause.risk]}`}
                            >
                              {clause.risk === "high" ? (
                                <AlertTriangle className="h-3 w-3" />
                              ) : (
                                <Check className="h-3 w-3" />
                              )}
                              {clause.risk}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{clause.text}</p>
                      <AnimatePresence>
                        {scanState === "done" && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, delay: index * 0.12 }}
                            className="mt-2 overflow-hidden text-xs font-medium text-violet-700"
                          >
                            {clause.note}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}

                  <AnimatePresence>
                    {scanState === "scanning" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"
                      >
                        <motion.div
                          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-violet-400/30 to-transparent"
                          animate={{ y: ["-10%", "480%"] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-slate-300/40">
                <div className="flex items-center gap-2 text-sm font-semibold text-violet-200">
                  <Sparkles className="h-4 w-4" />
                  AI assistant
                </div>

                <div className="mt-5 flex-1 space-y-3">
                  {scanState === "idle" && (
                    <p className="text-sm leading-relaxed text-slate-300">
                      Run the analysis to see extracted clauses, risk levels, and reviewer notes
                      appear in real time.
                    </p>
                  )}

                  {scanState === "scanning" && (
                    <div className="space-y-3">
                      <p className="text-sm text-slate-300">Reading clauses and comparing terms…</p>
                      <div
                        role="progressbar"
                        aria-label="Contract analysis progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progress}
                        className="h-2 overflow-hidden rounded-full bg-white/10"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-all duration-150"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-400">{progress}% complete</p>
                    </div>
                  )}

                  {scanState === "done" && (
                    <motion.div
                      aria-live="polite"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-3"
                    >
                      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-slate-400">Summary</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">
                          One high-risk term found: 90-day payment windows. Review the renewal and
                          termination clauses before signing.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["Payment terms", "Renewal", "Liability"].map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="mt-6">
                  {scanState === "done" ? (
                    <button
                      type="button"
                      onClick={resetScan}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Run again
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={startScan}
                      disabled={scanState === "scanning"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <ScanLine className="h-4 w-4" />
                      {scanState === "scanning" ? "Analyzing…" : "Analyze contract"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything AI does inside SpaceSign
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Switch between capabilities to see how each one fits into the agreement lifecycle.
            </p>
          </Reveal>

          <Reveal className="mt-10" delay={0.08}>
            <div
              role="tablist"
              aria-label="AI capabilities"
              className="mx-auto grid max-w-3xl grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 sm:flex"
            >
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                const selected = activeTab === index;
                return (
                  <button
                    key={capability.id}
                    id={`capability-tab-${capability.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`capability-panel-${capability.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(index)}
                    onKeyDown={(event) => {
                      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                      event.preventDefault();
                      const direction = event.key === "ArrowRight" ? 1 : -1;
                      const next = (index + direction + capabilities.length) % capabilities.length;
                      setActiveTab(next);
                      document
                        .getElementById(`capability-tab-${capabilities[next].id}`)
                        ?.focus();
                    }}
                    className={`relative inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:flex-1 ${
                      selected ? "text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="capability-pill"
                        className="absolute inset-0 rounded-xl bg-slate-900"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {capability.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-xl shadow-slate-200/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability.id}
                  id={`capability-panel-${activeCapability.id}`}
                  role="tabpanel"
                  aria-labelledby={`capability-tab-${activeCapability.id}`}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease }}
                  className="grid grid-cols-1 gap-8 p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:p-10 lg:grid-cols-2 lg:items-center"
                >
                  <div>
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${activeCapability.accent} text-white shadow-lg`}
                    >
                      <ActiveCapabilityIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {activeCapability.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {activeCapability.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {activeCapability.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                          <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-100">
                            <Check className="h-3 w-3 text-emerald-600" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/products/ai-document-intelligence"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-800"
                    >
                      Explore AI document intelligence
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {activeCapability.label}
                      </span>
                      <span className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-slate-200" />
                        <span className="h-2 w-2 rounded-full bg-slate-200" />
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      </span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[0, 1, 2].map((row) => (
                        <div
                          key={row}
                          className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                        >
                          <span
                            className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br ${activeCapability.accent} text-white`}
                          >
                            <Check className="h-4 w-4" />
                          </span>
                          <div className="flex-1 space-y-1.5">
                            <span
                              className="block h-2 rounded-full bg-slate-200"
                              style={{ width: `${70 + row * 8}%` }}
                            />
                            <span
                              className="block h-2 rounded-full bg-slate-100"
                              style={{ width: `${45 + row * 10}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white">
                      <span className="text-xs font-medium text-slate-300">AI status</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Ready
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                <Workflow className="h-4 w-4" />
                Workflow
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                From first upload to final signature
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Follow the agreement through four stages. AI does the heavy reading; your team makes
                the decisions.
              </p>
              <div className="mt-8 space-y-2">
                {workflow.map((step, index) => {
                  const Icon = step.icon;
                  const selected = activeStep === index;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-pressed={selected}
                      className={`flex w-full items-center gap-4 rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? "border-violet-200 bg-violet-50 shadow-sm"
                          : "border-transparent hover:border-slate-200 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 flex-none items-center justify-center rounded-lg transition ${
                          selected
                            ? "bg-violet-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <span className="text-xs font-bold text-violet-500">0{index + 1}</span>
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-slate-500">{step.summary}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorkflow.title}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.35, ease }}
                    className="min-h-[300px] sm:min-h-[340px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Step 0{activeStep + 1}
                      </span>
                      <span className="text-sm font-medium text-slate-400">
                        {activeStep + 1} / {workflow.length}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-slate-900">{activeWorkflow.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {activeWorkflow.detail}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {activeWorkflow.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700">
                          <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-violet-100">
                            <Check className="h-3 w-3 text-violet-600" />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex items-center gap-1.5">
                      {workflow.map((step, index) => (
                        <span
                          key={step.title}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            index <= activeStep ? "bg-violet-500" : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why teams choose SpaceSign AI
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              The advantage is not a single model. It is AI embedded in a platform built for
              agreements, with the controls enterprises expect.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} delay={index * 0.06}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-violet-400/40 hover:bg-white/[0.07]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 transition group-hover:bg-violet-500/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-white">{reason.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {reason.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                AI and e-signature in practice
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                See how teams apply AI review and digital signing to real agreement processes.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              View all case studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <Reveal key={study.title} delay={index * 0.08}>
                  <Link
                    href={study.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-600">
                      <Icon className="h-10 w-10 text-white/90" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                        {study.tag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-violet-700">
                        {study.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {study.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-violet-700">
                        Read the story
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12" delay={0.1}>
            <figure className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <Quote className="h-8 w-8 text-violet-300" />
              <blockquote className="mt-4 text-lg font-medium leading-relaxed text-slate-800 sm:text-xl">
                AI review gives our team a strong first pass. We still make every legal call, but we
                get to the important clauses far faster.
              </blockquote>
              <figcaption className="mt-5 text-sm text-slate-500">
                <span className="font-semibold text-slate-900">Operations lead</span> · Legal team
                using SpaceSign
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Clear answers about how SpaceSign AI works and where human review fits.
            </p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen ? "border-violet-200 bg-violet-50/40" : "border-slate-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-slate-900">{faq.question}</span>
                    <span
                      className={`flex h-8 w-8 flex-none items-center justify-center rounded-full transition ${
                        isOpen ? "rotate-180 bg-violet-600 text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 leading-relaxed text-slate-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <br />

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-600 p-8 text-center text-white md:p-14">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <h2 className="relative text-2xl font-bold md:text-4xl">
                Bring AI into your agreement process
              </h2>
              <p className="relative mx-auto mt-4 max-w-2xl text-violet-100">
                Start with a single contract review or roll out AI-assisted signing across your team.
                Every step stays reviewable, secure, and auditable.
              </p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="https://sign.pmspace.ai"
                  className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-violet-700 shadow-[0_12px_32px_-12px_rgba(49,46,129,0.65)] ring-1 ring-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgba(49,46,129,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-violet-600 sm:w-auto"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/70 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <span className="relative">Start free trial</span>
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-violet-600 sm:w-auto"
                >
                  View pricing
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
