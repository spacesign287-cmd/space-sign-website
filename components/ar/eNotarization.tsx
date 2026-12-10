'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Video,
  Lock,
  CheckCircle,
  FileText,
  Users,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/ar/Integrations';
import AILayerShowcase from '@/components/ar/AILayerShowcase';

export default function ChineseENotarization() {
  const features = [
    {
      icon: Video,
      title: 'جلسات توثيق عن بُعد',
      description:
        'توثيق آمن في الوقت الفعلي عبر الصوت/الفيديو المباشر مع تسجيل الأدلة لتحقيق الامتثال القانوني الكامل.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Shield,
      title: 'سجلات مقاومة للتلاعب',
      description:
        'يتضمن كل توثيق ختمًا مشفرًا وسجلات قابلة للتدقيق، لتبقى المستندات قابلة لإثبات عدم تغييرها.',
      color: 'from-slate-700 to-blue-700',
    },
    {
      icon: Lock,
      title: 'التحقق من الهوية',
      description:
        'تحقق متعدد العوامل من الموقّعين (فحص الهوية، فحص المعرفة، خيارات القياس الحيوي) لتلبية قواعد الاختصاص القضائي.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Zap,
      title: 'أتمتة سير عمل التوثيق',
      description:
        'توجيه المستندات إلى كاتب العدل، وجدولة الجلسات، وإصدار حزم التوثيق المكتملة تلقائيًا.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const steps = [
    {
      title: 'الجدولة والتحقق',
      desc: 'اختر وقت الجلسة وتحقق من هوية الموقّعين عبر فحوصات أمنية قبل بدء الجلسة.',
      icon: Clock,
    },
    {
      title: 'التوثيق المباشر',
      desc: 'انضم إلى جلسة توثيق مباشرة تتضمن الفيديو والموقّعين وكاتب عدل حاضر — بما في ذلك التسجيل ومسار التدقيق.',
      icon: Video,
    },
    {
      title: 'الختم والتسليم',
      desc: 'تُختم المستندات وتُوقَّع بالطابع الزمني وتُسلَّم إلى جميع الأطراف. تُخزَّن في خزنة آمنة أو تُصدَّر.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* القسم الرئيسي */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Video className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                  SpaceSign التوثيق الإلكتروني
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                وثّق مستنداتك عن بُعد — آمن ومتوافق وسهل
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                استبدل التوثيق البطيء وجهًا لوجه بتجربة عن بُعد تلبي المعايير القانونية. تحقق من الهويات وسجّل الجلسات وسلّم مستندات مقاومة للتلاعب — كل ذلك على منصة واحدة.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  <Sparkles className="h-4 w-4" />
                  ابدأ مجانًا
                </Link>
                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  عرض الأسعار
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <Image
                src="/images/e-notarization-hero.png"
                alt="واجهة التوثيق الإلكتروني"
                width={600}
                height={450}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* الميزات */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              لماذا تختار التوثيق الإلكتروني من SpaceSign؟
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              آمن ومتوافق وسريع — دون الحاجة لزيارة مكتب التوثيق.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* سير العمل */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              أكمل التوثيق في ثلاث خطوات
            </h2>
            <p className="text-lg text-gray-600">
              سريع وبسيط وصالح قانونيًا.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-indigo-100 mb-4">
                  <step.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* عرض الذكاء الاصطناعي */}
      <AILayerShowcase
        title="مساعدة توثيق ذكية"
        description="يساعدك تحليل المستندات المدعوم بالذكاء الاصطناعي على اكتشاف المشكلات المحتملة قبل التوثيق لضمان سير العمل بسلاسة."
        bullets={[
          'اكتشف تلقائيًا البنود غير المعتادة في المستندات.',
          'تنبيهات ذكية لحقول التوقيع المفقودة.',
          'تحقق من سلامة المستندات في الوقت الفعلي.',
        ]}
        align="left"
      />

      {/* التكاملات */}
      <Integrations />

      {/* دعوة لاتخاذ إجراء */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-sky-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            هل أنت مستعد لاستخدام التوثيق عن بُعد؟
          </h2>
          <p className="text-lg text-indigo-100 mb-8">
            وثّق مستنداتك بأمان وامتثال في أي وقت ومن أي مكان.
          </p>
          <Link
            href="https://sign.pmspace.ai/signin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-lg font-semibold text-indigo-600 shadow-lg hover:bg-gray-50 transition-colors"
          >
            <Sparkles className="h-5 w-5" />
            ابدأ مجانًا
          </Link>
        </div>
      </section>
    </div>
  );
}
