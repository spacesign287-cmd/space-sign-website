interface FAQ {
  question: string;
  answer: string;
}

export default function ArabicFAQ() {
  const faqs: FAQ[] = [
    {
      question: 'ما مدى أمان Space Sign لمستنداتي؟',
      answer:
        'تضع Space Sign الأمان في المقام الأول. نستخدم التشفير من طرف إلى طرف لجميع المستندات والبيانات، ونعتمد بروتوكولات مصادقة آمنة، ونتبع أفضل ممارسات القطاع لحماية معلوماتك وضمان سلامة المستندات.',
    },
    {
      question: 'هل تتوافق Space Sign مع لوائح التوقيع الإلكتروني؟',
      answer:
        'بالتأكيد. صُممت Space Sign للتوافق مع القوانين واللوائح العالمية الرئيسية للتوقيع الإلكتروني، بما في ذلك قانون ESIGN وUETA وeIDAS، بما يضمن أن تكون المستندات التي توقّعها ذات صلاحية قانونية وقابلة للتنفيذ.',
    },
    {
      question: 'هل يمكنني دمج Space Sign مع أدوات أعمالي الحالية؟',
      answer:
        'صُممت Space Sign لتُدمج بسلاسة في منظومتك التقنية. اربط عددًا لا حصر له من الخدمات عبر Zapier، أو ابنِ سير عمل مخصّصًا باستخدام webhook، أو استفد من واجهة API القوية والمرنة لدينا لحلول مخصّصة.',
    },
    {
      question: 'ماذا لو احتجت إلى إلغاء مستند أرسلته أو تعديله؟',
      answer:
        'بصفتك المرسِل، تملك التحكّم الكامل. وإذا لم يكن المستلم قد وقّع بعد، يمكنك بسهولة حذف المستند المُرسل وإبطال رابط التوقيع وإزالة المستلم. تضمن منصتنا المرونة طوال دورة حياة المستند بأكملها.',
    },
    {
      question: 'هل تناسب Space Sign الشركات الصغيرة والكبيرة؟',
      answer:
        'نعم، صُممت Space Sign لتكون قابلة للتوسّع. فمن روّاد الأعمال الأفراد والفرق الصغيرة التي تحتاج إلى توقيع إلكتروني فعّال، إلى المؤسسات الكبيرة التي تحتاج إلى تكاملات متقدمة وامتثال، تتكيّف منصتنا مع احتياجاتك.',
    },
    {
      question: 'ما نوع الدعم الذي توفّره Space Sign؟',
      answer:
        'نوفّر دعمًا شاملًا يشمل قاعدة معرفة واسعة ودروسًا مصوّرة وقنوات دعم مباشرة. وللخطط المتقدمة، نوفّر مدير حساب مخصّصًا ودعمًا ذا أولوية.',
    },
  ];

  return (
    <section className="py-12 text-gray-900 md:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            الأسئلة{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              الشائعة
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
            دعنا نساعدك في الإجابة عن بعض الأسئلة الشائعة حول Space Sign والتوقيع الإلكتروني.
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
              <div className="absolute -end-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-blue-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
