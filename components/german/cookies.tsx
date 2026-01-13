'use client';
import { Mail } from 'lucide-react';
import { useState } from 'react';

type Pref = { title: string; description: string; enabled: boolean };
const defaultPreferences: Pref[] = [
  { title: '必要Cookie', description: '保持产品安全、加载仪表板并记住会话状态所必需的。无法在生产环境中禁用，但您可以在这里模拟。', enabled: true },
  { title: '分析Cookie', description: '帮助我们了解使用模式，以便优化流程和提高可靠性。', enabled: false },
  { title: '营销Cookie', description: '用于提供相关的产品更新并衡量我们营销活动的有效性。', enabled: false },
  { title: '偏好Cookie', description: '存储语言、主题和通知选择，使工作空间感觉更个性化。', enabled: false },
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
        className={`relative ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow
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
  { heading: '我们如何使用Cookie', body: 'SpaceSign使用第一方和第三方Cookie进行身份验证请求、防止欺诈、记住偏好并分析匿名的产品使用情况。Cookie可能会在您的会话期间持续存在，或者直到它们自动过期。' },
  { heading: '控制Cookie', body: '大多数浏览器允许您完全清除或阻止Cookie。请注意，禁用必要Cookie将影响您签署文档或访问仪表板的能力。对于分析/营销Cookie，您可以通过应用内偏好中心或调整浏览器设置来选择退出。' },
  { heading: '数据保留', body: 'Cookie标识符仅在其服务于合法的业务或法律目的时才会存储。我们定期清理或匿名化数据，以遵守GDPR和CCPA等全球隐私法规。' },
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
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Cookie政策</h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">了解我们如何使用Cookie和类似技术来提供安全的签名体验和个性化工作流程。</p>
          <p className="text-sm text-gray-500">最后更新：2025年6月8日</p>
        </header>

        <section className="rounded-3xl bg-white shadow-xl border border-gray-100 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Cookie偏好</h2>
           <p className="text-sm text-gray-500">选择我们使用哪些Cookie。您的选择会立即生效。</p>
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
            需要帮助或想要行使您的隐私权？请联系我们的数据保护官：{''}
            <Mail className="inline h-4 w-4 mr-1 text-indigo-600" />
            <a href="mailto:privacy@spacesign.ai" className="font-semibold text-indigo-700 ">privacy@spacesign.ai</a>。
          </div>
        </section>
      </div>
    </section>
  );
}
