# Space-Sign Content Plan

**Site:** https://space-sign.ai/  
**Prepared:** 2026-11-29  
**Status:** Preliminary strategy, pending full sitemap, product, legal, security, and pricing audit.  
**Shared method:** [Content strategy framework](CONTENT_STRATEGY_FRAMEWORK.md) · [Plan index](MULTI_SITE_CONTENT_PLAN_INDEX.md)

## 1. Product and audience hypothesis

Space-Sign positions itself as an electronic signature and agreement automation product combining e-signing with AI-assisted contract analysis, clause extraction, document Q&A, and repository search. Public content targets legal, sales, operations, and enterprise users, and describes cloud and self-hosted options, integrations, templates, comparison/alternative pages, security/trust resources, notary content, and an open-source codebase. Confirm which features are live, supported file formats, deployment models, plan availability, and legal jurisdictions before expanding claims.

## 2. Initial page-depth sample

Measured 2026-11-29 from visible browser body text, excluding header, footer, navigation, scripts, and cookie elements. Five purposively selected URLs; **not a site-wide average**.

| Page type / URL | Visible words |
|---|---:|
| Homepage `/` | 1,494 |
| E-signature product `/electronic-signature-software` | 944 |
| AI feature `/ai-contract-analysis` | 435 |
| Notary page `/online-notary-services` | 766 |
| Comparison hub `/compare` | 738 |
| **Sample mean / median** | **875 / 766** |

All sampled URLs had one H1. The homepage is already substantial; the AI contract analysis feature is shortest, while the e-signature page is close to 1,000 words. Prioritize a verified explanation of the AI review workflow, evidence, limitations, and human review, plus a clear notary scope. Do not inflate word counts where the page fully answers its intent.

## Mandatory local implementation instructions

