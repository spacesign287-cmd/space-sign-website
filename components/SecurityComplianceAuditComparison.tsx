import Link from "next/link";
import { faqPageSchema, breadcrumbSchema, type FaqItem } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

const PAGE_URL = "https://space-sign.ai/compare/security-compliance-audit-trails";
const DATE_PUBLISHED = "2026-12-05";
const DATE_MODIFIED = "2026-12-05";

type Cell = {
  value: string;
  note?: string;
};

type ComparisonRow = {
  dimension: string;
  spacesign: Cell;
  docusign: Cell;
  adobe: Cell;
  dropbox: Cell;
  pandadoc: Cell;
};

const rows: ComparisonRow[] = [
  {
    dimension: "Core e-signature laws (ESIGN, UETA, eIDAS)",
    spacesign: { value: "Supported", note: "Designed for ESIGN, UETA, eIDAS" },
    docusign: { value: "Supported" },
    adobe: { value: "Supported" },
    dropbox: { value: "Supported" },
    pandadoc: { value: "Supported" },
  },
  {
    dimension: "SOC 2 Type II",
    spacesign: { value: "Ask vendor", note: "Current status on request" },
    docusign: { value: "Yes" },
    adobe: { value: "Yes" },
    dropbox: { value: "Yes" },
    pandadoc: { value: "Yes" },
  },
  {
    dimension: "ISO 27001",
    spacesign: { value: "Ask vendor" },
    docusign: { value: "Yes", note: "ISO 27001/27017/27018" },
    adobe: { value: "Yes", note: "ISO 27001/27017/27018" },
    dropbox: { value: "Yes" },
    pandadoc: { value: "Not listed", note: "On public security page" },
  },
  {
    dimension: "FedRAMP (US government)",
    spacesign: { value: "Not listed" },
    docusign: { value: "Yes", note: "Moderate" },
    adobe: { value: "Yes", note: "Tailored and Moderate" },
    dropbox: { value: "Not listed" },
    pandadoc: { value: "Not listed" },
  },
  {
    dimension: "HIPAA support",
    spacesign: { value: "Ask vendor", note: "Confirm BAA availability" },
    docusign: { value: "Supported" },
    adobe: { value: "HIPAA-ready" },
    dropbox: { value: "With BAA", note: "Plan and contract minimum" },
    pandadoc: { value: "With BAA" },
  },
  {
    dimension: "eIDAS qualified signatures (QES)",
    spacesign: { value: "Ask vendor" },
    docusign: { value: "Yes", note: "Via QTSP (Docusign France)" },
    adobe: { value: "Yes", note: "Via trust service providers" },
    dropbox: { value: "Yes", note: "Via eID integration" },
    pandadoc: { value: "Yes", note: "Via trust service providers" },
  },
  {
    dimension: "Tamper evidence",
    spacesign: { value: "Tamper-evident audit trail" },
    docusign: { value: "PKI tamper seal" },
    adobe: { value: "PKI-certified PDF" },
    dropbox: { value: "Tamperproof document + audit trail" },
    pandadoc: { value: "Certificate of Completion" },
  },
  {
    dimension: "Audit trail export",
    spacesign: { value: "Ask vendor" },
    docusign: { value: "Certificate of Completion" },
    adobe: { value: "Certified audit report + CSV" },
    dropbox: { value: "Audit page + GUID lookup" },
    pandadoc: { value: "Not exportable separately" },
  },
  {
    dimension: "Data residency",
    spacesign: { value: "5 regions + on-premise", note: "Saudi Arabia, UAE, US, Singapore, India" },
    docusign: { value: "Multiple regions" },
    adobe: { value: "Multiple regions; government cloud" },
    dropbox: { value: "Cloud (US/EU)" },
    pandadoc: { value: "US or EU" },
  },
  {
    dimension: "Self-hosting / on-premise",
    spacesign: { value: "Yes" },
    docusign: { value: "On-prem digital signature options" },
    adobe: { value: "No for cloud signing" },
    dropbox: { value: "No" },
    pandadoc: { value: "No" },
  },
  {
    dimension: "AI contract review included",
    spacesign: { value: "Yes" },
    docusign: { value: "Limited / add-on" },
    adobe: { value: "Limited / add-on" },
    dropbox: { value: "No" },
    pandadoc: { value: "Limited" },
  },
];

