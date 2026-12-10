'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  FileSearch,
  FileText,
  CheckCircle,
  Clock,
  Brain,
  MessageSquare,
  GitCompare,
  Shield,
  Users,
  TrendingUp,
  Database,
  Eye,
  BarChart3,
} from 'lucide-react';
import Integrations from '@/components/ar/Integrations';

export default function AIDocumentIntelligence() {
  const features = [
    {
      icon: Database,
      title: 'استخراج البيانات الوصفية تلقائيًا',
      description:
        'حمّل أي مستند، ويستخرج الذكاء الاصطناعي فورًا البيانات الوصفية المُهيكلة — أقسام المقال وتواريخ الاعتماد وأسماء المسؤولين والبنود الرئيسية وغيرها.',
      color: 'from-purple-600 to-indigo-600',
      screenshot: '/images/metadata-extraction.png',
    },
    {
      icon: FileSearch,
      title: 'تحليل المستندات بالذكاء الاصطناعي',
      description:
        'ذكاء مستندات عميق في ثوانٍ. يحلل الذكاء الاصطناعي البنود، ويحدد المخاطر، ويستخرج الالتزامات والتواريخ، ويُنشئ ملخصًا تنفيذيًا تلقائيًا.',
      color: 'from-blue-600 to-cyan-600',
      screenshot: '/images/ai-analysis.png',
    },
    {
      icon: MessageSquare,
      title: 'الدردشة مع المستند',
      description:
        'اطرح أي سؤال على مستندك. "من يجب أن يوقّع هذا؟" "ما هو شرط الإنهاء؟" احصل على إجابات فورية وموثّقة من عقودك.',
      color: 'from-emerald-500 to-teal-500',
      screenshot: '/images/document-chat.png',
    },
    {
      icon: GitCompare,
      title: 'مقارنة المستندات بالذكاء الاصطناعي',
      description:
        'قارن بين نسختين بدقة الذكاء الاصطناعي. اطّلع على التغييرات الرئيسية والتعديلات الدقيقة ودرجات الثقة والاختلافات المُبرزة بدقة تصل إلى أكثر من 95%.',
      color: 'from-pink-500 to-rose-500',
      screenshot: '/images/ai-comparison.png',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'راجع المستندات في ثوانٍ',
      text: 'يقرأ الذكاء الاصطناعي العقود متعددة الصفحات ويحللها أسرع من الإنسان. احصل على الملخصات والمخاطر والنقاط الرئيسية فورًا.',
    },
    {
      icon: CheckCircle,
      title: 'دقة تحليل تبلغ 95%+',
      text: 'تكشف المقارنة المدعومة بالذكاء الاصطناعي التغييرات الرئيسية والثانوية مع درجات الثقة. لن تفوتك أي تعديل على البنود الحرجة.',
    },
    {
      icon: Shield,
      title: 'اكتشف المخاطر قبل التوقيع',
      text: 'يبرز الذكاء الاصطناعي البنود المحفوفة بالمخاطر والالتزامات غير الاعتيادية والموافقات المفقودة — لحماية أعمالك من المسؤوليات الخفية.',
    },
    {
      icon: TrendingUp,
      title: 'وسّع فريقك القانوني',
      text: 'بمساعدة الذكاء الاصطناعي، يمكن لمحامٍ واحد مراجعة عقود أكثر بعشر مرات. تجيب دردشة المستند على أسئلة أصحاب المصلحة دون إعادة إرسال ملفات PDF.',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'حمّل مستندك',
      desc: 'اسحب وأفلت أي ملف PDF أو Word أو عقد. يبدأ الذكاء الاصطناعي فورًا في استخراج البيانات الوصفية وفهرسة المحتوى.',
      icon: FileText,
    },
    {
      step: '2',
      title: 'تحليل تلقائي بالذكاء الاصطناعي',
      desc: 'يقرأ PACE AI المستند، ويستخرج البنود والتواريخ والأطراف والالتزامات، ويُنشئ علامات بيانات وصفية مُهيكلة.',
      icon: Brain,
    },
    {
      step: '3',
      title: 'دردش أو قارن',
      desc: 'اطرح أسئلة عبر دردشة المستند، أو شغّل التحليل بالذكاء الاصطناعي لتقييم المخاطر، أو قارن النسخ لمعرفة التغييرات بدقة.',
      icon: MessageSquare,
    },
    {
      step: '4',
      title: 'اتخذ إجراءً بناءً على الرؤى',
      desc: 'استخدم الرؤى المستخرجة بالذكاء الاصطناعي للموافقة بسرعة أكبر أو التفاوض بذكاء أو الإشارة إلى المشكلات قبل التوقيع. صدّر التحليل لأصحاب المصلحة.',
      icon: CheckCircle,
    },
  ];

  const useCases = [
    {
      title: 'مراجعة العقود القانونية',
      description: 'حمّل عقد مورّد واستخرج فورًا بنود التعويض وحدود المسؤولية وحقوق الإنهاء وتواريخ التجديد. دردش للتحقق من البنود قبل الموافقة.',
      icon: Shield,
    },
    {
      title: 'العناية الواجبة في عمليات الاندماج والاستحواذ',
      description: 'قارن نسخ اتفاقيات الشراء جنبًا إلى جنب مع إبراز الذكاء الاصطناعي لكل تغيير. اكتشف فورًا الالتزامات المضافة أو الحمايات المحذوفة.',
      icon: GitCompare,
    },
    {
      title: 'الامتثال وتقييم المخاطر',
      description: 'يبرز الذكاء الاصطناعي البنود غير القياسية والموافقات المفقودة والمخاطر التنظيمية. أنشئ ملخصات تنفيذية لمراجعة أصحاب المصلحة.',
      icon: BarChart3,
    },
    {
      title: 'المبيعات والمشتريات',
      description: 'دردش مع اتفاقية العميل للإجابة عن "ما هي شروط الدفع لدينا؟" أو "هل يمكننا الإنهاء مبكرًا؟" دون قراءة ملف PDF من 50 صفحة.',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  مدعوم بـ PACE AI
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                ذكاء المستندات بالذكاء الاصطناعي المدعوم بـ PACE AI
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                حمّل أي مستند ودع الذكاء الاصطناعي يستخرج البيانات الوصفية ويحلل البنود ويجيب عن الأسئلة ويقارن النسخ. اطّلع على الالتزامات والمخاطر والتغييرات فورًا — بدقة تصل إلى أكثر من 95%.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  جرّب PACE AI مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/ar/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  شاهد العرض التوضيحي
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-purple-600">&lt;30 ثانية</div>
                  <div className="text-xs text-gray-600">متوسط وقت التحليل</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-indigo-600">95%+</div>
                  <div className="text-xs text-gray-600">دقة المقارنة بالذكاء الاصطناعي</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-emerald-600">10 أضعاف</div>
                  <div className="text-xs text-gray-600">مراجعة عقود أسرع</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Demo - Real Product Screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl">
                {/* Simulated AI Comparison Interface */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">مقارنة المستندات بالذكاء الاصطناعي</span>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">اكتمل التحليل!</span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-6">
                    درجة الثقة: 95% | التغييرات الرئيسية: 33 | التغييرات الثانوية: 33
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">التغييرات الرئيسية</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">التغييرات الثانوية</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">95%</div>
                      <div className="text-xs text-gray-600">الدقة</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">البيانات الوصفية المستخرجة</div>
                        <div className="text-xs text-gray-600 mt-1">البند السابع_سجلات الشركة، تاريخ الاعتماد، أسماء المسؤولين</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">دردشة المستند جاهزة</div>
                        <div className="text-xs text-gray-600 mt-1">اسأل عن البنود أو الالتزامات أو الموقّعين</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              4 ميزات ذكاء اصطناعي قوية في منصة واحدة
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              يجمع PACE AI بين استخراج البيانات الوصفية والتحليل العميق والدردشة التفاعلية ومقارنة النسخ ليمنحك ذكاءً مستنديًا متكاملًا
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                  
                  {/* Product Screenshot Placeholder */}
                  <div className="mt-4 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                    <Icon className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">لقطة شاشة للمنتج الفعلي</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL PRODUCT SHOWCASE */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              شاهد PACE AI أثناء العمل
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              وظائف حقيقية من منصة Space Sign — استخراج البيانات الوصفية، والدردشة مع المستندات، وتحليل ملفات PDF، ومقارنة النسخ بدقة الذكاء الاصطناعي
            </p>
          </div>

          {/* Feature Showcase Grid */}
          <div className="space-y-16">
            {/* 1. Metadata Extraction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 px-3 py-1 rounded-full mb-4">
                  <Database className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-semibold text-purple-600">استخراج البيانات الوصفية</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  استخراج تلقائي للبيانات المُهيكلة
                </h3>
                <p className="text-gray-600 mb-4">
                  حمّل أي مستند، ويستخرج الذكاء الاصطناعي فورًا البيانات الوصفية المُهيكلة — أقسام المقال وتواريخ الاعتماد وأسماء المسؤولين وسجلات الشركة والبنود الرئيسية. دون الحاجة إلى وضع علامات يدويًا.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">يستخرج: البند السابع_سجلات الشركة، تاريخ الاعتماد، إدارة المسؤولين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">يُعرض بتنسيق مُهيكل يتضمن الأقسام وتاريخ الاعتماد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">قابل للبحث والتصدير لتتبع الامتثال</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-gray-900">البيانات الوصفية المستخرجة</span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="bg-purple-50 rounded p-3">
                      <div className="font-medium text-purple-900">البند السابع_سجلات الشركة</div>
                      <div className="text-purple-700 mt-1">النظام الأساسي، اللوائح، محاضر الاجتماعات، سجل الأسهم، المحاسبة...</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-medium text-blue-900">الاعتماد - المُعتمِدون</div>
                      <div className="text-blue-700 mt-1">مجلس إدارة شركة SpacE-Sign...</div>
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <div className="font-medium text-green-900">الاعتماد - تاريخ الإقرار</div>
                      <div className="text-green-700 mt-1">23 نوفمبر 2025...</div>
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <div className="font-medium text-orange-900">الاعتماد - إدارة المسؤولين</div>
                      <div className="text-orange-700 mt-1">بما في ذلك السجلات المالية والدفاتر والسجلات...</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Document Chat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div className="order-2 md:order-1 bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">الدردشة مع المستند</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white rounded-lg px-4 py-2 text-sm max-w-[80%]">
                        من يجب أن يوقّع هذا المستند؟
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm max-w-[85%]">
                        <div className="flex items-start gap-2">
                          <Brain className="h-4 w-4 text-gray-600 mt-0.5" />
                          <div>
                            <div className="text-gray-900">
                              يحتاج السكرتير والرئيس التنفيذي ورئيس مجلس الإدارة إلى التوقيع على المستند الذي يُصادق على اللوائح المعتمدة من مجلس إدارة شركة SpacE-Sign.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <input
                      type="text"
                      placeholder="اسأل سؤالًا حول المستند..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full mb-4">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-600">دردشة المستند</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  اطرح أي سؤال على مستندك
                </h3>
                <p className="text-gray-600 mb-4">
                  تحدّث مع عقدك كما لو كنت تتحدث مع زميل. اسأل "من يجب أن يوقّع هذا؟" أو "ما هو شرط الإنهاء؟" واحصل على إجابات فورية وموثّقة من مستنداتك.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">استعلامات بلغة طبيعية — دون مصطلحات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">إجابات موثّقة مع مراجع المصادر</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">يعمل مع أي مستند — العقود واللوائح والاتفاقيات</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* 3. AI Document Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-pink-100 px-3 py-1 rounded-full mb-4">
                  <GitCompare className="h-4 w-4 text-pink-600" />
                  <span className="text-xs font-semibold text-pink-600">المقارنة بالذكاء الاصطناعي</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  قارن النسخ بدقة الذكاء الاصطناعي
                </h3>
                <p className="text-gray-600 mb-4">
                  حمّل نسختين من المستند، ويبرز الذكاء الاصطناعي كل تغيير — التعديلات الهيكلية الرئيسية والفروق الدقيقة. اعرضها جنبًا إلى جنب أو متراكبة أو عبر تحليل بالذكاء الاصطناعي مع درجات الثقة.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">درجات ثقة لدقة التحليل تصل إلى 95%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">يكشف التغييرات الرئيسية (33) والتعديلات الدقيقة (33)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">أوضاع عرض متعددة: جنبًا إلى جنب، متراكب، إبراز الاختلافات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">ملخص تنفيذي مع رؤى رئيسية وتقييم للأثر</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg p-4">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">مقارنة المستندات بالذكاء الاصطناعي</span>
                  </div>
                </div>
                <div className="bg-white p-4">
                  <div className="flex items-center gap-2 mb-3 pb-3 border-b">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">اكتمل التحليل!</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    درجة الثقة: 95% | التغييرات الرئيسية: 33 | التغييرات الثانوية: 33
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-purple-50 rounded p-3 border border-purple-200">
                      <div className="text-xl font-bold text-purple-600">33</div>
                      <div className="text-xs text-gray-600">رئيسي</div>
                    </div>
                    <div className="bg-green-50 rounded p-3 border border-green-200">
                      <div className="text-xl font-bold text-green-600">33</div>
                      <div className="text-xs text-gray-600">ثانوي</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3 border border-blue-200">
                      <div className="text-xl font-bold text-blue-600">95%</div>
                      <div className="text-xs text-gray-600">الدقة</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 bg-orange-50 rounded p-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="font-medium">الأثر الإجمالي: <span className="text-orange-700">كبير</span></span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 rounded p-2">
                      <BarChart3 className="h-3 w-3 text-gray-600" />
                      <span className="text-gray-700">تم اكتشاف تحسينات في المحتوى</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              4 خطوات من الرفع إلى الرؤى
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              يعمل PACE AI تلقائيًا — دون أي إعداد
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -top-4 -start-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 pt-8 border border-gray-200 h-full">
                    <Icon className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              لماذا تختار الفرق القانونية والتجارية PACE AI
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              من مراجعة العقود إلى الامتثال، يُسرّع الذكاء الاصطناعي كل سير عمل مستندي
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <Icon className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{benefit.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              مناسب لكل قطاع
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              من الموارد البشرية إلى القانون، ومن المبيعات إلى العقارات — توفّر العلامات التلقائية الوقت في جميع حالات الاستخدام
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{useCase.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            شاهد ذكاء المستندات بالذكاء الاصطناعي أثناء العمل
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            حمّل عقدًا وشاهد PACE AI يستخرج البيانات الوصفية ويحلل البنود ويجيب عن أسئلتك في ثوانٍ.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:bg-gray-50 hover:scale-105 transition-transform"
            >
              جرّب PACE AI مجانًا
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/ar/pricing"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              عرض الخطط والأسعار
            </Link>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <Integrations />
    </div>
  );
}