When this plan is used with the Space-Sign website repository, the implementing AI must follow [Phase 9.5 of the framework](CONTENT_STRATEGY_FRAMEWORK.md#95-local-repository-implementation-protocol-aioperator). The five measured URLs above are examples only—not the scope of the audit. Discover and account for **every** public, in-scope route from the sitemap, route files, content data, and CMS; audit every page and report totals and exclusions before deciding what to change. Then implement plan-aligned, evidence-ready actions across the complete in-scope inventory in batches; do not stop after the sampled pages.

Track e-sign, AI contract analysis, agreement automation, e-notary, integrations/deployment, templates/resources, comparisons/alternatives, pricing/demo, and trust/security pages. Treat e-signature validity and notarization as jurisdiction- and transaction-sensitive; verify claims against qualified sources. Reconcile self-hosting, open-source/license, SOC 2, encryption/zero-knowledge, data-location, integration-count, and AI-performance statements with product/security records. Keep human review boundaries clear. Preserve URLs and substantive copy by default; no merges/removals without owner approval. Update this plan with route-level status, changed files, reviewers, remaining exceptions, and verification results.

## 3. Strategy

Make the product boundary and evidence clear: electronic signature, contract lifecycle/automation, AI analysis, and notarial services may have different legal requirements and buyer intents. Separate the “can sign” workflow from “AI can assist review” and from any legally regulated remote notarization. Explain authentication, consent, signing evidence, audit trail, document retention, and export in verifiable terms. Comparisons should help buyers evaluate fit and should be fair, sourced, and dated.

## 4. Page groups and recommended content

| Group | Recommended treatment |
|---|---|
| Homepage / platform | State who it serves, document journey, supported deployment, trial/demo path, and the difference between signing and AI-assisted analysis. Link to product, trust, pricing, and resources. |
| E-sign product pages | Explain draft/upload, recipient setup, authentication, signing order, reminders, completion, audit evidence, storage/export, and supported formats. Clarify what is and is not legally guaranteed. |
| AI agreement pages | Detail document inputs, clause taxonomy, extraction/summarization, citations/highlighting, confidence/known limitations, reviewer controls, and data handling. Do not imply legal advice or autonomous approval. |
| Notary / jurisdiction pages | Specify whether the service is software, a referral, or an actual remote-notary service; identify eligible locations, identity proofing, witness/notary roles, recordkeeping, and authoritative legal sources. Obtain qualified jurisdictional review. |
| Integrations / deployment | Document API/webhook, Zapier, storage, CRM, and self-hosted capabilities with supported versions, data flow, setup, permissions, and support boundaries. |
| Trust and security | Publish scoped, current evidence for encryption, hosting, retention, access, incident handling, code/license, and certification status. Distinguish “SOC 2 ready” from audited/certified. |
| Comparison / alternatives | Compare e-sign vendors separately from CLM/contract-analysis products. Use criteria such as signing, workflow, integrations, deployment, AI review, audit evidence, pricing, and support; cite and date vendor sources. |
| Resources / templates | Provide clearly labeled contract templates/checklists with jurisdiction, author/reviewer, last-updated date, and legal-advice disclaimer where applicable. |

## 5. Priority waves

**Wave A — Claim and sitemap audit:** crawl `sitemap.xml` and child sitemaps; classify e-sign, AI contract review, e-notary, CLM, competitor, and template intents. Verify open-source license, self-hosting, SOC 2 language, encryption/zero-knowledge assertions, data locations, integration counts, and supported file types. Reconcile conflicting marketing statements before writing.

**Wave B — Trust and product clarity:** update homepage, e-sign workflow, AI review feature, security/trust, pricing, and demo/trial pages with sourced product facts, boundaries, and conversion paths.

**Wave C — AI review depth:** expand `/ai-contract-analysis` with a step-by-step, redacted sample walkthrough: document upload → clause detection → cited evidence → risk flag → human review → decision/export. State that quantitative accuracy benchmarks are not published unless that changes with verifiable evidence.

**Wave D — Legal and comparison content:** review notary pages by jurisdiction; improve comparison hub and highest-demand vendor pages from first-party sources and a transparent evaluation rubric.

**Wave E — Maintain:** review legal, security, pricing, feature, and competitor content on a defined schedule; identify an accountable reviewer for every claims-sensitive page.

## 6. Example page brief

**Page:** AI contract analysis  
**Intent:** How does Space-Sign help a reviewer find and understand key terms in an agreement?  
**Outline:** concise definition; supported file types; upload/privacy; clause extraction; cited evidence and highlights; risk flags and summaries; reviewer workflow; sample clauses and limitations; export/audit; FAQ; demo/trial CTA.  
**Evidence required:** live product walkthrough, supported clause types, AI data processing/retention, evaluation method if any, human-review controls.  
**Reviewers:** product, security/privacy, and qualified legal reviewer.

## 7. Risks and QA

- E-signature validity depends on jurisdiction, transaction type, consent, identity, and evidence. Avoid universal “legally binding everywhere” claims; cite applicable law and obtain qualified review.
- E-notary/remote notarization is jurisdiction-specific and may require licensed notaries and regulated procedures. Clearly identify actual service scope.
- Do not claim AI accuracy, predictive risk detection, legal compliance, or legal advice without substantiation; state limitations and require human review.
- Reconcile “fully self-hostable,” cloud, “zero-knowledge,” encryption, data residency, and “SOC 2 ready” wording with technical/security records.
- Verify integration counts and partner support; distinguish native, third-party, API, and roadmap integrations.
- Never use real contract or personal data in examples/screenshots without authorization; redact fully and label synthetic examples.
- Avoid mixing the Space-Sign product with unrelated “space sign” signage or generic legal-service search intent.

## 8. Success measures

Track qualified starts and completed signatures, trial activation, AI feature adoption with human-review behavior, demo conversion, workflow completion, organic visibility by e-sign vs AI analysis vs notary intent, and support issues related to compliance or data handling. Establish baseline metrics before setting targets.

## 9. Sitemap inventory note

The public `sitemap.xml` is a sitemap index pointing to `sitemap-0.xml`. This plan is based on the homepage and five sampled URLs, not a complete sitemap-level content audit. Next audit step: inventory and classify every canonical URL, then identify duplicate intent clusters and current indexation before adding pages.
