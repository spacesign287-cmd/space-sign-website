export default function PrivacyPolicy() {
  const items = [
    {
      title: "我们收集的信息",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a7 7 0 0 1 7 7v3a7 7 0 0 1-7 7 7 7 0 0 1-7-7V9a7 7 0 0 1 7-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 14s1.5-2 4-2 4 2 4 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们收集您提供的个人数据（姓名、电子邮件）、使用数据（IP地址、页面浏览、会话时长）以及Cookie以改善体验。您可以在浏览器中禁用Cookie，但服务的某些部分可能无法正常工作。
        </>
      ),
    },
    {
      title: "如何使用您的数据",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18M12 3v18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们使用数据来运营和改进服务、与您沟通、提供支持、执行政策并遵守法律义务。促销消息是可选的，您可以选择退出。
        </>
      ),
    },
    {
      title: "数据保留",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
          <path d="M8 8h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>我们仅在业务、法律或合规目的所需的时间内保留个人数据，并在不再需要时将其删除。</>,
    },
    {
      title: "数据安全",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们实施合理的技术和组织措施（加密、访问控制）来保护数据。没有任何互联网传输是完全安全的；无法保证绝对安全。
        </>
      ),
    },
    {
      title: "您的权利",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 20v-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          您可以访问、更正或请求删除您的个人数据，并在适用的情况下撤回同意。如需行使权利，请联系{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>。
        </>
      ),
    },
    {
      title: "第三方服务",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>我们可能会与值得信赖的第三方提供商（分析、托管、支付如Stripe）共享数据，他们按照自己的隐私条款运营。</>,
    },
    {
      title: "儿童隐私",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          本服务不面向18岁以下的儿童。如果您认为未成年人提供了个人数据，请联系{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a> 以请求删除。
        </>
      ),
    },
    {
      title: "国际传输",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M2 12h20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 2v20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>数据可能在您所在国家/地区之外进行处理或存储。使用本服务即表示您同意在应用适当保障措施的情况下进行此类传输。</>,
    },
    {
      title: "本政策的更新",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12a9 9 0 1 0 9-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 3v9h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们可能会定期更新本隐私政策。重大更改将通过电子邮件或网站通知进行沟通。最新版本可在{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/chinese/termspolicy/privacypolicy">space-sign.ai/chinese/termspolicy/privacypolicy</a> 查看。
        </>
      ),
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.04),transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 pt-32 pb-12">
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 shadow-xl">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 2l3 3 4 1-1 4 3 3-3 3-1 4-4-1-3 3-3-3-4 1 1-4-3-3 3-3 1-4 4 1 3-3z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">隐私政策</h1>
          <p className="mt-3 text-sm text-gray-500">生效日期：2025年8月6日</p>
        </div>

        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              我们尊重您的隐私。本政策说明SPACE‑SIGN在您使用 {" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/chinese">
                space-sign.ai
              </a>{" "} 时收集哪些个人信息、我们如何使用和保护这些信息，以及您对数据的选择权。
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          {items.map((it) => (
            <article key={it.title} className="group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  {it.svg}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{it.body}</p>
                </div>

                <div className="ml-4 flex items-start">
                  <div className="h-8 w-1 rounded-full bg-sky-200" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <div className="rounded-2xl bg-gradient-to-br from-sky-900/95 via-indigo-900/95 to-purple-900/95 text-white shadow-2xl border border-indigo-700/30 p-8">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="rounded-full bg-white/10 p-3">
                  <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 8.5l-9 6-9-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-semibold">对隐私有疑问？</h3>
              <p className="mt-3 text-sm text-white/85">如有隐私相关的咨询，请通过以下地址联系我们。</p>

              <a
                href="mailto:info@spaceaiapp.com"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-3 text-white font-semibold shadow-lg transition-transform transform hover:-translate-y-0.5"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 8.5l-9 6-9-6" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                info@spaceaiapp.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-gray-400">© {new Date().getFullYear()} SPACE‑SIGN · <span className="text-gray-500">生效日期：2025年8月6日</span></div>
      </div>
    </section>
  );
}
