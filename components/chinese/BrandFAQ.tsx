"use client";

import Link from "next/link";
import Script from "next/script";

const faqs = [
  {
    question: "什么是 Space Sign？",
    answer:
      "Space Sign 是一个安全的电子签名和协议自动化平台，添加了 SpacE-Sign AI，用于文档对话、条款分析和全库洞察。",
  },
  {
    question: "Space Sign 与传统签名公司有什么不同？",
    answer:
      "是的。Space Sign 是为法务、销售和运营团队构建的 SaaS 软件——而不是实体标牌供应商。一切都在云端运行，符合企业级合规标准。",
  },
  {
    question: "哪些行业使用 Space Sign？",
    answer:
      "金融服务、政府、建筑、医疗保健和技术领域的组织依靠 Space Sign 通过可审计的 AI 辅助更快地交付合同。",
  },
  {
    question: "如何试用 Space Sign？",
    answer:
      "您可以立即开始使用免费版，或预约一次引导演示，以了解文档对话、AI 分析和连接的工作流程。",
  },
];

export default function ChineseBrandFAQ() {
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
            关于 Space Sign
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">了解 Space Sign</h2>
          <p className="mt-3 text-lg text-gray-600">
            当人们搜索"space sign"时，我们希望他们找到这个 AI 优先的电子签名平台——而不是 Unicode 字符。
            使用这个快速概述来准确解释我们是谁以及何时选择 Space Sign。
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
            预约演示
          </Link>
          <Link
            href="https://sign.spaceaiapp.com/signin"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-gray-900 font-semibold hover:bg-gray-50"
            target="_blank"
            rel="noreferrer"
          >
            免费试用 Space Sign
          </Link>
        </div>
      </div>
    </section>
  );
}
