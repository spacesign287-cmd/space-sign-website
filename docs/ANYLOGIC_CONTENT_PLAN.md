# AnyLogic Content Plan

**Site:** https://www.anylogic.com/  
**Prepared:** 2026-12-01  
**Status:** Preliminary strategy based on public sitemaps and sampled pages. Not a full Search Console, analytics, product, security, or legal audit.  
**Shared method:** [Content strategy framework](CONTENT_STRATEGY_FRAMEWORK.md) · [Plan index](MULTI_SITE_CONTENT_PLAN_INDEX.md)

> Note: AnyLogic is the reference benchmark used in [Appendix B](CONTENT_STRATEGY_FRAMEWORK.md#appendix-b--reference-benchmark-data) of the framework. This plan reverses that lens and applies the same method to improve AnyLogic's own content. It does not assume the benchmark sample is a site-wide average.

## 1. Product and audience hypothesis

AnyLogic sells general-purpose simulation modeling software for business, plus a cloud execution platform (AnyLogic Cloud), a supply-chain product (anyLogistix, on a separate domain), and an ecosystem of industry libraries, AI connectors, and digital-twin tooling. Public content targets operations researchers, simulation analysts, engineers, consultants, and managers across supply chain, manufacturing, transportation, healthcare, defense, and public-sector teams, with a separate track for academia.

The site is large and mature: 1,900+ sitemap entries, a 575-post blog, 524 academic articles, ~200 case studies, ~125 videos, 8 white papers, 15 books, 16 industry pages, and a product/feature section. The core commercial journey is **Try for free → download or AnyLogic Online → quote/purchase**, with white papers, case studies, and webinars as lead capture.

Key content tension to resolve: the product is technically deep, but many commercial pages mix definition, proof, and conversion without a clear boundary between **learning**, **evaluating**, and **buying**. The strongest assets (named-client case studies with quantified results, video testimonials, and a genuinely differentiated multimethod story) are under-leveraged on comparison and trust pages.

## 2. Initial page-depth sample

Approximate visible main-body word counts, rendered 2026-12-01, excluding header, footer, navigation, cookie UI, and scripts. Counts are hand-verified from rendered body text to roughly ±10%; they are a **five-URL sample, not a site-wide average**. The framework's larger 2026-11-28 benchmark (~65 pages) is shown alongside for corroboration.

| Page type / URL | Visible words (approx.) | Framework benchmark |
|---|---:|---:|
| Homepage `/` | ~2,400 | ~2,700 |
| Industry `/supply-chains/` | ~1,250 | industry avg ~1,250 (914–1,740) |
| Feature `/features/digital-twin/` | ~1,150 | feature avg ~1,100 (840–1,350) |
| Method `/use-of-simulation/discrete-event-simulation/` | ~650 | method avg ~655 (590–750) |
| Case study `/resources/case-studies/microsoft-end-to-end-supply-chain-management-solution-design-testing-and-implementation/` | ~1,400 | case study avg ~1,550 (1,300–1,775) |
| **Sample mean / median** | **~1,370 / ~1,250** | — |

All sampled pages had one H1 and clean question-style headings on the method and FAQ blocks. The homepage is substantial and testimonial-heavy. Industry pages follow a consistent, evidence-rich template. The main depth gap is not length but **decision support**: comparison, pricing clarity, security/trust, and role-specific guidance are thin relative to the product's claims.

## Mandatory local implementation instructions

When this plan is used with the AnyLogic website repository or CMS (the public site is Bitrix-based, with a sitemap index and per-section child sitemaps), the implementing AI must follow [Phase 9.5 of the framework](CONTENT_STRATEGY_FRAMEWORK.md#95-local-repository-implementation-protocol-aioperator). The sampled URLs above are examples only — not the scope of the audit. Discover and account for **every** public, in-scope route from the sitemap index, route/CMS data, navigation, and internal links; audit every page and report totals and exclusions before deciding what to change. Then implement plan-aligned, evidence-ready actions across the complete in-scope inventory in batches; do not stop after the sampled pages.

Track industries, product/features, libraries, AI connectors, method/education, case studies, blog, academic articles, white papers, books, videos, training/events, conference archive, clients, partners, purchase/download, and company/trust pages. Reconcile "leading", "only", "40% of Fortune 100", "only simulation vendor with a fully functional Cloud", performance, certification, and integration-count claims with product and legal records. Preserve URLs and substantive copy by default; no merges, removals, redirects, or noindex actions without owner approval. Update this plan with route-level status, changed files, reviewers, remaining exceptions, and verification results.

## 3. Strategy

Make the site easier to navigate by buyer question, not only by product feature:

1. **Separate the three reader jobs** — learn the method, evaluate the product, run the model. Definitional content (`use-of-simulation/*`, glossary terms) should teach; feature pages should prove capability; resources and case studies should show outcomes.
2. **Turn the strongest evidence into decision tools.** Named-client case studies with quantified results (Microsoft, Intel, Siemens, Amazon, DHL, BMW, GSK, Petronas) are the site's biggest asset. Standardize a results/method label on every proof page and surface 1–3 relevant cases on each industry and feature page.
3. **Close the evaluation gap.** Add owned comparison/alternatives content, a public pricing/edition explainer, and a security/trust page. These are standard B2B-software buying questions and are currently absent or fragmented.
4. **Keep the multimethod story consistent and substantiated.** "Only platform that supports all three methods" is a strong, repeated claim; make it verifiable (method definitions, limits, version/date) and avoid unsupported superlatives elsewhere.
5. **Consolidate legacy and duplicate surfaces.** Old training events, conference archives, and duplicated library routes inflate the crawl and dilute authority. Propose consolidation/redirects to the owner; do not delete unilaterally.

## 4. Page groups and recommended content

| Group | Observed state | Recommended treatment |
|---|---|---|
| Homepage / platform | Strong: hero, 16-industry grid, 6 benefits, 7-tab differentiator block, 14 testimonials, FAQ, G2 badges, Schema.org `SoftwareApplication`/`Organization`. | Keep the proof. Add a short "who it is for" role split (analyst / engineer / manager / academic), a one-line signing-to-simulation-style "what you can decide" outcome, and a clear primary CTA distinction between AnyLogic Online and desktop download. |
| Industry pages (16, root-level) | Consistent template: intro, use cases, anyLogistix cross-sell, 4–8 case cards, example cloud models, testimonials, industry grid, CTA. ~1,250 words avg. | Standardize an "example workflow" block with inputs → model → decision, add 3–5 curated proof links, and add 4–6 segment FAQs. Preserve the template; differentiate by content, not layout. |
| Feature pages | `/features/` hub plus libraries, online simulation, AI, digital twin, integration, enterprise, simulation vs. emulation, Omniverse, timeline. Varying depth; several claims repeated verbatim. | Give each feature a fixed template: outcome H1, capability walk-through, inputs/outputs, deployment/edition availability, 2–4 industry links, 1–2 proof links, limitations, FAQ, demo CTA. |
| Libraries | `/features/libraries/*` and `/resources/libraries/*` largely overlap. | Resolve duplicate intent: keep one canonical owner per library, cross-link the other, and add supported-object lists, version, and example models. |
| AI connectors (9 sub-features) | Alpyne, H2O.ai, Bonsai, ML testbed, ONNX Helper, Pathmind, Pypeline, RL, synthetic data; ~740 words avg (framework B.1). | Add a consistent connector template: what it does, prerequisites, supported versions, local vs cloud, data flow, limitations, worked setup, and a "when not to use" note. Mark third-party tools clearly (H2O.ai, Bonsai, Pathmind). |
| Method / education | `/use-of-simulation/` hub + 4 method pages; hub has 5 FAQs and one worked bank example. | Add a glossary layer and a decision guide ("which method for which question"), keep the bank example, and link each method to 2–3 industry pages and a starter tutorial. |
| Case studies (~200) | Strong named-client stories with results; some long, some thin; inconsistent result labeling. | Standardize: who, problem, solution, measured results, method/assay date, developer/partner credit, similar cases, brochure CTA. Label all figures with source and date. |
| Blog (575) | Active 2026 output, named authors, good topic H2s on recent posts; older posts often have a single "Related posts" H2 (framework B.4). | Refresh the top 20 evergreen posts, add outlines/FAQs to legacy high-traffic posts, and add an "updated" date and author bio. Do not mass-rewrite. |
| Academic articles (524) | Large, lightly curated archive. | Add topic/industry filters, a short abstract standard, and a "how to cite" block. Keep separate from commercial blog intent. |
| White papers / books / videos | 8 white papers, 15 books, ~125 videos; gated downloads. | Add a comparison table of white papers, estimated read time, and a related-product link. Ensure gated forms state data use and privacy. |
| Training / events | ~110 event pages, many for past 2017–2020 events; duplicates in sitemap. | Consolidate past events into a single archive page (owner decision), keep upcoming events live, and add an ICS/calendar and region filter. |
| Conference archive | `/resources/conference/alc-*`, plus root `/alc-2021/`, `/alc-2025/`, `/wsc2024/`. | Propose one canonical conference hub with year tabs; 301 the duplicate roots after approval. |
| Clients / partners | ~200 client logo/testimonial pages; partnership pages with repeated URLs in sitemap. | Add industry and region filters, keep testimonial depth, and fix sitemap duplication (do not change URLs). |
| Purchase / pricing | Geo-gated quote form; editions PLE, University, Professional, Cloud Lite/Pro/Enterprise; no public price. | Publish a plain-language edition explainer with who each fits, what is included, deployment limits, and "get a quote" per edition. Add machine-readable `pricing.md`. |
| Trust / security | No visible security/trust page in navigation for cloud data handling. | Publish scoped security facts (hosting, encryption, access, retention, SSO, incident contact) only after security review; link from purchase and cloud pages. |
| Comparison / alternatives | Only a 2017 INFORMS/ORMS Today comparison white paper; no owned vs/alternatives pages. | Build fair, dated, sourced comparison pages for Arena, Simul8, FlexSim, and other relevant tools, using a transparent rubric. Verify every competitor claim. |

## 5. Priority waves

**Wave A — Claim and sitemap audit.** Crawl the sitemap index and all nine child sitemaps; reconcile duplicates (notably repeated `/company/clients/` and `/company/partnership/` entries). Classify every URL by type. Verify "leading", "only", "40% of Fortune 100", cloud, AI, integration-count, and version claims against product/legal records. Record exclusions (help subdomain, forms, 404 pages, `/demo/`, `/forum/`, `/builds/`, `/files/`).

**Wave B — Trust and product clarity.** Update homepage, features hub, digital-twin, AI, cloud/online-simulation, purchase/editions, and add a security/trust page. Make the AnyLogic Online vs desktop distinction explicit and keep CTAs consistent.

**Wave C — Evidence depth.** Standardize case-study result labels and add 3–5 curated case links plus a worked workflow to each of the 16 industry pages. Expand the shortest AI connector pages and the feature hub to the feature template.

**Wave D — Evaluation and comparison.** Add owned comparison/alternatives pages and a public edition/pricing explainer with machine-readable output. Add a glossary and "which method" decision guide under `/use-of-simulation/`.

**Wave E — Maintain.** Consolidate legacy event/conference/library duplicates with owner approval. Set a refresh cadence for claims-sensitive pages and assign a reviewer per page group.

## 6. Example page brief

**Page:** `/features/artificial-intelligence/` (AI and simulation hub)  
**Intent:** How does AnyLogic help an AI/ML team train, test, or embed models using simulation?  
**Reader and stage:** ML engineer, simulation analyst, or technical manager; comparing and evaluating.  
**Outline:** 40–60 word definition; the three jobs (RL training, ML testbed, synthetic data); supported connectors with prerequisites and versions; local vs AnyLogic Cloud data flow; a redacted step-by-step example (environment → connector → train/test → export); limitations and when not to use simulation; third-party attribution; FAQ; demo/white-paper CTA.  
**Evidence required:** connector versions and support status, cloud execution limits, data-handling/privacy statement, one reproducible example or notebook reference, third-party tool terms.  
**Reviewers:** product/AI engineering, security/privacy, and an editor for claim consistency.  
**Word target:** 1,200–1,600 for the hub; 700–1,000 per connector.

## 7. Intent ownership and duplicate-intent flags

Create one owner URL per intent. Flags below require review; do not merge automatically.

| Intent | Owner URL | Supporting URLs | Action if duplicate |
|---|---|---|---|
| What is simulation / why simulate | `/use-of-simulation/` | 4 method pages, glossary (to add) | Differentiate hub vs method pages |
| Discrete-event simulation | `/use-of-simulation/discrete-event-simulation/` | `/features/libraries/process-modeling-library/` | Keep method educational; library page product-focused |
| Agent-based modeling | `/use-of-simulation/agent-based-modeling/` | AI/RL pages | Differentiate method vs AI application |
| System dynamics | `/use-of-simulation/system-dynamics/` | — | — |
| Multimethod modeling | `/use-of-simulation/multimethod-modeling/` | `/multimethod-modeling/` (legacy root) | Flag duplicate; choose one canonical |
| Digital twin | `/features/digital-twin/` | white paper, blog posts | Keep feature page as owner |
| AnyLogic Online / cloud | `/features/online-simulation/` and `/features/cloud/` | `/features/enterprise-simulation/`, `/enterprise-simulation/` (legacy root) | Flag overlap; define online vs private cloud vs enterprise |
| AI connectors | `/features/artificial-intelligence/` | 9 sub-feature pages | Hub owns intent; sub-pages own connector queries |
| Libraries | `/features/libraries/*` | `/resources/libraries/*` | Flag near-duplicate; pick one canonical per library |
| Industry simulation | 16 root industry pages | matching case-study filters | Keep industry page as owner |
| Case studies | `/resources/case-studies/` | individual studies, client pages | Keep hub + detail; filter via query string |
| Comparisons | (none owned) | 2017 ORMS white paper | Create owned comparison hub |
| Pricing / editions | `/purchase/` | `/downloads/`, `/free-simulation-software/` | Add edition explainer; keep quote form |
| Security / trust | (none owned) | cloud pages | Create trust page after review |

## 8. Gap table (preliminary)

| Page type | Your pages | Your avg words | Framework target | Gap | Missing FAQ | Missing sections | Notes |
|---|---:|---:|---:|---|---|---|---|
| Homepage | 1 | ~2,400 | 1,500–2,700 | None | Present | Role split, CTA clarity | Strong proof; add role routing |
| Industry | 16 | ~1,250 | 1,000–1,700 | None | Partial | Example workflow, segment FAQ | Consistent template; deepen cases |
| Feature | 10+ | ~1,100 | 850–1,400 | Partial | Mixed | Inputs/outputs, limitations, availability | Standardize template |
| AI connector | 9 | ~740 | 850–1,400 | Yes | Mostly absent | Prereqs, versions, data flow, limits | Shortest pages; highest risk |
| Method | 4 | ~655 | 550–900 | None | Hub only | Glossary, decision guide | Add glossary layer |
| Case study | ~200 | ~1,550 | 1,200–1,800 | None | No | Method/date labels | Standardize evidence |
| Blog | 575 | ~2,100 recent / ~750 legacy | 1,300–2,500 | Legacy thin | Mixed | Outlines on legacy posts | Refresh top 20 only |
| Comparison | 0 owned | — | 1,200–1,800 | Yes | — | Rubric, table, sources | Create 3–5 pages |
| Pricing/editions | 1 form | Short | 400–900 | Yes | Partial | Edition explainer, inclusions | Add `pricing.md` |
| Trust/security | 0 dedicated | — | 400–900 | Yes | — | Hosting, encryption, retention, SSO | Security review required |

## 9. Risks and QA

- **Superlatives and scope.** "Leading", "only platform", "only simulation vendor with a fully functional Cloud", and "40% of Fortune 100" need a source, date, and definition (e.g., which Fortune 100 list, which year, which capability). Do not repeat unverified claims.
- **Feature availability.** AI connectors, Omniverse, cloud editions, and enterprise features are plan- and version-dependent. State prerequisites, supported versions, and third-party ownership.
- **Third-party tools.** H2O.ai, Microsoft Bonsai, Pathmind, ONNX, and Omniverse have their own licenses and support boundaries. Attribute and link accurately; do not imply native ownership.
- **Results claims.** Case-study figures must be tied to the client, project, method, and date. Never generalize a single project's result into a product guarantee.
- **Pricing.** Public prices are absent and quotes are geo-gated. Do not invent prices; publish edition facts and quote paths only.
- **Security and privacy.** Cloud/data-handling claims require security and legal sign-off. Distinguish marketing language from audited certifications (SOC 2, ISO, etc.) — do not claim certification without evidence.
- **Duplicates and legacy content.** Training/event, conference, client, and library URLs are duplicated or obsolete. Propose consolidation and redirects; do not delete or noindex without owner approval.
- **Localization.** Portuguese/Spanish download pages and Russian video/article pages should be inventoried and linked from language hubs; avoid mixing languages on one page.
- **Academic vs commercial intent.** Keep `/resources/articles/` (academic) distinct from `/blog/` (commercial/educational) in navigation, metadata, and CTAs.
- **Never use real client data** in screenshots or model examples without authorization; redact and label synthetic examples.

## 10. Success measures

Track free-trial and download starts, AnyLogic Online activation, quote requests, demo requests, white-paper conversions, and model-run/retention behavior. For content, track organic visibility by cluster (industry, method, feature, AI connector, case study, comparison), indexation vs. submitted URLs, share of pages meeting the template spec, and AI-citation presence on a fixed question list. Establish baselines before setting targets.

## 11. Sitemap inventory note

The public `sitemap.xml` is an index pointing to nine child sitemaps: `sitemap-files.xml`, `sitemap-iblock-5/21/24/25/28/29/30/34.xml`. Observed composition (approximate; duplicates present):

- `/blog/` — 575 URLs (sitemap-iblock-28)
- `/resources/articles/` — 524 URLs (sitemap-iblock-30)
- `/resources/case-studies/` — ~205 URLs (sitemap-iblock-24)
- `/company/clients/` — ~200 URLs (sitemap-iblock-25), with many repeated base-URL entries
- `/resources/educational-videos/` — ~125 URLs (sitemap-iblock-29)
- `/resources/training-events/` — ~110 URLs (sitemap-iblock-5), many for past events
- `/company/partnership/` — ~60 entries (sitemap-iblock-34), with repeated base-URL entries
- Root industries — 16 URLs (sitemap-iblock-21)
- Core pages, downloads, features, books, conference, libraries — remainder of `sitemap-files.xml`
- Help documentation lives on `anylogic.help`; several utility/form/demo/forum paths are intentionally disallowed in `robots.txt`

The framework's 2026-11-28 benchmark reported 1,925 sitemap URLs with `/resources/` at 54%, `/blog/` at 30%, `/company/` at 13%, `/features/` at 1%, and root industries at ~2%, maximum depth 3. This plan is based on public sitemaps plus sampled pages — not a complete page-by-page audit. Next step: inventory and classify every canonical URL, deduplicate, and check indexation before adding pages.

## 12. Implementation tracker (stub)

| URL | Type | Finding | Planned action | Evidence / reviewer | Status | Changed files |
|---|---|---|---|---|---|---|
| `/` | Home | Strong proof; CTA ambiguity (Online vs desktop) | Clarify role split and CTA routing | Product | Proposed | — |
| `/features/artificial-intelligence/` | AI hub | ~740-word sub-pages; inconsistent prerequisites | Apply connector template | AI eng + security | Proposed | — |
| `/features/libraries/*` vs `/resources/libraries/*` | Libraries | Near-duplicate intent | Choose canonical; cross-link | Product | Needs owner decision | — |
| `/purchase/` | Pricing | No public edition explainer | Add edition facts + `pricing.md` | Product/legal | Proposed | — |
| (new) `/security/` | Trust | No dedicated trust page | Draft scoped security facts | Security/legal | Needs review | — |
| (new) `/compare/` | Comparison | No owned comparisons | Build 3–5 fair, sourced pages | Editor/research | Proposed | — |
| `/resources/training-events/*` | Events | ~110 pages, many past events | Consolidate archive | Owner approval | Needs owner decision | — |

*Update this tracker with route-level status, reviewers, and verification results as work proceeds. "Complete" means all in-scope routes were accounted for, approved actions were implemented, and lint/build/link/schema checks passed — or remaining exceptions are explicitly listed.*
