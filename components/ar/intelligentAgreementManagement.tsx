'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AILayerShowcase from '@/components/ar/AILayerShowcase';
import {
  Brain,
  Zap,
  FileText,
  Shield,
  CheckCircle,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/ar/Integrations';

export default function IntelligentAgreementManagement() {
  const features = [
    {
      icon: Brain,
      title: 'ذكاء مستندات مدعوم بالذكاء الاصطناعي',
      description:
        'استخراج تلقائي للبنود والالتزامات والتواريخ والمخاطر، ليقضي الفريق وقته في اتخاذ إجراءات بناءً على الرؤى بدلًا من البحث عنها.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Zap,
      title: 'تنسيق آلي لدورة الحياة',
      description:
        'حوّل النتائج إلى إجراءات: توجيه الموافقات وإطلاق التجديدات وإنشاء المهام — كل ذلك آلي وقابل للتدقيق.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'مكتبة القوالب والبنود',
      description:
        'وحّد الصياغة باستخدام قوالب ومقتطفات بنود قابلة لإعادة الاستخدام لتقليل المخاطر وتسريع الكتابة.',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Shield,
      title: 'الحوكمة والامتثال',
      description:
        'طبّق قواعد الاحتفاظ وبوابات الموافقة والتحكم في المراجعات لتلتزم الاتفاقيات بالسياسات الداخلية والتنظيمية.',
      color: 'from-slate-700 to-blue-700',
    },
  ];

  const benefits = [
    {
      title: 'مراجعة أسرع',
      text: 'قلّل وقت المراجعة عبر إبرازات الذكاء الاصطناعي وقوائم العمل القائمة على الأدوار — ووقّع الاتفاقيات بسرعة أكبر.',
      icon: CheckCircle,
    },
    {
      title: 'تقليل المخاطر',
      text: 'اكتشف البنود غير المعيارية والالتزامات الخفية والموافقات المفقودة قبل أن تصبح مشكلة.',
      icon: Shield,
    },
    {
      title: 'خفض التكاليف',
      text: 'أتمت المهام المتكررة والتذكيرات والتجديدات لتقليل العمل اليدوي ونفقات الإدارة.',
      icon: Zap,
    },
  ];

  const steps = [
    {
      title: 'الاستلام',
      desc: 'استورد العقود من المستودع أو البريد الإلكتروني أو عبر الرفع — يقوم النظام بتوحيدها وفهرستها.',
      icon: FileText,
    },
    {
      title: 'التحليل',
      desc: 'يقرأ الذكاء الاصطناعي الالتزامات والتواريخ والمخاطر ويعرض للمراجعين أهم العناصر.',
      icon: Brain,
    },
    {
      title: 'الإجراء والأتمتة',
      desc: 'أنشئ مسارات الموافقة والتجديدات والالتزامات كمهام وإشعارات آلية.',
      icon: Zap,
    },
  ];

  const faq = [
    {
      q: 'ما هي إدارة الاتفاقيات الذكية (IAM)؟',
      a: 'تجمع IAM بين الذكاء الاصطناعي والأتمتة والحوكمة لإدارة دورة حياة العقد الكاملة — من الصياغة والمراجعة إلى التوقيع والتخزين والتجديد. وهي تحوّل الاتفاقيات من ملفات ثابتة إلى سير عمل أعمال قابل للتنفيذ.',
    },
    {
      q: 'كيف يحسّن الذكاء الاصطناعي مراجعة العقود؟',
      a: 'يبرز الذكاء الاصطناعي البنود الرئيسية ويستخرج التواريخ والالتزامات ويحدد الصياغة المحفوفة بالمخاطر ويقترح بدائل معيارية، ليركز المراجعون على القرارات بدلًا من البحث في المستندات.',
    },
    {
      q: 'هل IAM آمنة ومتوافقة؟',
      a: 'نعم. تطبق SpaceSign التشفير أثناء النقل والتخزين والتحكم في الوصول القائم على الأدوار ومسارات تدقيق مقاومة للتلاعب وسياسات احتفاظ قابلة للتكوين لتلبية المتطلبات القانونية والتنظيمية.',
    },
    {
      q: 'هل يمكن ربط IAM بأنظمتنا؟',
      a: 'تتكامل SpaceSign مع CRM ومخازن المستندات ومنصات سير العمل. يمكنك مزامنة البيانات الوصفية ودفع ملفات PDF الموقّعة وإطلاق عمليات الأعمال عبر موصلات جاهزة أو API الخاص بنا.',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Brain className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">SpaceSign IAM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                إدارة الاتفاقيات الذكية — حوّل العقود إلى نتائج
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                استخدم الذكاء الاصطناعي للعثور على ما يهم، وأتمت الإجراءات على نطاق واسع، وقلّل المخاطر عبر الحوكمة. تسرّع SpaceSign IAM الصفقات وتقلل التكاليف وتحافظ على تحكم الفريق القانوني.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  جرّب IAM مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  الخطط والتسعير
                </Link>
              </div>

              {/* benefit micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="rounded-2xl p-4 bg-white border border-gray-100 shadow-sm flex gap-3 items-start"
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-50 to-white">
                        <Icon className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{b.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{b.text}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/iam2.png"
                  alt="معاينة إدارة الاتفاقيات الذكية"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div
                className="absolute -bottom-8 start-6 end-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">الذكاء الاصطناعي يبرز في ثوانٍ</div>
                    <div className="text-xs text-gray-500 mt-1">استخراج تلقائي للبنود والالتزامات وتواريخ التجديد ليتحرك الفريق بسرعة أكبر.</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/chinese/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    عرض الخطط
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="ذكاء مستندات قادر على الإجابة"
        description="شغّل تحليل المستندات فور وصول العقد، واستكشف كل رؤية عبر الدردشة مع المستندات، وواصل التعمق عبر الدردشة مع التحليلات، واعرض النتائج بإبرازات الذكاء الاصطناعي في البحث الشامل."
        variant="dark"
        align="left"
        bullets={[
          'ترث الأمان من ضوابط وصول IAM ومسارات التدقيق غير القابلة للتغيير.',
          'تستشهد الردود بالبنود الأساسية ليتمكن الفريق القانوني من الوثوق بكل ملخص.',
        ]}
        className="mt-0"
      />

      {/* SHOWCASE SECTION */}
      <section className="py-12 bg-gradient-to-br from-indigo-50 to-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">تفاعل ذكاء اصطناعي حقيقي</span>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                اختبر قوة ذكاء المستندات المدعوم بالذكاء الاصطناعي
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                تخيّل أنك تتحدث إلى عقدك كما لو كنت تتحدث إلى خبير قانوني. يحلل ذكاؤنا الاصطناعي المستندات في الوقت الفعلي، ويستخرج البنود والالتزامات والمخاطر الرئيسية، ويجيب على أسئلتك فورًا. تُظهر لقطة الشاشة هذه تفاعلًا مباشرًا يحدد فيه الذكاء الاصطناعي تواريخ التجديد المهمة ويحدد المشكلات المحتملة ويقدم رؤى قابلة للتنفيذ — كل ذلك من محادثة بسيطة.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">رؤى فورية</div>
                    <div className="text-sm text-gray-600">احصل على إجابات للأسئلة المعقدة دون مراجعة يدوية.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">كشف المخاطر</div>
                    <div className="text-sm text-gray-600">إبراز تلقائي للبنود غير المعيارية والالتزامات الخفية.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">تعزيز الكفاءة</div>
                    <div className="text-sm text-gray-600">قلّل وقت المراجعة من ساعات إلى دقائق بمساعدة الذكاء الاصطناعي.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <Image
                  src="/images/showcase.jpg"
                  alt="دردشة الذكاء الاصطناعي مع مستند العقد - تُظهر فعالية إدارة الاتفاقيات الذكية"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE (Fixed) */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">اختبر سير العمل</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              شاهد كيف تبسّط نماذجنا الذكية معالجة المستندات والأتمتة.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-4xl border border-gray-100">
              <video
                className="w-full h-auto object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/gifs/sign.mp4" type="video/mp4" />
                متصفحك لا يدعم علامة الفيديو.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-10 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">ماذا تفعل IAM لأعمالك</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              تجمع بين الذكاء وأتمتة العمليات والحوكمة لإزالة الاختناقات اليدوية وتقليل المخاطر القانونية.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm"
                >
                  <div className={`rounded-lg p-2.5 bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 max-w-lg">{f.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IAM IN ACTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">كيف تعمل إدارة الاتفاقيات الذكية في 3 خطوات</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">من الاستلام إلى الإجراء — عملية بسيطة وقابلة للتدقيق.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }} className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2.5">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{s.title}</h4>
                  <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">الأسئلة الشائعة</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">أسئلة شائعة حول إدارة الاتفاقيات الذكية.</p>
          </div>

          <div className="space-y-3">
            {faq.map((f, i) => (
              <motion.div
                layout
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                key={f.q}
                className="rounded-lg border border-gray-100 bg-white shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-content-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-4 text-start"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{f.q}</div>
                  </div>

                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="text-gray-400"
                    aria-hidden
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      id={`faq-content-${i}`}
                      key={`content-${i}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="px-4 pb-4 text-gray-600 text-sm"
                    >
                      <div className="pt-2">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS & TRUST */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">التكامل والثقة</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">اربط IAM بأنظمتك وحافظ على سلامة الحوكمة.</p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">هل أنت مستعد لجعل العقود تخدم أعمالك؟</h3>
                <p className="mt-2 text-white/90">ابدأ نسخة تجريبية مجانية، أو احجز عرضًا توضيحيًا، أو استكشف الخطط لتعرف كيف تسرّع IAM اتفاقياتك.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  ابدأ مجانًا
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  عرض التسعير
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
