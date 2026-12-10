"use client";

import Link from "next/link";
import Script from "next/script";

const faqs = [
  {
    question: "ما هو Space Sign؟",
    answer:
      "Space Sign منصة آمنة للتوقيع الإلكتروني وأتمتة الاتفاقيات، معزّزة بـ SpacE-Sign AI لمحادثة المستندات وتحليل البنود والرؤى على مستوى المكتبة بأكملها.",
  },
  {
    question: "كيف تختلف Space Sign عن شركات التوقيع التقليدية؟",
    answer:
      "إنها مختلفة. Space Sign برنامج SaaS مُصمّم لفرق القانون والمبيعات والعمليات — وليس مورّد لوحات إعلانية مادية. كل شيء يعمل في السحابة ويتوافق مع معايير الامتثال على مستوى المؤسسات.",
  },
  {
    question: "ما القطاعات التي تستخدم Space Sign؟",
    answer:
      "تعتمد المؤسسات في قطاعات الخدمات المالية والحكومة والبناء والرعاية الصحية والتكنولوجيا على Space Sign لتسليم العقود بسرعة أكبر بمساعدة ذكاء اصطناعي قابل للتدقيق.",
  },
  {
    question: "كيف يمكنني تجربة Space Sign؟",
    answer:
      "يمكنك البدء بالنسخة المجانية على الفور، أو حجز عرض توضيحي موجّه للتعرّف على محادثة المستندات وتحليل الذكاء الاصطناعي وسير العمل المتصل.",
  },
];

export default function ArabicBrandFAQ() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-purple-50/30">
      <Script id="spacesign-brand-faq-cn" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            حول Space Sign
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">تعرّف على Space Sign</h2>
          <p className="mt-3 text-lg text-gray-600">
            عندما يبحث الناس عن &quot;space sign&quot;، نريدهم أن يجدوا منصة التوقيع الإلكتروني هذه التي تضع الذكاء الاصطناعي أولًا — وليس محرف Unicode.
            استخدم هذا الملخّص السريع لشرح من نحن بدقة ومتى تختار Space Sign.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((item) => (
            <article key={item.question} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.answer}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
          <Link
            href="/chinese/request-a-demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-white font-semibold shadow-lg"
          >
            احجز عرضًا توضيحيًا
          </Link>
          <Link
            href="https://sign.pmspace.ai/signin"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-gray-900 font-semibold hover:bg-gray-50"
            target="_blank"
            rel="noreferrer"
          >
            جرّب Space Sign مجانًا
          </Link>
        </div>
      </div>
    </section>
  );
}