const auditTrailEvents = [
  "Who sent, viewed, signed, or declined the document",
  "The timestamp for each event, ideally from a synchronized time source",
  "Signer identity and the authentication method used (email, access code, SMS, KBA, ID verification)",
  "IP address, device, and approximate location metadata",
  "A cryptographic hash or PKI seal that reveals later tampering",
  "Retention controls and whether the trail can be exported for litigation or audit",
];

const faqs: FaqItem[] = [
  {
    question: "How do electronic signature tools compare on security, compliance, and audit trails?",
    answer:
      "Most leading electronic signature tools support the same core legal frameworks: the ESIGN Act and UETA in the United States and eIDAS in the EU. The meaningful differences are in certification depth (SOC 2 Type II, ISO 27001, FedRAMP, HIPAA), identity verification, whether the audit trail is exportable, whether final documents are tamper-sealed with PKI, and deployment flexibility such as self-hosting. DocuSign and Adobe Acrobat Sign publish the broadest certification portfolios. Dropbox Sign and PandaDoc compete on simplicity and price. SpaceSign differentiates with data residency, on-premise deployment, and AI-assisted contract review.",
  },
  {
    question: "Are electronic signatures legally binding?",
    answer:
      "Yes, in most business contexts. In the United States, the ESIGN Act and UETA give electronic signatures the same legal effect as handwritten signatures when the parties intend to sign and can access the electronic record. In the EU, eIDAS sets three levels: simple (SES), advanced (AES), and qualified (QES). A simple electronic signature is legally valid for many agreements, while a qualified electronic signature carries the same legal weight as a handwritten signature across EU member states and requires strict identity proofing.",
  },
  {
    question: "Which e-signature tool has the strongest compliance certifications?",
    answer:
      "As of December 2026, DocuSign and Adobe Acrobat Sign publish the broadest certification portfolios in this comparison. Both list SOC 1 and SOC 2 Type II, ISO 27001, ISO 27017, ISO 27018, and FedRAMP authorization, plus eIDAS qualified trust services. Dropbox Sign lists SOC 2 Type II, ISO 27001, and HIPAA support with a BAA. PandaDoc lists SOC 2 Type II, HIPAA with a BAA, eIDAS, GDPR, and 21 CFR Part 11. Always confirm the current certificate and audit period on the vendor's own trust page before relying on it.",
  },
  {
    question: "What should an e-signature audit trail include?",
    answer:
      "A defensible audit trail should record who sent, viewed, signed, or declined the document; a timestamp for each event; signer identity and the authentication method used; IP address, device, and approximate location metadata; and a cryptographic hash or PKI seal that reveals later tampering. It should also support retention controls and export in a format an auditor or court can read. Ask vendors whether the trail is exportable, whether it is embedded in the signed PDF, and whether the final document carries a tamper-evident certificate.",
  },
  {
    question: "Does SOC 2 or ISO 27001 make an e-signature tool compliant?",
    answer:
      "No. SOC 2 and ISO 27001 are evidence that a vendor has controls for security and availability; they do not make your organization compliant with HIPAA, eIDAS, or the ESIGN Act. Compliance is shared: the vendor secures the platform, and you configure identity verification, retention, access controls, and business associate agreements correctly. Use certifications to evaluate vendor risk, then confirm the specific regulatory requirements for your industry and jurisdiction.",
  },
  {
    question: "Which e-signature tools support HIPAA?",
    answer:
      "DocuSign lists HIPAA support, Adobe describes Acrobat Sign as HIPAA-ready, and Dropbox Sign and PandaDoc support HIPAA with a signed Business Associate Agreement. The BAA and the plan tier matter: Dropbox Sign, for example, requires an annual Standard or Premium plan and a minimum contract value. SpaceSign publishes HIPAA-oriented workflows but asks customers to confirm current certification and BAA availability directly. Never send protected health information without a signed BAA.",
  },
  {
    question: "Can I self-host an electronic signature platform?",
    answer:
      "Self-hosting is uncommon among mainstream e-signature vendors. SpaceSign publishes on-premise deployment and data residency in Saudi Arabia, UAE, the United States, Singapore, and India. DocuSign offers on-premises digital-signature options for some deployments, while Adobe, Dropbox Sign, and PandaDoc primarily run cloud signing services. Self-hosting can help with data sovereignty, but you take on more responsibility for patching, backups, and availability.",
  },
  {
    question: "How does SpaceSign compare on security, compliance, and audit trails?",
    answer:
      "SpaceSign is designed for ESIGN, UETA, and eIDAS workflows, publishes an audit trail that records sent, viewed, signed, and completed events, and offers data residency and on-premise deployment for data-sovereignty requirements. Because certification and audit-trail details are still being finalized on the public site, buyers should confirm current SOC 2, ISO 27001, HIPAA, and audit-export status with the SpaceSign team before procurement. The comparison table on this page separates published claims from items that require vendor confirmation.",
  },
];

