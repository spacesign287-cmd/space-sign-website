export default function TermsAndConditions() {
  const items = [
    {
      title: "账户与访问",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20v-1a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          要访问某些功能，您可能需要创建账户。请提供准确的信息并保护好您的凭证安全。您对账户上的所有活动负责——如果怀疑存在未经授权的访问，请立即通过{" "}
          <a
            className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors"
            href="mailto:info@spaceaiapp.com"
          >
            info@spaceaiapp.com
          </a>{" "}
          通知我们。如果您代表组织行事，请确保您有权约束该组织。
        </>
      ),
    },
    {
      title: "资格要求",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 8c0 4.418 3.582 8 8 8s8-3.582 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>您必须年满18周岁并具有法律能力签订具有约束力的协议才能使用本服务。</>,
    },
    {
      title: "服务使用",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          您获得使用本服务的有限、非独占、不可转让的许可。您同意不复制、修改、抓取、逆向工程或将服务用于非法或欺骗性活动，或冒充他人。
        </>
      ),
    },
    {
      title: "用户内容",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          您保留对所上传内容的所有权。通过提交内容，您授予SPACE‑SIGN全球范围内免版税的许可，以托管、展示和使用该内容来提供和改进服务。请确保您的内容符合法律和第三方权利。
        </>
      ),
    },
    {
      title: "AI生成的输出",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l2.09 6.26L20 10l-5 3.64L16.18 20 12 16.9 7.82 20 9 13.64 4 10l5.91-1.74L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          本服务可能会生成AI输出。在依赖或分享输出之前，请验证其准确性和合法性。不要使用AI输出进行误导、冒充或违反法律。
        </>
      ),
    },
    {
      title: "付款与订阅",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      body: (
        <>
          某些功能需要付费订阅。账单通过安全的第三方提供商（如Stripe）处理。订阅会自动续订，除非取消；除法律要求外，付款不予退款。价格详见{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/chinese/pricing">
            space-sign.ai/chinese/pricing
          </a>。
        </>
      ),
    },
    {
      title: "隐私与安全",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们重视您的隐私——请查看我们的隐私政策了解详情。我们实施合理的安全措施，但无法保证绝对保护。
        </>
      ),
    },
    {
      title: "责任限制",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          在法律允许的最大范围内，SPACE‑SIGN对间接、附带或后果性损害不承担责任。我们的总责任不超过100美元或您在过去12个月内支付的金额（以较高者为准）。
        </>
      ),
    },
    {
      title: "适用法律与争议解决",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 11h14l-7-8-7 8z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 21h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          本条款受印度法律管辖。双方应首先尝试友好解决；未解决的争议将根据1996年《仲裁与调解法》在印度喀拉拉邦通过具有约束力的仲裁决定。您放弃集体诉讼或陪审团审判的权利。
        </>
      ),
    },
    {
      title: "终止",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          我们可能会暂停或终止违反本条款或滥用服务的账户。
        </>
      ),
    },
    {
      title: "联系方式",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M21 8v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          如有问题：{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>{" "}
          ·{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/chinese">space-sign.ai/chinese</a>
        </>
      ),
    },
  ];

  const contactItem = items.find(it => it.title === "联系方式");
  const mainItems = items.filter(it => it.title !== "联系方式");

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.04),transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 pt-32 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 shadow-xl">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 3v5h5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">服务条款</h1>
          <p className="mt-3 text-sm text-gray-500">最后修改日期：2025年8月6日</p>
        </div>

        {/* Intro */}
        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              本条款管辖您对{" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/chinese">
                space-sign.ai
              </a>{" "}
              以及SPACE‑SIGN提供的相关产品、软件和服务（以下简称"服务"）的使用。使用本服务即表示您接受本条款和我们的隐私政策。
            </p>
          </div>
        </div>

        {/* Cards (all white) */}
        <div className="grid gap-6">
          {mainItems.map((it) => (
            <article
              key={it.title}
              className="group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  {it.svg}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{it.body}</p>
                </div>

                <div className="ml-4 flex items-start">
                  <div className="h-8 w-1 rounded-full bg-indigo-200" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact callout */}
        {contactItem && (
          <div className="mt-10">
            <div className="rounded-2xl bg-gradient-to-br from-purple-900/95 via-indigo-900/95 to-sky-900/95 text-white shadow-2xl border border-indigo-700/30 p-8">
              <div className="max-w-3xl mx-auto text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="rounded-full bg-white/10 p-3">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M21 8.5l-9 6-9-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-semibold">对本条款有疑问？</h3>
                <p className="mt-3 text-sm text-white/85">如对本服务条款有任何疑问，请联系我们。</p>

                <a
                  href="mailto:info@spaceaiapp.com"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-3 text-white font-semibold shadow-lg transition-transform transform hover:-translate-y-0.5"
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
        )}

        <div className="mt-12 text-center text-xs text-gray-400">© {new Date().getFullYear()} SPACE‑SIGN</div>
      </div>
    </section>
  );
}
