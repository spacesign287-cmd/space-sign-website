'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AILayerShowcase from '@/components/ar/AILayerShowcase';
import {
  Building2,
  Users,
  Shield,
  Server,
  DollarSign,
  Headphones,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Globe,
  Lock,
  Zap,
  TrendingUp,
} from 'lucide-react';

export default function EnterprisePage() {
  const features = [
    {
      icon: Users,
      title: 'مدير حساب مخصص',
      description: 'احصل على مدير نجاح مؤسسي شخصي يفهم أعمالك ويضمن تنفيذًا سلسًا ودعمًا مستمرًا.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: 'تكامل IAM متقدم',
      description: 'تكامل سلس مع أنظمة إدارة الهوية والوصول الحالية لديك لتحقيق الأمان والامتثال على مستوى المؤسسات.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Server,
      title: 'خيارات النشر المحلي',
      description: 'انشر Space Sign على بنيتك التحتية لتحقيق أقصى قدر من التحكم والأمان والامتثال لمتطلبات إقامة البيانات.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: DollarSign,
      title: 'تسعير حسب الاستخدام',
      description: 'نموذج تسعير مرن يعتمد على استخدامك، مع خصومات كبيرة للمؤسسات ذات الأحجام الكبيرة.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Headphones,
      title: 'دعم متقدم 24/7/365',
      description: 'دعم فني على مدار الساعة وطوال أيام الأسبوع، وقنوات دعم مؤسسية مخصصة وأوقات استجابة مضمونة.',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'أمان على مستوى المؤسسات',
      description: 'تشفير بمستوى البنوك وامتثال SOC 2 وميزات أمنية متقدمة تحمي مستنداتك الحساسة.',
    },
    {
      icon: Globe,
      title: 'امتثال عالمي',
      description: 'يلبي المعايير الدولية بما في ذلك GDPR وHIPAA واللوائح القطاعية العالمية.',
    },
    {
      icon: Zap,
      title: 'أداء قابل للتوسع',
      description: 'تعامل مع ملايين المستندات بتوافر عالٍ وأداء ينمو مع أعمالك.',
    },
    {
      icon: Lock,
      title: 'حوكمة متقدمة',
      description: 'مسارات تدقيق شاملة وسياسات احتفاظ وتحكم في سير العمل لتحقيق الامتثال التنظيمي الكامل.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-28 pb-20">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-4 py-2">
                <Building2 className="h-5 w-5 text-purple-400" />
                <span className="text-sm font-semibold text-purple-300">حلول المؤسسات</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
            >
              حلول شاملة لـ{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                المؤسسات الكبيرة
              </span>
              {' '}مصممة خصيصًا لاحتياجاتك
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-xl text-gray-300 max-w-3xl mx-auto"
            >
              حوّل سير عمل مستنداتك باستخدام حلول التوقيع الإلكتروني وإدارة الاتفاقيات على مستوى المؤسسات. مصممة للمؤسسات ذات متطلبات الامتثال المعقدة والمعالجة عالية الحجم والعمليات الحيوية.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/chinese/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:scale-105 transition-transform"
              >
                احجز عرضًا للمؤسسات
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                تواصل مع فريق المؤسسات
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY ENTERPRISE */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              لماذا تختار Space Sign للمؤسسات؟
            </h2>
            <p className="text-lg text-gray-600">
              تواجه المؤسسات الكبيرة تحديات فريدة. صُممت حلولنا المؤسسية لمعالجتها مباشرة، مع توفير الأمان وقابلية التوسع والدعم الذي يحتاجه عملك.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-3">
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE IMAGES */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              شاهد الميزات المؤسسية أثناء العمل
            </h2>
            <p className="text-lg text-gray-600">
              تعرّف على كيف تحوّل واجهتنا المتطورة سير عمل المستندات المعقد إلى تجربة سلسة وبديهية.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* First Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise.png"
                  alt="واجهة Space Sign للمؤسسات تعرض حقول التوقيع"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  سحر التوقيع بالسحب والإفلات
                </h3>
                <p className="text-gray-600">
                  شاهد مستقبل توقيع المستندات: ضع حقول التوقيع ومربعات النص والعناصر التفاعلية بسهولة عبر واجهتنا الثورية للسحب والإفلات. عالج آلاف المستندات بدقة فائقة وسرعة البرق.
                </p>
              </div>
            </motion.div>

            {/* Second Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise2.png"
                  alt="واجهة Space Sign للمؤسسات تعرض حقول النموذج المتاحة"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  مكتبة حقول النماذج الشاملة
                </h3>
                <p className="text-gray-600">
                  أطلق العنان لإمكانيات غير محدودة مع مكتبة الحقول الشاملة لدينا: إدخال نصي ذكي وقوائم منسدلة ديناميكية ومربعات اختيار ذكية وقواعد تحقق مخصصة. أنشئ نماذج تتكيف مع الاحتياجات الفريدة لمؤسستك.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="طبقة ذكاء اصطناعي مؤسسية لكل سير عمل"
        description="تُبقي الدردشة مع المستندات أقسام الأعمال متوافقة، ويغذي تحليل المستندات لوحات الحوكمة، وتُسرّع الدردشة مع التحليلات التصعيد، وتوفر إبرازات نتائج البحث دليلًا فوريًا لفرق المخاطر — كل ذلك داخل SpaceSign."
        align="left"
        bullets={[
          'اربط أذونات الذكاء الاصطناعي بمجموعات IAM الحالية لديك واحتفظ بسجلات قابلة للتدقيق.',
          'اكشف نتائج الذكاء الاصطناعي عبر API/webhook لإبقاء الأنظمة اللاحقة متزامنة.',
        ]}
        className="bg-gray-50"
      />

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ميزات حصرية للمؤسسات
            </h2>
            <p className="text-lg text-gray-600">
              تتضمن خططنا المؤسسية كل ما تحتاجه لإدارة المستندات الحيوية، بالإضافة إلى ميزات حصرية مصممة للعمليات واسعة النطاق.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-purple-500 to-pink-500"></div>
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} p-4 mb-6`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              هل أنت مستعد لتحويل سير عمل مستندات مؤسستك؟
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              انضم إلى المؤسسات الرائدة عالميًا التي تثق بـ Space Sign لتلبية احتياجات إدارة مستنداتها الحيوية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/chinese/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-purple-600 shadow-lg hover:scale-105 transition-transform"
              >
                <Sparkles className="h-5 w-5" />
                احصل على عرض للمؤسسات
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                اتصل بـ +65 8611 1900
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