const sources = [
  {
    label: "DocuSign Trust Center: certifications",
    href: "https://www.docusign.com/trust/compliance/certifications",
  },
  {
    label: "DocuSign eSignature features: audit trail and certificate of completion",
    href: "https://www.docusign.com/products/electronic-signature/features",
  },
  {
    label: "Adobe Trust Center: compliance list",
    href: "https://www.adobe.com/trust/compliance/compliance-list.html",
  },
  {
    label: "Adobe Acrobat Sign security overview",
    href: "https://business.adobe.com/assets/pdfs/products/sign-solutions/acrobat-sign-security-overview.pdf",
  },
  {
    label: "Dropbox Sign features: audit trail and certifications",
    href: "https://sign.dropbox.com/features",
  },
  {
    label: "Dropbox Sign HIPAA compliance",
    href: "https://help.dropbox.com/security/dropbox-sign-hipaa-compliance",
  },
  {
    label: "PandaDoc security",
    href: "https://www.pandadoc.com/security/",
  },
  {
    label: "PandaDoc audit trails",
    href: "https://www.pandadoc.com/features/audit-trail/",
  },
  {
    label: "SpaceSign security",
    href: "https://space-sign.ai/security",
  },
  {
    label: "SpaceSign compliance",
    href: "https://space-sign.ai/compliance",
  },
];

function CellValue({ cell }: { cell: Cell }) {
  return (
    <span className="block">
      <span
        className={
          cell.value === "Yes" || cell.value === "Supported"
            ? "font-semibold text-emerald-700 dark:text-emerald-400"
            : cell.value === "No" || cell.value === "Not listed" || cell.value === "Not exportable separately"
              ? "font-medium text-gray-500 dark:text-gray-400"
              : "font-semibold text-gray-900 dark:text-gray-100"
        }
      >
        {cell.value}
      </span>
      {cell.note ? (
        <span className="mt-0.5 block text-xs font-normal text-gray-500 dark:text-gray-400">
          {cell.note}
        </span>
      ) : null}
    </span>
  );
}

