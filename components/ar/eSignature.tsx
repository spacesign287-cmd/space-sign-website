'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Signature,
  CheckCircle,
  Lock,
  Zap,
  FileText,
  Users,
  Sparkles,
  Clock,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/ar/Integrations';
import AILayerShowcase from '@/components/ar/AILayerShowcase';

export default function ChineseESignature() {
  const features = [
    {
      icon: Signature,
      title: 'منشئ التوقيع اليدوي وتوقيع PDF',
      description:
        'أنشئ توقيعات رقمية عبر الإنترنت باستخدام منشئ التوقيع اليدوي المتقدم لدينا. ارسم توقيعك ووقّع ملفات PDF فورًا — صالح قانونيًا وجاهز للتدقيق على جميع الأجهزة.',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Lock,
      title: 'أمان على مستوى المؤسسات',
      description:
        'تشفير ومسارات تدقيق مقاومة للتلاعب وتحقق متقدم من هوية الموقّعين لحماية كل اتفاقية.',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Zap,
      title: 'أتمتة سير عمل الموافقات',
      description:
        'أنشئ توجيهًا شرطيًا وتذكيرات وخطوات آلية لتنتقل الاتفاقيات بشكل أسرع وبجهد يدوي أقل.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'القوالب والإرسال الجماعي',
      description:
        'احفظ قوالب للاتفاقيات المتكررة وأرسلها إلى عدة مستلمين بعملية واحدة.',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const steps = [
    {
      title: 'التحضير',
      desc: 'ارفع اتفاقيتك أو أنشئها، وأضف الحقول والمستلمين في ثوانٍ.',
      icon: FileText,
    },
    {
      title: 'الإرسال',
      desc: 'أرسل عبر البريد الإلكتروني أو الرسائل النصية أو رابط مباشر — ويمكن للمستلمين التوقيع على أي جهاز.',
      icon: Sparkles,
    },
    {
      title: 'الإكمال',
      desc: 'استلم مستندات موقّعة ومختومة بالطابع الزمني وقابلة للتدقيق، جاهزة للتخزين أو المعالجة.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* القسم الرئيسي */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Signature className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  SpaceSign التوقيع الإلكتروني
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                برنامج التوقيع الإلكتروني وتوقيع PDF | SpaceSign
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                أنشئ توقيعات رقمية باستخدام منشئ التوقيع اليدوي المتقدم لدينا. ارسم توقيعك ووقّع ملفات PDF عبر الإنترنت فورًا. توقيعات إلكترونية قانونية للشركات الحديثة — سريعة وآمنة وقابلة للتدقيق بالكامل.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  ابدأ مجانًا
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/chinese/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  عرض الخطط والأسعار
                </Link>
              </div>

              {/* بطاقات المزايا */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Zap className="h-6 w-6 text-emerald-500" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">موافقات آلية</div>
                      <div className="text-xs text-gray-500">قلّل الخطوات اليدوية عبر التوجيه الذكي والتذكيرات.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">جرّب قالبًا وأرسل اتفاقيتك الأولى في غضون دقيقتين.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Lock className="h-6 w-6 text-sky-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">أمان على مستوى المؤسسات</div>
                      <div className="text-xs text-gray-500">تشفير ومسارات تدقيق وتحقق من الموقّعين.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">يلبي احتياجات الأعمال والقانون — خيارات مصادقة قابلة للتكوين.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Users className="h-6 w-6 text-violet-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">تكامل مع بنيتك التقنية</div>
                      <div className="text-xs text-gray-500">يتكامل مع CRM وأدوات التخزين وسير العمل.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">موصلات جاهزة وAPI قوي للحفاظ على تدفق البيانات.</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/esign1.png"
                  alt="شخص يوقّع مستندًا على الهاتف المحمول وسطح المكتب"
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
                  <Shield className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">رؤى التوقيع والتدقيق</div>
                    <div className="text-xs text-gray-500 mt-1">
                      استلم مسارات تدقيق مقاومة للتلاعب وبيانات IP وأجهزة الموقّعين وشهادات قابلة للتنزيل — لإبقاء كل اتفاقية قابلة للتحقق.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/chinese/pricing"
                    className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50 transition shadow-sm"
                  >
                    عرض الخطط
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* كيف يعمل */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              وقّع في ثلاث خطوات
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              من التحضير إلى الإكمال، العملية بأكملها بسيطة وسريعة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative rounded-2xl p-6 bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="absolute -top-4 start-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  <Icon className="h-12 w-12 text-purple-600 mb-4 mt-2" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* تفاصيل الميزات */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              ميزات قوية وتجربة بسيطة
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              كل ما تحتاجه لتحريك الاتفاقيات بسرعة وأمان.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* عرض الذكاء الاصطناعي */}
      <AILayerShowcase
        title="SpaceSign AI مع كل اتفاقية"
        description="الدردشة مع المستندات وتحليل البنود والمتابعة الحوارية وإبرازات البحث في المستودع أصبحت الآن مدمجة في SpaceSign، ليتمكن الفريق من الانتقال من الرفع إلى الحصول على إجابة في ثوانٍ."
        bullets={[
          'اقتبس كل رسالة بأمان عبر مراجع جاهزة للتدقيق.',
          'اكتشف العوائق قبل التسليم عبر رؤى المخاطر الآلية.',
          'ابدأ تجربة الذكاء الاصطناعي مباشرة من أي غرفة صفقات أو قالب.',
        ]}
        align="left"
      />

      {/* التكاملات */}
      <Integrations />

      {/* دعوة لاتخاذ إجراء */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            هل أنت مستعد لتسريع عملية اتفاقياتك؟
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            ابدأ الآن وأرسل اتفاقيتك الأولى في دقائق. لا حاجة لبطاقة ائتمان.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:scale-[1.02] transition-transform"
            >
              ابدأ مجانًا
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/chinese/request-a-demo"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              احجز عرضًا توضيحيًا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
