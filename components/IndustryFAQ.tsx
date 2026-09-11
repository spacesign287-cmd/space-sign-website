import FAQSection from '@/components/FAQSection';

interface IndustryFAQProps {
  industry: string;
}

export default function IndustryFAQ({ industry }: IndustryFAQProps) {
  return (
    <FAQSection
      id={`industry-${industry.toLowerCase().replace(/\s+/g, '-')}`}
      title={`${industry} FAQ`}
      subtitle={`Common questions about using SpaceSign for ${industry.toLowerCase()} teams.`}
      faqs={[
        {
          question: `What is SpaceSign for ${industry.toLowerCase()}?`,
          answer: `SpaceSign is an AI-powered electronic signature and contract analysis platform designed for ${industry.toLowerCase()} teams. It combines secure digital signatures with automated contract review, risk detection, and clause extraction.`,
        },
        {
          question: 'Are electronic signatures legally binding?',
          answer:
            'Yes, electronic signatures created with SpaceSign are legally binding under the ESIGN Act (US), eIDAS (EU), UETA, and PIPEDA (Canada). Every signed document includes a tamper-evident seal and audit trail.',
        },
        {
          question: 'How does AI contract analysis work?',
          answer:
            "SpaceSign's AI automatically reviews contracts to identify risks, extract key clauses (such as indemnification, termination, and liability terms), and generate plain-language summaries — reducing manual review time.",
        },
        {
          question: 'Is SpaceSign secure for sensitive documents?',
          answer:
            'Yes. SpaceSign uses end-to-end encryption, SOC 2 compliance, and does not use customer data to train AI models. Signed documents include tamper-evident seals and immutable audit trails.',
        },
        {
          question: 'Does SpaceSign integrate with our existing tools?',
          answer:
            'Yes, SpaceSign offers API integration and connects with popular CRM systems, document management platforms, and business workflow tools via pre-built connectors and webhooks.',
        },
        {
          question: 'Can I try SpaceSign for free?',
          answer:
            'Yes, SpaceSign offers a free tier and free trials for all paid plans. You can test electronic signatures, AI contract analysis, and document management before committing to a subscription.',
        },
      ]}
    />
  );
}
