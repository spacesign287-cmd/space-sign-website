# Multi-Site Content Plan Index

Prepared 2026-11-29. These are separate, product-specific applications of [CONTENT_STRATEGY_FRAMEWORK.md](CONTENT_STRATEGY_FRAMEWORK.md). Each plan includes an initial five-URL representative visible-body word-count sample; those figures are **sample averages, not site-wide averages**. The SpaceCapture plan remains separate at [SPACECAPTURE_CONTENT_PLAN.md](SPACECAPTURE_CONTENT_PLAN.md).

## Plans

- [SpaceCapture](SPACECAPTURE_CONTENT_PLAN.md) — field inspection and construction documentation (the original site-specific application).
- [PM Space / Space AI](PMSPACE_CONTENT_PLAN.md) — construction project intelligence, BIM, planning, and project workflows.
- [Space-Sign](SPACESIGN_CONTENT_PLAN.md) — electronic signatures, agreement workflows, and AI-assisted contract review.
- [SpaceLean](SPACELEAN_CONTENT_PLAN.md) — construction planning, BIM-based sequencing, schedule risk, and crews.
- [SpaceLizit](SPACELIZIT_CONTENT_PLAN.md) — immigration/legal workflows and document automation.
- [SpaceHR](SPACEHR_CONTENT_PLAN.md) — HRMS, payroll, workforce, and jurisdiction-specific content.
- [SpaceCRM](SPACECRM_CONTENT_PLAN.md) — multichannel CRM, outreach, sales workflows, and integrations.
- [SpaceNexus](SPACENEXUS_CONTENT_PLAN.md) — virtual data rooms and transaction workflows.
- [Kindora](KINDORA_CONTENT_PLAN.md) — nonprofit operations software; separate positioning from the SpaceNexus VDR product despite sharing its domain.

## Evidence and scope

Plans are preliminary and audit-first. They use public homepage content and visible linked sections reviewed on 2026-11-29, not a complete sitemap crawl, Search Console analysis, page-by-page measurement, or product verification. They identify content directions and risk checks; they do not assert that a page is thin, a keyword is valuable, or a claim is true without that audit.

Initial browser sample (visible body word counts; five selected page types per site):

| Site | Sample mean | Sample median | Sample range |
|---|---:|---:|---:|
| PM Space / Space AI | 644 | 583 | 136–1,344 |
| Space-Sign | 875 | 766 | 435–1,494 |
| SpaceLean | 447 | 486 | 132–610 |
| SpaceLizit | 1,674 | 1,601 | 1,072–2,764 |
| SpaceHR | 1,063 | 1,096 | 374–1,906 |
| SpaceCRM | 770 | 981 | 122–1,296 |
| SpaceNexus VDR | 757 | 609 | 442–1,459 |
| Kindora | 1,038 | 1,102 | 482–1,677 |

These are **not whole-site averages**: page types were deliberately sampled, and product pages vary greatly in purpose. Counts are approximate browser-extracted visible text after removing header, footer, navigation, scripts, and cookie elements. Use each plan's page-level table to see the sampled URLs and interpret the mean in context; do not compare the sites as if the samples had identical page mixes.

**Do not copy SpaceCapture word targets verbatim.** Start by inventorying each site's URLs and page types, query/analytics data, actual product capabilities, customer evidence, and regional obligations. Then set page-specific targets based on intent and completeness. Existing URLs and copy should be preserved by default; additions, consolidation, redirects, or removals require a site-owner decision after the audit.

## Shared execution sequence

### How to use these plans from a local website checkout

Copy the chosen site-specific plan **and** `CONTENT_STRATEGY_FRAMEWORK.md` into the target repository (or make both available to the coding agent). Start the agent with that repository as its workspace and ask it to execute the plan, not merely summarize it. The plan's **Mandatory local implementation instructions** section requires full route discovery, per-page audit, implementation across all in-scope URLs, and verification. It is designed to use the local source/routes and rendered site, not rely on the preliminary five-page web sample. If the framework file is missing, provide it before execution because it contains the shared inventory, measurement, implementation, and QA protocol.

The agent must preserve unrelated working-tree changes and must not commit, push, publish, or modify live services unless separately asked. Existing content and URLs are preserved by default; page removal, redirects, noindex, merges, and substantive rewrites require owner approval. Routine additive actions explicitly described in a plan should be implemented without pausing for per-page approval, provided all facts are evidence-backed. Do not claim complete page coverage unless the route tracker accounts for all discovered routes and recorded exclusions.

1. Confirm product scope, buyer, conversion, markets, evidence, and prohibited claims with the site owner.
2. Inventory canonical URLs and classify them by page type; capture title, H1/H2, visible copy, schema, internal links, indexation, and performance.
3. Create an intent-owner map. Flag near-duplicate pages for review; do not generate more pages simply to target wording variants.
4. Check every product capability, number, certification, customer story, competitor statement, and compliance assertion against a reliable source.
5. Prioritize a small set of high-intent pages and add useful workflow detail, examples, comparison criteria, FAQs, and related links.
6. Validate copy with product and domain reviewers, then test technical SEO, accessibility, structured data, and conversions.
7. Measure organic visibility and qualified conversions by page cluster after publication; refresh based on evidence.

## Shared content quality gates

- One primary intent and one clear next step per page.
- Concrete product workflows, constraints, supported inputs/outputs, and availability—not generic benefit padding.
- Clearly label hypothetical examples; never imply they are customer outcomes.
- Cite claim sources and add review date/owner to claims-sensitive pages.
- Avoid publishing jurisdictional advice, competitor comparisons, or security assurances without qualified review.
- FAQs must be genuinely useful and visibly present; add structured data only when eligible and aligned with visible content.
- Keep internal links contextual and maintainable; avoid footer-only discoverability and mass-generated thin pages.
- Use the framework's measurement and QA procedure, but set content length from task completeness rather than a universal word quota.
