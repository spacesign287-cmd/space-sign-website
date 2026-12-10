"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Tag,
  TrendingUp,
  BookOpen,
  Zap,
  Shield,
  Code,
  Building2,
  Scale,
  Users,
  FileText,
  Globe,
  Cpu,
  Lock,
  Workflow,
  Database,
  Cloud,
  Smartphone,
  PenTool,
  History,
} from "lucide-react";

// Blog post data - In a real app, this would come from a CMS or database
const blogPosts = [
  {
    id: 44,
    slug: "history-of-electronic-signatures",
    title: "The History of Electronic Signatures: From Cryptography to the Cloud",
    excerpt: "Trace how electronic signatures evolved from public-key cryptography and the 2000 ESIGN Act to eIDAS, remote notarization, and AI review - and why that history shapes how you sign today.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "December 6, 2026",
    readTime: "11 min read",
    image: "/images/esign1.png",
    featured: false,
    tags: ["E-Signature History", "ESIGN Act", "eIDAS", "Digital Signature", "Cryptography"],
    icon: History,
  },
  {
    id: 45,
    slug: "esign-ueta-eidas-explained",
    title: "ESIGN, UETA, and eIDAS Explained: What Makes an E-Signature Legally Binding",
    excerpt: "A practical guide to the three frameworks that make electronic signatures enforceable. Learn the requirements for ESIGN, UETA, and eIDAS and how to keep a signing workflow compliant.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "December 4, 2026",
    readTime: "10 min read",
    image: "/images/legal.png",
    featured: false,
    tags: ["ESIGN Act", "UETA", "eIDAS", "Compliance", "Electronic Signature"],
    icon: Scale,
  },
  {
    id: 46,
    slug: "ai-contract-review-evolution",
    title: "How AI Is Quietly Changing Contract Review and E-Signature Workflows",
    excerpt: "AI contract review moves first-pass analysis from hours to minutes. See what clause extraction, risk flagging, and version comparison actually do - and why human review still matters.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "December 2, 2026",
    readTime: "9 min read",
    image: "/images/spaceai_ecosystem.png",
    featured: false,
    tags: ["AI Contract Review", "Document Intelligence", "E-Signature", "Clause Extraction", "Automation"],
    icon: Cpu,
  },
  {
    id: 39,
    slug: "how-to-sign-pdf-online-free",
    title: "How to Sign a PDF Online for Free (2026 Step-by-Step Guide)",
    excerpt: "Learn how to sign a PDF online for free. Add a signature to any PDF in minutes, understand when e-signatures are legally binding, and avoid common signing mistakes.",
    category: "Tutorials",
    categoryColor: "bg-blue-100 text-blue-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "November 30, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
    featured: false,
    tags: ["Sign PDF", "E-Signature", "Tutorial", "Productivity", "Mobile Signing"],
    icon: PenTool,
  },
  {
    id: 40,
    slug: "subcontractor-onboarding-automation-construction",
    title: "Subcontractor Onboarding Automation: Faster Compliance in Construction",
    excerpt: "Automate subcontractor onboarding in construction. Collect W-9s, certificates of insurance, licenses, and signed subcontracts faster with e-signatures and compliance tracking.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Rachel Martinez",
    authorRole: "Construction Tech Specialist",
    date: "November 29, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    featured: false,
    tags: ["Construction", "Subcontractor Onboarding", "Compliance", "E-Signature", "Automation"],
    icon: Workflow,
  },
  {
    id: 41,
    slug: "e-signature-small-business-guide",
    title: "E-Signature for Small Business: The Complete 2026 Guide",
    excerpt: "A practical guide to e-signatures for small businesses. Learn legal requirements, must-have features, typical costs, and how to roll out a signing workflow without enterprise complexity.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "November 27, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    featured: false,
    tags: ["Small Business", "E-Signature", "Compliance", "ESIGN Act", "Productivity"],
    icon: Shield,
  },
  {
    id: 42,
    slug: "lien-waiver-e-signature-construction",
    title: "Electronic Lien Waivers in Construction: A 2026 Compliance Guide",
    excerpt: "Learn how electronic lien waivers work in construction, how conditional and unconditional waivers differ, and how to automate collection without risking payment rights.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Marcus Sullivan",
    authorRole: "Construction Legal Advisor",
    date: "November 25, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    featured: false,
    tags: ["Construction", "Lien Waivers", "Compliance", "E-Signature", "Payment Applications"],
    icon: Building2,
  },
  {
    id: 43,
    slug: "electronic-signature-rental-agreement",
    title: "Electronic Signatures for Rental Agreements: A Landlord Guide",
    excerpt: "Learn how landlords and property managers use electronic signatures for residential and commercial leases, what compliance rules apply, and how to build a faster leasing workflow.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Robert Martinez",
    authorRole: "Real Estate Technology Advisor",
    date: "November 22, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    featured: false,
    tags: ["Real Estate", "Rental Agreements", "E-Signature", "Property Management", "Compliance"],
    icon: Building2,
  },
  {
    id: 20,
    slug: "beyond-construction-intelligence-ecosystem",
    title: "Beyond Construction Intelligence: The Ecosystem Powering the Future of Construction Management",
    excerpt: "Explore how the SPACE AI ecosystem connects planning, execution, workforce management, customer engagement, and business intelligence through AI.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space AI Editorial Team",
    authorRole: "Space AI Editorial Team",
    date: "June 11, 2026",
    readTime: "3 min read",
    image: "/images/spaceai_ecosystem.png",
    featured: true,
    tags: ["Ecosystem", "AI & Technology", "Construction Management", "SpaceLean"],
    icon: Cpu,
  },
  {
    id: 1,
    slug: "enterprise-security-esignatures",
    title: "Why Enterprise Security Matters for E-Signatures",
    excerpt:
      "Discover why leading enterprises are choosing secure e-signature platforms with transparency and data sovereignty.",
    category: "Security",
    categoryColor: "bg-red-100 text-red-700",
    author: "Sarah Chen",
    authorRole: "Security Architect",
    date: "Jan 8, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    featured: true,
    tags: ["Security", "Enterprise", "Compliance", "Data Protection"],
    icon: Shield,
  },
  {
    id: 2,
    slug: "ai-document-analysis-future",
    title: "How AI Document Analysis is Revolutionizing Contract Review",
    excerpt:
      "AI-powered document analysis can review contracts in seconds, not hours. Learn how Space Sign's AI identifies risks, extracts key clauses, and suggests improvements automatically.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Dr. Michael Ross",
    authorRole: "AI Research Lead",
    date: "Jan 6, 2026",
    readTime: "12 min read",
    image: "/screenshots/ai-compare.png",
    featured: true,
    tags: ["AI", "Machine Learning", "Contract Analysis", "Automation"],
    icon: Cpu,
  },
  {
    id: 3,
    slug: "cloud-deployment-guide",
    title: "Complete Guide: Deploying E-Signature Platform on Cloud",
    excerpt:
      "Step-by-step tutorial to deploy Space Sign on secure cloud infrastructure. Perfect for organizations requiring data control and GDPR compliance.",
    category: "Tutorials",
    categoryColor: "bg-blue-100 text-blue-700",
    author: "Alex Kumar",
    authorRole: "DevOps Engineer",
    date: "Jan 4, 2026",
    readTime: "15 min read",
    image:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    featured: false,
    tags: ["Cloud", "Deployment", "Tutorial", "DevOps"],
    icon: Database,
  },
  {
    id: 4,
    slug: "eidas-esign-compliance-2026",
    title: "eIDAS & ESIGN Compliance in 2026: What You Need to Know",
    excerpt:
      "Navigate the complex world of e-signature regulations. This comprehensive guide covers eIDAS (EU), ESIGN Act (US), UETA, and emerging global standards.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Jennifer Walsh",
    authorRole: "Legal Compliance Officer",
    date: "Jan 2, 2026",
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    featured: false,
    tags: ["Compliance", "eIDAS", "ESIGN", "Legal", "Regulations"],
    icon: Scale,
  },
  {
    id: 5,
    slug: "docusign-alternative-comparison",
    title: "Space Sign vs DocuSign vs Adobe Sign: 2026 Comparison",
    excerpt:
      "An honest, detailed comparison of the top e-signature platforms. See where Space Sign excels with enterprise security, AI features, and cloud capabilities.",
    category: "Comparison",
    categoryColor: "bg-orange-100 text-orange-700",
    author: "David Park",
    authorRole: "Product Analyst",
    date: "Dec 28, 2025",
    readTime: "14 min read",
    image: "/screenshots/satanded-compare-sidebyside.png",
    featured: true,
    tags: ["Comparison", "DocuSign", "Adobe Sign", "Features"],
    icon: TrendingUp,
  },
  {
    id: 6,
    slug: "legal-validity-esignatures-construction",
    title:
      "Legal Validity of E-Signatures in Construction: Complete 2026 Guide",
    excerpt:
      "Are e-signatures legally binding for construction contracts, change orders, and lien waivers? Comprehensive analysis of ESIGN Act, UETA, and state-specific regulations for construction professionals.",
    category: "Industry",
    categoryColor: "bg-amber-100 text-amber-700",
    author: "Marcus Sullivan",
    authorRole: "Construction Legal Advisor",
    date: "Jan 10, 2026",
    readTime: "14 min read",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    featured: true,
    tags: ["Construction", "Legal", "Compliance", "Contracts", "Change Orders"],
    icon: Building2,
  },
  {
    id: 7,
    slug: "automating-change-orders-construction",
    title: "Automating Change Orders in Construction: Save 80% of Admin Time",
    excerpt:
      "Stop chasing signatures for change orders. Learn how leading contractors automate change order workflows with AI-powered e-signatures, cutting approval time from days to hours.",
    category: "Industry",
    categoryColor: "bg-amber-100 text-amber-700",
    author: "Rachel Martinez",
    authorRole: "Construction Tech Specialist",
    date: "Jan 10, 2026",
    readTime: "12 min read",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    featured: true,
    tags: [
      "Construction",
      "Automation",
      "Change Orders",
      "Workflow",
      "Efficiency",
    ],
    icon: Workflow,
  },
  {
    id: 8,
    slug: "api-integration-best-practices",
    title: "E-Signature API Integration: Best Practices for Developers",
    excerpt:
      "Learn how to integrate Space Sign's REST API into your applications. Includes code examples, webhook handling, and error management strategies.",
    category: "Developer",
    categoryColor: "bg-indigo-100 text-indigo-700",
    author: "Emma Rodriguez",
    authorRole: "Senior Developer",
    date: "Dec 24, 2025",
    readTime: "18 min read",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    featured: false,
    tags: ["API", "Developer", "Integration", "Code", "REST"],
    icon: Code,
  },
  {
    id: 9,
    slug: "healthcare-hipaa-esignatures",
    title: "HIPAA-Compliant E-Signatures for Healthcare Organizations",
    excerpt:
      "How healthcare providers can implement secure, HIPAA-compliant digital signatures for patient consent forms, treatment authorizations, and medical records.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Dr. Lisa Thompson",
    authorRole: "Healthcare IT Consultant",
    date: "Dec 20, 2025",
    readTime: "11 min read",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    featured: false,
    tags: ["Healthcare", "HIPAA", "Compliance", "Patient Forms"],
    icon: Building2,
  },
  {
    id: 10,
    slug: "real-estate-digital-transformation",
    title: "Digital Transformation in Real Estate: Beyond E-Signatures",
    excerpt:
      "How real estate professionals are using AI-powered document analysis and automated workflows to close deals faster and reduce errors.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "James Mitchell",
    authorRole: "Real Estate Tech Advisor",
    date: "Dec 16, 2025",
    readTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    featured: false,
    tags: ["Real Estate", "Digital Transformation", "Automation"],
    icon: Building2,
  },
  {
    id: 11,
    slug: "document-chat-ai-guide",
    title:
      "Document Chat: Ask Questions, Get Instant Answers from Your Contracts",
    excerpt:
      'Space Sign\'s Document Chat feature lets you converse with your contracts. Ask "What are the termination clauses?" and get instant, accurate answers.',
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Dr. Michael Ross",
    authorRole: "AI Research Lead",
    date: "Dec 12, 2025",
    readTime: "7 min read",
    image: "/screenshots/single-document-chat.png",
    featured: false,
    tags: ["AI", "Document Chat", "Contract Analysis", "Features"],
    icon: Cpu,
  },
  {
    id: 12,
    slug: "zero-knowledge-proofs-signatures",
    title: "Zero-Knowledge Proofs: The Future of Private E-Signatures",
    excerpt:
      "Explore how zero-knowledge cryptography enables document signing without revealing sensitive information. A deep dive into privacy-preserving signature technology.",
    category: "Security",
    categoryColor: "bg-red-100 text-red-700",
    author: "Dr. Robert Kim",
    authorRole: "Cryptography Researcher",
    date: "Dec 10, 2025",
    readTime: "14 min read",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    featured: false,
    tags: ["Security", "Cryptography", "Privacy", "ZK Proofs"],
    icon: Lock,
  },
  {
    id: 13,
    slug: "workflow-automation-templates",
    title: "10 Workflow Templates That Will Transform Your Document Process",
    excerpt:
      "Pre-built workflow templates for sales contracts, HR onboarding, vendor agreements, and more. Copy these workflows and start automating today.",
    category: "Tutorials",
    categoryColor: "bg-blue-100 text-blue-700",
    author: "Maria Santos",
    authorRole: "Process Automation Specialist",
    date: "Dec 8, 2025",
    readTime: "12 min read",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    featured: false,
    tags: ["Workflow", "Templates", "Automation", "Productivity"],
    icon: Workflow,
  },
  {
    id: 14,
    slug: "gdpr-data-residency-guide",
    title: "GDPR & Data Residency: Why Secure Cloud Matters for EU Companies",
    excerpt:
      "European companies face strict data localization requirements. Learn how secure cloud e-signatures ensure GDPR compliance and keep data within EU borders.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Klaus Weber",
    authorRole: "EU Data Protection Advisor",
    date: "Dec 5, 2025",
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=800&q=80",
    featured: false,
    tags: ["GDPR", "Data Residency", "EU", "Cloud Security", "Privacy"],
    icon: Globe,
  },
  {
    id: 15,
    slug: "mobile-signing-best-practices",
    title: "Mobile-First Signing: Optimizing E-Signatures for Smartphones",
    excerpt:
      "67% of documents are now signed on mobile devices. Learn UX best practices, touch optimization, and accessibility considerations for mobile signing.",
    category: "Tutorials",
    categoryColor: "bg-blue-100 text-blue-700",
    author: "Priya Patel",
    authorRole: "UX Designer",
    date: "Dec 3, 2025",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    featured: false,
    tags: ["Mobile", "UX", "Design", "Accessibility"],
    icon: Smartphone,
  },
  {
    id: 16,
    slug: "legal-tech-2026-trends",
    title:
      "Legal Tech Trends 2026: AI, Blockchain, and the Future of Contracts",
    excerpt:
      "From smart contracts to AI-powered due diligence, explore the technologies reshaping the legal industry and what they mean for e-signatures.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Amanda Foster",
    authorRole: "Legal Tech Analyst",
    date: "Nov 30, 2025",
    readTime: "15 min read",
    image:
      "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=800&q=80",
    featured: false,
    tags: ["Legal Tech", "Trends", "AI", "Blockchain", "Smart Contracts"],
    icon: Scale,
  },
  {
    id: 17,
    slug: "kubernetes-deployment-guide",
    title: "Enterprise Kubernetes Deployment for Space Sign",
    excerpt:
      "Advanced guide to deploying Space Sign on Kubernetes with high availability, auto-scaling, and zero-downtime updates. Includes Helm charts and manifests.",
    category: "Developer",
    categoryColor: "bg-indigo-100 text-indigo-700",
    author: "Chen Wei",
    authorRole: "Platform Engineer",
    date: "Nov 28, 2025",
    readTime: "20 min read",
    image:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    featured: false,
    tags: ["Kubernetes", "DevOps", "Enterprise", "Helm", "Cloud"],
    icon: Cloud,
  },
  {
    id: 18,
    slug: "soc2-certification-guide",
    title: "SOC 2 Compliance for E-Signature Platforms: Complete 2026 Guide",
    excerpt:
      "Everything you need to know about SOC 2 certification for e-signature platforms. Learn about Type I vs Type II, audit requirements, and why SOC 2 matters for secure document signing.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Thomas Wright",
    authorRole: "Security & Compliance Consultant",
    date: "Dec 5, 2025",
    readTime: "17 min read",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    featured: false,
    tags: ["SOC 2", "Compliance", "Audit", "Security"],
    icon: Shield,
  },
  {
    id: 19,
    slug: "space-sign-zapier-integration",
    title: "Automate Your E-Signature Workflows with Space Sign on Zapier",
    excerpt:
      "Space Sign is now available as a native node on Zapier. Connect your contract signing workflows to 7,000+ apps—no code required—and save hours every week.",
    category: "Integrations",
    categoryColor: "bg-orange-100 text-orange-700",
    author: "Bilal Prathap",
    authorRole: "Product Manager, Integrations",
    date: "Mar 18, 2026",
    readTime: "9 min read",
    image: "/screenshots/zapeire.png",
    featured: true,
    tags: ["Zapier", "Automation", "Integrations", "No-Code", "Workflow"],
    icon: Zap,
  },
  // === Pillar 1: E-Signature Legal Guide ===
  {
    id: 21,
    slug: "e-signature-legal-guide-complete",
    title: "The Complete Guide to E-Signature Legality (ESIGN, eIDAS, and Global Standards 2026)",
    excerpt: "Comprehensive guide to e-signature legal validity across jurisdictions — ESIGN Act, eIDAS, UETA, state RON laws, and international standards for legally binding electronic signatures.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=800&q=80",
    featured: true,
    tags: ["E-Signature", "Legal", "Compliance", "ESIGN Act", "eIDAS", "UETA"],
    icon: Shield,
  },
  {
    id: 22,
    slug: "esign-act-compliance-2026",
    title: "ESIGN Act Compliance: What Every Business Needs to Know in 2026",
    excerpt: "Complete guide to ESIGN Act compliance for electronic signatures. Learn the 7 key requirements, consumer consent rules, and how to ensure legally binding e-signatures under federal law.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    featured: false,
    tags: ["ESIGN Act", "Compliance", "E-Signature", "Consumer Consent", "US Law"],
    icon: Shield,
  },
  {
    id: 23,
    slug: "eidas-regulation-explained",
    title: "eIDAS Regulation Explained: E-Signature Validity in the EU and What eIDAS 2.0 Changes",
    excerpt: "Complete explanation of the eIDAS regulation for electronic signatures in the EU. Three-tier classification, qualified trust services, and eIDAS 2.0 updates for 2026.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    featured: false,
    tags: ["eIDAS", "EU Law", "E-Signature", "eIDAS 2.0", "Compliance"],
    icon: Shield,
  },
  {
    id: 24,
    slug: "remote-online-notarization-state-laws",
    title: "State-by-State Guide to Remote Online Notarization Laws in 2026",
    excerpt: "Complete state-by-state guide to Remote Online Notarization (RON) laws in the US. Which states allow RON, requirements for notaries and signers, and how to stay compliant across state lines.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
    featured: false,
    tags: ["RON", "Notarization", "State Laws", "Compliance", "Remote Notary"],
    icon: Shield,
  },
  {
    id: 25,
    slug: "e-signatures-hold-up-in-court",
    title: "How to Ensure Your E-Signatures Hold Up in Court: Best Practices and Legal Safeguards",
    excerpt: "Learn how to ensure your electronic signatures are legally defensible in court. Best practices for audit trails, identity verification, consent management, and tamper evidence.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    featured: false,
    tags: ["E-Signature", "Legal", "Court", "Audit Trail", "Compliance"],
    icon: Shield,
  },
  {
    id: 26,
    slug: "international-e-signature-laws",
    title: "International E-Signature Laws: A Cross-Border Compliance Guide for Global Business",
    excerpt: "Navigate cross-border e-signature compliance across 20+ countries. ESIGN, eIDAS, APEC frameworks, and country-specific laws for international electronic signatures.",
    category: "Compliance",
    categoryColor: "bg-green-100 text-green-700",
    author: "Space Sign Legal Team",
    authorRole: "Legal & Compliance",
    date: "July 27, 2026",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459b5fe1?w=800&q=80",
    featured: false,
    tags: ["International", "Cross-Border", "Compliance", "Global", "E-Signature"],
    icon: Shield,
  },
  // === Pillar 2: AI Contract Analysis Comparison ===
  {
    id: 27,
    slug: "ai-contract-analysis-comparison-2026",
    title: "AI Contract Analysis Software: The Ultimate 2026 Comparison Guide",
    excerpt: "Complete comparison of AI contract analysis platforms in 2026. Side-by-side feature comparison, pricing, accuracy benchmarks, and how to choose the right AI contract review tool.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 27, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    featured: true,
    tags: ["AI Contract Analysis", "Comparison", "Contract Review", "Legal Tech", "Document Intelligence"],
    icon: Cpu,
  },
  {
    id: 28,
    slug: "ai-contract-analysis-reduces-review-time",
    title: "How AI Contract Analysis Reduces Legal Review Time by 80%",
    excerpt: "Real data on how AI contract analysis cuts legal review time by 60-80%. Before and after metrics, use cases, and implementation strategies for legal teams of any size.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 27, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80",
    featured: false,
    tags: ["AI Contract Analysis", "Legal Review", "Productivity", "ROI", "Automation"],
    icon: Cpu,
  },
  {
    id: 29,
    slug: "ai-vs-human-contract-review",
    title: "AI vs Human Contract Review: Accuracy, Speed, and Cost Compared",
    excerpt: "Side-by-side comparison of AI versus human contract review across accuracy, speed, cost, consistency, and scalability. When to use AI, when to use humans, and how they work best together.",
    category: "Comparison",
    categoryColor: "bg-orange-100 text-orange-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 27, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
    featured: false,
    tags: ["AI vs Human", "Contract Review", "Legal Tech", "AI Accuracy", "Automation"],
    icon: TrendingUp,
  },
  {
    id: 30,
    slug: "top-ai-contract-analysis-features",
    title: "Top 10 AI Contract Analysis Features to Look For in 2026",
    excerpt: "The 10 essential AI contract analysis features every legal team needs in 2026. From clause extraction to predictive risk scoring, learn what separates best-in-class platforms.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    featured: false,
    tags: ["AI Features", "Contract Analysis", "Document Intelligence", "Legal AI", "Productivity"],
    icon: Cpu,
  },
  {
    id: 31,
    slug: "automated-clause-extraction-guide",
    title: "Automated Clause Extraction: How AI Reads Your Contracts and What It Finds",
    excerpt: "Deep dive into how AI clause extraction works. NLP models, clause taxonomies, confidence scoring, and how to implement automated clause extraction in your legal workflow.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800&q=80",
    featured: false,
    tags: ["Clause Extraction", "AI Contract Analysis", "NLP", "Legal AI", "Automation"],
    icon: Cpu,
  },
  {
    id: 32,
    slug: "ai-contract-analysis-small-business-vs-enterprise",
    title: "AI Contract Analysis for Small Businesses vs Enterprise: What's the Difference?",
    excerpt: "Compare AI contract analysis needs for small businesses vs enterprises. Features, pricing, scalability, and implementation strategies for organizations of every size.",
    category: "AI & Technology",
    categoryColor: "bg-purple-100 text-purple-700",
    author: "Space Sign Editorial Team",
    authorRole: "Product & Technology",
    date: "July 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1553729459-afe8f2e2e65a?w=800&q=80",
    featured: false,
    tags: ["Small Business", "Enterprise", "AI Contract Analysis", "Legal AI", "Pricing"],
    icon: Cpu,
  },
  // === Pillar 3: E-Signature for Regulated Industries ===
  {
    id: 33,
    slug: "e-signature-regulated-industries-guide",
    title: "E-Signature Compliance for Regulated Industries: Healthcare, Finance, Legal & Government",
    excerpt: "Comprehensive guide to e-signature compliance in regulated industries. HIPAA for healthcare, SEC/FINRA for finance, ethics rules for legal, and FAR/DFARS for government contracts.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "13 min read",
    image: "https://images.unsplash.com/photo-1434626881859-194d67b2b95f?w=800&q=80",
    featured: true,
    tags: ["Regulated Industries", "Compliance", "Healthcare", "Financial Services", "Legal", "Government"],
    icon: Building2,
  },
  {
    id: 34,
    slug: "hipaa-compliant-e-signatures-healthcare",
    title: "HIPAA-Compliant E-Signatures for Healthcare: A Complete Compliance Guide",
    excerpt: "Complete guide to HIPAA-compliant e-signatures for healthcare organizations. BAA requirements, technical safeguards, patient consent, and implementation best practices.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    featured: false,
    tags: ["HIPAA", "Healthcare", "Compliance", "BAA", "E-Signature"],
    icon: Building2,
  },
  {
    id: 35,
    slug: "e-signatures-financial-services-compliance",
    title: "E-Signatures in Financial Services: SEC, FINRA, and SOX Compliance Guide",
    excerpt: "Complete guide to e-signature compliance for financial services. SEC Rule 17a-4, FINRA recordkeeping, SOX internal controls, and GLBA privacy requirements explained.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    featured: false,
    tags: ["Financial Services", "SEC", "FINRA", "SOX", "Compliance"],
    icon: Building2,
  },
  {
    id: 36,
    slug: "legal-industry-e-signature-guide",
    title: "Legal Industry Guide to E-Signatures: Ethics, eFiling, and Client Consent",
    excerpt: "Complete guide for law firms adopting e-signatures. ABA ethics rules, state bar requirements, client consent standards, eFiling rules, and document retention for legal practices.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    featured: false,
    tags: ["Legal", "Law Firm", "ABA Ethics", "eFiling", "Client Consent"],
    icon: Building2,
  },
  {
    id: 37,
    slug: "government-contract-e-signatures",
    title: "Government Contract E-Signatures: FAR, DFARS, and Federal Compliance",
    excerpt: "Guide to e-signatures for government contractors. FAR Part 4 electronic signature rules, DFARS requirements, NIST 800-171 compliance, and GSA Schedule documentation.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    featured: false,
    tags: ["Government", "FAR", "DFARS", "NIST 800-171", "Government Contracts"],
    icon: Building2,
  },
  {
    id: 38,
    slug: "e-signatures-education-ferpa",
    title: "E-Signatures in Education: FERPA Compliance and Digital Admissions",
    excerpt: "Guide to e-signatures for educational institutions. FERPA compliance, digital admissions, enrollment agreements, consent forms, and best practices for K-12 and higher education.",
    category: "Industry",
    categoryColor: "bg-pink-100 text-pink-700",
    author: "Space Sign Editorial Team",
    authorRole: "Industry Compliance",
    date: "July 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    featured: false,
    tags: ["Education", "FERPA", "Student Records", "Admissions", "Higher Education"],
    icon: Building2,
  },
];

