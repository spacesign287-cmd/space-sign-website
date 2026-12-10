'use client';
import { Mail } from 'lucide-react';
import { useState } from 'react';

type Pref = { title: string; description: string; enabled: boolean };
const defaultPreferences: Pref[] = [
  { title: 'ملفات تعريف الارتباط الضرورية', description: 'ضرورية للحفاظ على أمان المنتج وتحميل لوحة التحكم وتذكّر حالة الجلسة. لا يمكن تعطيلها في بيئة الإنتاج، لكن يمكنك محاكاتها هنا.', enabled: true },
  { title: 'ملفات تعريف الارتباط التحليلية', description: 'تساعدنا على فهم أنماط الاستخدام حتى نتمكن من تحسين العمليات وزيادة الموثوقية.', enabled: false },
  { title: 'ملفات تعريف الارتباط التسويقية', description: 'تُستخدم لتقديم تحديثات منتجات ذات صلة وقياس فعالية حملاتنا التسويقية.', enabled: false },
  { title: 'ملفات تعريف الارتباط الخاصة بالتفضيلات', description: 'تخزّن اختيارات اللغة والمظهر والإشعارات لجعل مساحة العمل أكثر تخصيصًا.', enabled: false },
];


function ToggleSwitch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
       className={`group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors
        ${on ? 'border-purple-500 bg-gradient-to-r from-purple-800 to-purple-900 shadow-inner' : 'border-gray-300 bg-white'}
        focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 rounded-full transition-opacity pointer-events-none
          ${on ? 'opacity-100 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.35),transparent_65%)]' : 'opacity-0'}`}
      />
      <span
        aria-hidden
        className={`relative ms-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow
          transition-transform duration-300 ease-out
          ${on ? 'translate-x-3' : 'translate-x-0'}`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full transition-colors
            ${on ? 'bg-gradient-to-r from-purple-800 to-fuchsia-700' : 'bg-gray-300 group-hover:bg-gray-400'}`}
        />
      </span>
    </button>
  );
}

const policySections = [
  { heading: 'كيف نستخدم ملفات تعريف الارتباط', body: 'يستخدم SpaceSign ملفات تعريف الارتباط الخاصة بطرف أول وأطراف ثالثة لمصادقة الطلبات ومنع الاحتيال وتذكّر التفضيلات وتحليل استخدام المنتج بشكل مجهول. قد تستمر ملفات تعريف الارتباط طوال جلستك أو حتى تنتهي صلاحيتها تلقائيًا.' },
  { heading: 'التحكم في ملفات تعريف الارتباط', body: 'تتيح لك معظم المتصفحات مسح ملفات تعريف الارتباط أو حظرها بالكامل. يُرجى ملاحظة أن تعطيل ملفات تعريف الارتباط الضرورية سيؤثر على قدرتك على توقيع المستندات أو الوصول إلى لوحة التحكم. أما ملفات تعريف الارتباط التحليلية/التسويقية، فيمكنك إلغاء الاشتراك فيها عبر مركز التفضيلات داخل التطبيق أو بتعديل إعدادات المتصفح.' },
  { heading: 'الاحتفاظ بالبيانات', body: 'لا يتم تخزين معرّفات ملفات تعريف الارتباط إلا طالما كانت تخدم غرضًا تجاريًا أو قانونيًا مشروعًا. نقوم بمسح البيانات أو إخفاء هويتها بانتظام للامتثال للوائح الخصوصية العالمية مثل GDPR وCCPA.' },
];

export default function Cookies() {
  const [preferences, setPreferences] = useState<Pref[]>(defaultPreferences);

  const togglePref = (title: string) =>
    setPreferences(p => p.map(pref => pref.title === title ? { ...pref, enabled: !pref.enabled } : pref));

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-indigo-50/60 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_20%,rgba(79,70,229,0.08),transparent_40%),radial-gradient(circle_at_80%_0,rgba(14,165,233,0.08),transparent_35%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 pt-28 pb-16 space-y-12">
        <header className="text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 shadow-lg">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3a9 9 0 1 0 9 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 9.5c.5.5 1.5.5 2 0 .5-.5.5-1.5 0-2-.5-.5-1.5-.5-2 0-.5.5-.5 1.5 0 2ZM7 8h.01M9.5 14.5h.01M13 17h.01" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">سياسة ملفات تعريف الارتباط</h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">تعرّف على كيفية استخدامنا لملفات تعريف الارتباط والتقنيات المشابهة لتقديم تجربة توقيع آمنة وسير عمل مخصص.</p>
          <p className="text-sm text-gray-500">آخر تحديث: 8 يونيو 2025</p>
        </header>

        <section className="rounded-3xl bg-white shadow-xl border border-gray-100 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">تفضيلات ملفات تعريف الارتباط</h2>
           <p className="text-sm text-gray-500">اختر ملفات تعريف الارتباط التي نستخدمها. تسري اختياراتك على الفور.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {preferences.map(pref => (
              <div
                key={pref.title}
                className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-gray-900">{pref.title}</p>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{pref.description}</p>
                  </div>
                  <ToggleSwitch on={pref.enabled} onChange={() => togglePref(pref.title)} label={pref.title} />
                </div>
                
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white shadow-lg border border-gray-100 p-6 sm:p-8 space-y-8">
          {policySections.map(sec => (
            <article key={sec.heading} className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">{sec.heading}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{sec.body}</p>
            </article>
          ))}
          <div className="rounded-2xl bg-indigo-50/70 p-5 text-sm text-gray-700">
            هل تحتاج إلى مساعدة أو ترغب في ممارسة حقوقك المتعلقة بالخصوصية؟ تواصل مع مسؤول حماية البيانات لدينا: {''}
            <Mail className="inline h-4 w-4 me-1 text-indigo-600" />
            <a href="mailto:privacy@spacesign.ai" className="font-semibold text-indigo-700 ">privacy@spacesign.ai</a>.
          </div>
        </section>
      </div>
    </section>
  );
}