export default function SecurityComplianceAuditComparison() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${PAGE_URL}#article`,
    headline:
      "How Electronic Signature Tools Compare on Security, Compliance, and Audit Trails",
    description:
      "A side-by-side comparison of DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, and SpaceSign on security controls, compliance certifications, and audit trail evidence.",
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    inLanguage: "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
    author: {
      "@type": "Organization",
      name: "Space Sign Editorial Team",
      url: "https://space-sign.ai/aboutus",
    },
    publisher: { "@id": "https://space-sign.ai/#organization" },
    about: [
      { "@type": "Thing", name: "Electronic signatures" },
      { "@type": "Thing", name: "Security compliance" },
      { "@type": "Thing", name: "Audit trails" },
    ],
    mentions: [
      { "@type": "SoftwareApplication", name: "DocuSign", url: "https://www.docusign.com" },
      { "@type": "SoftwareApplication", name: "Adobe Acrobat Sign", url: "https://www.adobe.com/sign.html" },
      { "@type": "SoftwareApplication", name: "Dropbox Sign", url: "https://sign.dropbox.com" },
      { "@type": "SoftwareApplication", name: "PandaDoc", url: "https://www.pandadoc.com" },
      { "@type": "SoftwareApplication", name: "SpaceSign", url: "https://space-sign.ai" },
    ],
  };

  const breadcrumb = breadcrumbSchema(
    [
      { name: "Home", url: "https://space-sign.ai" },
      { name: "Compare", url: "https://space-sign.ai/compare" },
      {
        name: "Security, Compliance & Audit Trails",
        url: PAGE_URL,
      },
    ],
    `${PAGE_URL}#breadcrumb`
  );

  return (
    <article className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <JsonLd id="comparison-article-schema" data={articleSchema} />
      <JsonLd id="comparison-faq-schema" data={faqPageSchema(faqs, PAGE_URL)} />
      <JsonLd id="comparison-breadcrumb-schema" data={breadcrumb} />

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 px-4 pb-16 pt-24 text-white sm:px-6">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        <div className="container relative mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-indigo-200">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link className="hover:text-white" href="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link className="hover:text-white" href="/compare">Compare</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Security, Compliance &amp; Audit Trails</li>
            </ol>
          </nav>

          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-indigo-300">
            E-signature buyer&apos;s guide &middot; Updated December 5, 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            How Electronic Signature Tools Compare on Security, Compliance, and Audit Trails
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-indigo-100">
            A side-by-side look at DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, and
            SpaceSign, focused on the controls that matter in a security review: encryption,
            certifications, identity verification, tamper evidence, and audit trail export.
          </p>
          <p className="mt-6 text-sm text-indigo-200">
            By the Space Sign Editorial Team &middot; Reviewed December 5, 2026
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <section
          aria-labelledby="quick-answer"
          className="rounded-2xl border border-purple-100 bg-purple-50/60 p-6 sm:p-8 dark:border-purple-900/40 dark:bg-purple-950/20"
        >
          <h2 id="quick-answer" className="text-xl font-bold text-gray-900 dark:text-white">
            Quick answer
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">
            Electronic signature tools differ less on whether they can produce a legally binding
            signature and more on how well they prove it. The five vendors compared here all
            support the core U.S. and EU frameworks, the ESIGN Act, UETA, and eIDAS, and all
            publish encryption, access controls, and a transaction audit trail. The meaningful
            differences are certification depth (SOC 2 Type II, ISO 27001, FedRAMP, HIPAA),
            identity verification options, whether the audit trail is exportable, whether final
            documents are tamper-sealed with PKI, and deployment flexibility such as self-hosting.
            DocuSign and Adobe publish the broadest certification portfolios. Dropbox Sign and
            PandaDoc compete on ease of use and price. SpaceSign differentiates with data
            residency, on-premise deployment, and AI-assisted contract review.
          </p>
        </section>

        <section aria-labelledby="glance" className="mt-12">
          <h2 id="glance" className="text-2xl font-bold md:text-3xl">
            Security, compliance, and audit trails at a glance
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-gray-600 dark:text-gray-400">
            The table summarizes publicly documented capabilities. &quot;Ask vendor&quot; and
            &quot;Not listed&quot; mean we could not find a current public claim at the time of
            review, not that the capability is absent. Verify every row against the vendor&apos;s
            trust page before signing a contract.
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of security, compliance, and audit trail features across five
                electronic signature tools
              </caption>
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th scope="col" className="sticky left-0 bg-gray-50 p-4 font-bold text-gray-900 dark:bg-gray-900 dark:text-white">
                    Dimension
                  </th>
                  <th scope="col" className="p-4 font-bold text-purple-700 dark:text-purple-400">SpaceSign</th>
                  <th scope="col" className="p-4 font-bold text-gray-900 dark:text-white">DocuSign</th>
                  <th scope="col" className="p-4 font-bold text-gray-900 dark:text-white">Adobe Acrobat Sign</th>
                  <th scope="col" className="p-4 font-bold text-gray-900 dark:text-white">Dropbox Sign</th>
                  <th scope="col" className="p-4 font-bold text-gray-900 dark:text-white">PandaDoc</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.dimension}
                    className={index % 2 === 0 ? "bg-white dark:bg-gray-950" : "bg-gray-50/60 dark:bg-gray-900/40"}
                  >
                    <th scope="row" className="sticky left-0 bg-inherit p-4 font-semibold text-gray-900 dark:text-gray-100">
                      {row.dimension}
                    </th>
                    <td className="p-4 align-top"><CellValue cell={row.spacesign} /></td>
                    <td className="p-4 align-top"><CellValue cell={row.docusign} /></td>
                    <td className="p-4 align-top"><CellValue cell={row.adobe} /></td>
                    <td className="p-4 align-top"><CellValue cell={row.dropbox} /></td>
                    <td className="p-4 align-top"><CellValue cell={row.pandadoc} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Sources: vendor trust and feature pages listed at the end of this article. Reviewed
            December 5, 2026.
          </p>
        </section>

        <section aria-labelledby="security" className="mt-14">
          <h2 id="security" className="text-2xl font-bold md:text-3xl">
            Security: what actually differs between e-signature tools
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">
            At the infrastructure layer, the major platforms converge on similar controls:
            AES-256 encryption at rest, TLS for data in transit, role-based access, multi-factor
            authentication, and audit logging. The differences that change a security review are
            data residency, deployment model, identity assurance, and how document integrity is
            proven after signing.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Encryption and access control</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                DocuSign and Dropbox Sign document AES-256 encryption at rest and TLS in transit.
                PandaDoc states AES-256 at rest and hosts on AWS. Adobe describes PKI-based
                document certification with keys stored in hardware security modules. SpaceSign
                publishes data-handling and access controls on its security page; confirm the
                specific encryption standards during procurement.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Data residency and self-hosting</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                SpaceSign is the outlier here: it publishes hosting in Saudi Arabia, the UAE, the
                United States, Singapore, and India, plus on-premise deployment. PandaDoc offers
                US or EU data residency. DocuSign and Adobe offer regional cloud options and
                government clouds. Dropbox Sign is a cloud service. Self-hosting shifts patching
                and availability responsibility to your team.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Identity and signer authentication</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                All five platforms support more than a typed name. Common options include email
                links, access codes, SMS one-time codes, knowledge-based authentication (KBA), and
                government ID checks. For high-assurance or QES workflows, identity proofing is
                performed with a qualified trust service provider. Match the assurance level to
                the contract value and jurisdiction.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Document integrity and tamper evidence</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                A signed PDF should be sealed so any later edit is detectable. DocuSign and Adobe
                use PKI to seal final documents. Dropbox Sign attaches a non-editable audit page
                with a globally unique identifier. PandaDoc embeds a Certificate of Completion in
                the signed PDF metadata. SpaceSign publishes a tamper-evident audit trail; confirm
                the exact sealing mechanism and export format.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="compliance" className="mt-14">
          <h2 id="compliance" className="text-2xl font-bold md:text-3xl">
            Compliance: certifications are not the same as legal compliance
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">
            Compliance is shared between the vendor and the customer. A SOC 2 Type II report
            shows that an independent auditor tested the vendor&apos;s controls. ISO 27001 shows
            an information security management system. Neither substitutes for your own
            obligations under HIPAA, GDPR, 21 CFR Part 11, or eIDAS. Use certifications to
            evaluate vendor risk, then confirm configuration and contracts for your use case.
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="sr-only">Compliance frameworks by vendor</caption>
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th scope="col" className="p-4 font-bold">Framework</th>
                  <th scope="col" className="p-4 font-bold">What it proves</th>
                  <th scope="col" className="p-4 font-bold">Who publishes it</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">SOC 2 Type II</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Controls for security, availability, and confidentiality were tested over a period.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign, Adobe, Dropbox Sign, PandaDoc. SpaceSign: confirm current status.</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-900/40">
                  <th scope="row" className="p-4 font-semibold">ISO 27001</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">A certified information security management system.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign, Adobe, Dropbox Sign. PandaDoc: not listed publicly. SpaceSign: confirm.</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">FedRAMP</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Authorized for U.S. federal cloud use at a defined impact level.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign and Adobe. Dropbox Sign and PandaDoc: not listed.</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-900/40">
                  <th scope="row" className="p-4 font-semibold">HIPAA</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">A framework for protecting health information; requires a signed BAA.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign, Adobe (HIPAA-ready), Dropbox Sign and PandaDoc (with BAA). SpaceSign: confirm BAA.</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">eIDAS</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">EU regulation defining simple, advanced, and qualified signatures.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">All five support eIDAS-level workflows; QES depends on a qualified trust provider.</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-900/40">
                  <th scope="row" className="p-4 font-semibold">21 CFR Part 11</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">FDA rules for electronic records and signatures in life sciences.</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign, Adobe, and PandaDoc publish support. Confirm validation responsibility.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200">
            <strong>Watch the word &quot;eIDAS compliant.&quot;</strong> eIDAS has three levels:
            simple (SES), advanced (AES), and qualified (QES). Many workflows produce a simple or
            advanced signature and describe themselves as eIDAS compliant. A qualified signature
            requires a qualified certificate and strict identity proofing, and it is the level that
            carries the same legal weight as a handwritten signature across the EU.
          </div>
        </section>

        <section aria-labelledby="audit-trails" className="mt-14">
          <h2 id="audit-trails" className="text-2xl font-bold md:text-3xl">
            Audit trails: what a defensible trail should capture
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">
            An audit trail is the evidence that a signature is attributable and the document is
            intact. The best trails are generated automatically, time-stamped, tamper-evident, and
            exportable. Compare vendors on what they record, not just whether they record
            something.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {auditTrailEvents.map((event) => (
              <li
                key={event}
                className="flex gap-3 rounded-xl border border-gray-200 p-4 text-sm leading-relaxed text-gray-700 dark:border-gray-800 dark:text-gray-300"
              >
                <span aria-hidden="true" className="mt-0.5 text-purple-600 dark:text-purple-400">&#10003;</span>
                <span>{event}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Export and litigation readiness</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                DocuSign provides a Certificate of Completion with signer, timestamp, and location
                data. Adobe provides a certified audit report plus a CSV export of form field
                values. Dropbox Sign affixes an audit page with a GUID that maps to a database
                record. PandaDoc states its audit trail is integrated into the platform and cannot
                be exported separately. Ask SpaceSign about current export options.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-bold">Questions to put in your RFP</h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                <li>Can we export the full audit trail without vendor assistance?</li>
                <li>Is the trail embedded in the signed PDF or stored only in the platform?</li>
                <li>What time source stamps events, and is it synchronized?</li>
                <li>How long are trails retained, and can we set our own retention policy?</li>
                <li>Does the final document carry a PKI seal or hash we can verify independently?</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="choose" className="mt-14">
          <h2 id="choose" className="text-2xl font-bold md:text-3xl">
            How to choose by use case
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">Recommended e-signature tools by use case</caption>
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th scope="col" className="p-4 font-bold">If you need...</th>
                  <th scope="col" className="p-4 font-bold">Prioritize</th>
                  <th scope="col" className="p-4 font-bold">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">U.S. federal or highly regulated procurement</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">DocuSign or Adobe Acrobat Sign</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">FedRAMP authorization and the broadest certification portfolios.</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-900/40">
                  <th scope="row" className="p-4 font-semibold">EU qualified signatures</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Any vendor with a qualified trust service provider</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">QES requires identity proofing and a qualified certificate.</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">Healthcare workflows</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">A vendor that signs a BAA</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">HIPAA requires a business associate agreement before handling PHI.</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-gray-900/40">
                  <th scope="row" className="p-4 font-semibold">Data sovereignty or on-premise deployment</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">SpaceSign</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Published hosting in five regions plus on-premise deployment.</td>
                </tr>
                <tr className="border-t border-gray-100 dark:border-gray-800">
                  <th scope="row" className="p-4 font-semibold">Simplicity and low cost</th>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Dropbox Sign, PandaDoc, or SpaceSign</td>
                  <td className="p-4 align-top text-gray-600 dark:text-gray-400">Faster setup and lower entry pricing than enterprise-first platforms.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="faq" className="mt-14">
          <h2 id="faq" className="text-2xl font-bold md:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900/40"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 dark:text-gray-100 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-xl text-purple-600 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="sources" className="mt-14">
          <h2 id="sources" className="text-2xl font-bold md:text-3xl">
            Sources and methodology
          </h2>
          <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
            This comparison summarizes publicly available vendor documentation as of December 5,
            2026. We link to each vendor&apos;s own trust or security page so buyers can verify
            current certifications, audit periods, and feature details. Certifications and product
            packaging change; confirm before purchase. SpaceSign certification details are marked
            as requiring vendor confirmation where the public site does not yet state them.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-purple-700 hover:underline dark:text-purple-400"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-blue-50 p-6 sm:p-8 dark:border-purple-900/40 dark:from-purple-950/20 dark:to-blue-950/20">
          <h2 className="text-2xl font-bold">See SpaceSign&apos;s audit trail and controls</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
            Review the public security, compliance, and audit trail documentation, or book a demo
            to walk through signer verification and the exported evidence package.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              Request a demo
            </Link>
            <Link
              href="/audit-trail-explained"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            >
              How audit trails work
            </Link>
          </div>
        </section>

        <nav aria-label="Related comparisons" className="mt-12 border-t border-gray-200 pt-6 dark:border-gray-800">
          <h2 className="text-lg font-bold">Related comparisons</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/vs/docusign">SpaceSign vs DocuSign</Link></li>
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/vs/adobe-sign">SpaceSign vs Adobe Sign</Link></li>
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/vs/pandadoc">SpaceSign vs PandaDoc</Link></li>
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/compare">All plan comparisons</Link></li>
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/compliance">Compliance center</Link></li>
            <li><Link className="font-medium text-purple-700 hover:underline dark:text-purple-400" href="/security">Security overview</Link></li>
          </ul>
        </nav>
      </div>
    </article>
  );
}