const categories = [
  { name: "All Posts", icon: BookOpen, count: blogPosts.length },
  {
    name: "AI & Technology",
    icon: Zap,
    count: blogPosts.filter((p) => p.category === "AI & Technology").length,
  },
  {
    name: "Security",
    icon: Shield,
    count: blogPosts.filter((p) => p.category === "Security").length,
  },
  {
    name: "Compliance",
    icon: Scale,
    count: blogPosts.filter((p) => p.category === "Compliance").length,
  },
  {
    name: "Developer",
    icon: Code,
    count: blogPosts.filter((p) => p.category === "Developer").length,
  },
  {
    name: "Industry",
    icon: Building2,
    count: blogPosts.filter((p) => p.category === "Industry").length,
  },
  {
    name: "Tutorials",
    icon: BookOpen,
    count: blogPosts.filter((p) => p.category === "Tutorials").length,
  },
  {
    name: "Comparison",
    icon: TrendingUp,
    count: blogPosts.filter((p) => p.category === "Comparison").length,
  },
  {
    name: "Integrations",
    icon: Workflow,
    count: blogPosts.filter((p) => p.category === "Integrations").length,
  },
];

export default function BlogListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Posts");

  const featuredPosts = blogPosts.filter((post) => post.featured);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "All Posts" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 py-20 lg:py-28">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
              <BookOpen className="h-4 w-4" />
              <span>Space Sign Blog</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              E-Signature Insights & Best Practices SpaceSign
              {/* <br />
              <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                Modern Document Workflows
              </span> */}
            </h1>

            <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-10">
              Expert guides on e-signatures, AI document analysis, compliance,
              and building secure agreement workflows. Learn from industry
              leaders.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles, topics, or tags..."
                  aria-label="Search articles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category.name
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700"
                }`}
              >
                <category.icon className="h-4 w-4" />
                {category.name}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    selectedCategory === category.name
                      ? "bg-white/20"
                      : "bg-gray-200"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === "All Posts" && searchQuery === "" && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                Featured Articles
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Featured Post */}
              <div className="lg:col-span-2">
                <Link
                  href={`/blog/${featuredPosts[0]?.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[16/9] shadow-xl">
                    {/* Background Image */}
                    <img
                      src={featuredPosts[0]?.image}
                      alt={featuredPosts[0]?.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10"></div>

                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${featuredPosts[0]?.categoryColor} mb-4`}
                      >
                        {featuredPosts[0]?.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors">
                        {featuredPosts[0]?.title}
                      </h2>
                      <p className="text-gray-300 mb-4 line-clamp-2">
                        {featuredPosts[0]?.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {featuredPosts[0]?.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredPosts[0]?.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Side Featured Posts */}
              <div className="space-y-6">
                {featuredPosts.slice(1, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group block"
                  >
                    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                      {/* Post Image */}
                      <div className="relative h-32 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      </div>
                      <div className="p-5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${post.categoryColor} mb-3`}
                        >
                          {post.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === "All Posts"
                ? "Latest Articles"
                : selectedCategory}
              <span className="text-gray-500 font-normal text-lg ml-2">
                ({filteredPosts.length})
              </span>
            </h2>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                    {/* Post Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${post.categoryColor} backdrop-blur-sm`}
                      >
                        {post.category}
                      </span>
                      {/* Icon overlay */}
                      <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {post.icon && (
                          <post.icon className="h-5 w-5 text-purple-600" />
                        )}
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs"
                          >
                            <Tag className="h-3 w-3" />
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Meta */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {post.author}
                            </p>
                            <p className="text-xs text-gray-500">
                              {post.authorRole}
                            </p>
                          </div>
                        </div>
                        <div className="text-right text-xs text-gray-500">
                          <p>{post.date}</p>
                          <p>{post.readTime}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No articles found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filter to find what you&apos;re looking
                for.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Posts");
                }}
                className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-200 mb-6">
            <Zap className="h-4 w-4" />
            <span>Stay Updated</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get the Latest E-Signature Insights
          </h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            Join 10,000+ professionals receiving weekly tips on document
            automation, compliance updates, and AI-powered workflow strategies.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 px-6 py-4 rounded-full bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Subscribe
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          <p className="text-sm text-purple-300 mt-4">
            No spam, unsubscribe anytime. Read our{" "}
            <Link
              href="/termspolicy/privacypolicy"
              className="underline hover:text-white"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Popular Topics
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "E-Signature",
              "AI Document Analysis",
              "Cloud Security",
              "Compliance",
              "API Integration",
              "HIPAA",
              "eIDAS",
              "DocuSign Alternative",
              "Enterprise Security",
              "Security",
              "Templates",
              "Automation",
              "Construction",
              "Real Estate",
              "Healthcare",
              "Legal Tech",
              "Change Orders",
            ].map((topic) => (
              <button
                key={topic}
                onClick={() => setSearchQuery(topic)}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-all duration-300 shadow-sm"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
