# Pillar 4 – NDA Risk Audit Tool Specification

## Overview
- **Purpose:** Deliver a 2-minute interactive experience that diagnoses NDA risk posture, reinforces Space Sign's AI authority, and generates high-intent leads for sales.
- **Personas:**
  - Legal ops managers handling NDA triage backlogs.
  - Procurement/commercial teams that need fast vendor onboarding without violating policy.
  - Compliance/GRC stakeholders seeking auditable AI recommendations.
- **Success Criteria:**
  - 40%+ completion rate from start → results screen.
  - 25% of completers request the full AI demo.
  - Adds "AI NDA risk review" keyword relevance via landing copy + FAQ schema.

## Experience Blueprint
1. **Entry Point**
   - Prominent CTA on home hero, `/request-a-demo`, `/products/e-signature`, and Pillar 3 article.
   - Anchor keyword in copy: "Run a 2-minute AI NDA risk review".
2. **Intake Step (45 seconds)**
   - Form fields (multi-select + short text):
     - Industry (options align with `/industries/*` pages).
     - Counterparty type (vendor, customer, partner, employee).
     - NDA volume per month (range slider).
     - Review model (legal only, self-serve, hybrid).
     - Clause concerns (checkbox: unilateral mutuality, export controls, data residency, IP ownership, term/termination, indemnity).
     - Tooling stack (doc editors, CLM, e-sign provider) – optional text.
   - Optional upload toggle: "Paste risky clause" (textarea limited to 1500 chars) to feed AI snippet analysis.
3. **Processing Step (~15 seconds perceived)**
   - Display progress animation referencing "Space Sign Contract Copilot".
   - Run client-side validation + call API for scoring (see Logic section).
4. **Results Step**
   - Show overall risk tier (Low / Moderate / High) with color coding.
   - Provide three insight cards:
     1. **Policy Alignment** – highlights gaps vs. best practices (e.g., unilateral NDAs for regulated industries flagged).
     2. **Workflow Exposure** – identifies manual steps causing blind signatures.
     3. **Clause Intelligence** – if user provided clause text, return top 2 AI annotations.
   - Recommendations CTA stack:
     - Primary button: "Book full AI NDA audit" → `/request-a-demo` prefilled with intake data.
     - Secondary button: "Download NDA readiness checklist" (gated PDF, optional email capture).
     - Link: "See how Space Sign automates NDA approvals" → `/products/e-signature` section.
5. **Exit & Follow-up**
   - Email summary with risk score, insights, and invite to schedule demo.
   - Optional embed of NDA checklist + Pillar 3 article link.

## Scoring & Logic
- **Inputs weighting (0–100 composite score):**
  - Industry criticality (20%) – defense, healthcare, finance default to higher risk sensitivity.
  - Volume + reviewer ratio (20%) – more than 50 NDAs per reviewer/month raises risk.
  - Clause concerns (25%) – each selected checkbox adds weighted points.
  - Workflow maturity (15%) – self-serve without audit = high risk.
  - Tooling stack (10%) – absence of AI/contract intelligence features increases score.
  - Clause analysis result (10%) – triggered only when text provided; AI model checks for prohibited phrases (e.g., unlimited liability, export violations).
- **Tier thresholds:**
  - 0–35: Low ("You can automate approvals today").
  - 36–70: Moderate ("Prioritize clause automation + approval mapping").
  - 71–100: High ("Blind signature risk detected; engage legal immediately").
- **AI clause analysis requirements:**
  - Use existing Space Sign model via `lib/apolloClient` GraphQL endpoint or new serverless function.
  - Return explanation sentences + severity tag per finding.

## Technical Notes
- **Frontend:**
  - Build as reusable React component (e.g., `components/NdaRiskAudit.tsx`).
  - Use Radix Dialog or dedicated route `/tools/nda-risk-audit` for sharing.
  - Ensure accessibility (keyboard nav, aria-live for results).
- **Backend/API:**
  - Next.js Route Handler under `/app/api/nda-risk/route.ts`.
  - Accept POST payload with intake fields; sanitize text to prevent prompt injection.
  - Invoke AI clause service + scoring function; respond with JSON {score, tier, insights[]}.
- **Data capture:**
  - Log anonymized telemetry (completion time, drop step, top clause flags) to analytics (e.g., Segment) for KPI tracking.
  - On CTA click, send enriched lead object to CRM webhook (Salesforce/HubSpot) with consent checkbox.

## SEO & Content Requirements
- Landing section must include keyword targets: `AI NDA risk review`, `2-minute NDA audit`, `contract intelligence software`.
- Add FAQ schema covering:
  - "How does an AI NDA risk review work?"
  - "Is clause text stored?" (answer: encrypted + auto-deleted after scoring).
- Internal links to Pillar 2 keyword page, Pillar 3 article, and `/industries/procurement`.

## Launch Checklist
1. Design wireframes (desktop + mobile) for intake, processing, results states.
2. Draft copy for headings, helper text, insights, CTA stack.
3. Implement frontend + API; connect to AI clause detection service.
4. QA flows (copy, scoring accuracy, email summary) across regulated industries.
5. Update sitemap + navigation to reference the tool; add announcement card in `components/SpaceSignFAQ.tsx` if needed.
6. Monitor telemetry, iterate scoring weights after first 50 runs.
