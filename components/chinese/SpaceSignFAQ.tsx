interface FAQ {
  question: string;
  answer: string;
}

export default function ChineseFAQ() {
  const faqs: FAQ[] = [
    {
      question: 'Space Sign 对我的文档有多安全？',
      answer:
        'Space Sign 优先考虑顶级安全性。我们对所有文档和数据使用端到端加密，采用安全身份验证协议，并遵循行业最佳实践来保护您的信息并确保文档完整性。',
    },
    {
      question: 'Space Sign 是否符合电子签名法规？',
      answer:
        '绝对符合。Space Sign 旨在符合主要的全球电子签名法律法规，包括 ESIGN 法案、UETA 和 eIDAS，确保您签署的文档具有法律效力和可执行性。',
    },
    {
      question: '我可以将 Space Sign 与我现有的业务工具集成吗？',
      answer:
        'Space Sign 旨在无缝集成到您的技术栈中。通过 Zapier 连接无数服务，使用 webhook 构建自定义工作流程，或利用我们强大灵活的 API 进行定制解决方案。',
    },
    {
      question: '如果我需要取消或修改已发送的文档怎么办？',
      answer:
        '作为发送者，您拥有完全控制权。如果收件人尚未签名，您可以轻松删除已发送的文档、使签名链接无效并移除收件人。我们的平台确保整个文档生命周期的灵活性。',
    },
    {
      question: 'Space Sign 适合小型企业和大型企业吗？',
      answer:
        '是的，Space Sign 专为可扩展性而设计。从需要高效电子签名的个人企业家和小团队，到需要高级集成和合规性的大型企业，我们的平台都能适应您的需求。',
    },
    {
      question: 'Space Sign 提供什么样的支持？',
      answer:
        '我们提供全面的支持，包括广泛的知识库、视频教程和直接支持渠道。对于高级计划，提供专属客户经理和优先支持。',
    },
  ];

  return (
    <section className="py-12 text-gray-900 md:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            常见{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              问题解答
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
            让我们帮助您解答关于 Space Sign 和电子签名的一些常见问题。
          </p>
        </div>

        {/* 2 Column FAQ Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-purple-200/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-100/50"
            >
              {/* Subtle gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-blue-50/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative">
                <h3 className="mb-4 text-xl font-semibold text-purple-700 transition-colors duration-300 group-hover:text-purple-600">
                  {faq.question}
                </h3>
                <p className="text-base leading-relaxed text-gray-600">{faq.answer}</p>
              </div>

              {/* Decorative accent */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-blue-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
