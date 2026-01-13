import { FileText, Sparkles, Users } from 'lucide-react';

export default function ChineseFeaturesShowcase() {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Main Heading with improved styling */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">强大功能</span>
          </div>
          <h2 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl">
            使用{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Space Sign
            </span>
            {' '}做更多
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            使用强大的签名和协作工具简化您的文档工作流程
          </p>
        </div>

        {/* Feature Cards */}
        <div className="space-y-24">
          {/* Feature 1: Signing */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1">
                <div className="h-2 w-2 rounded-full bg-green-600"></div>
                <span className="text-xs font-bold uppercase tracking-wider text-green-700">
                  签署
                </span>
              </div>
              <h3 className="text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
                创建、发送、签署文档
                <br />
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  轻松自如，如同魔法
                </span>
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                签署简单的文档应该很容易，签署复杂的文档也应该同样容易。
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                使用我们易于使用的界面定义从草稿到签署的工作流程。
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-purple-200 to-blue-200 opacity-30 blur-2xl"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 shadow-2xl">
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-2">
                      <FileText className="h-6 w-6 text-green-600" />
                    </div>
                    <span className="font-bold text-gray-900">
                      感谢您签署文档！
                    </span>
                  </div>
                  <div className="mb-6 text-sm leading-relaxed text-gray-600">
                    您将收到已签署文档的电子邮件副本。我们会尽快与您联系。
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div
                      className="mb-2 text-4xl font-bold text-gray-900"
                      style={{ fontFamily: 'cursive' }}
                    >
                      张伟
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                    <span>来自：Space Sign</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Teams */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-blue-200 to-purple-200 opacity-30 blur-2xl"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <span className="text-sm font-semibold text-gray-700">个人</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 font-bold text-white shadow-lg">
                      张
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">张伟</div>
                      <div className="text-sm text-gray-500">个人账户</div>
                    </div>
                    <div className="ml-auto rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-1.5 text-xs font-bold text-white shadow-md">
                      您
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-700">团队</span>
                      <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500 text-xl font-bold text-white shadow-lg transition-all hover:scale-110 hover:shadow-xl">
                        +
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 p-3 transition-all hover:shadow-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">星际战士</div>
                          <div className="text-sm text-gray-600">所有者</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 rounded-lg bg-gradient-to-r from-orange-50 to-orange-100 p-3 transition-all hover:shadow-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
                          <FileText className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">法务部</div>
                          <div className="text-sm text-gray-600">成员</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 space-y-6 lg:order-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1">
                <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  团队
                </span>
              </div>
              <h3 className="text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  创建和管理团队
                </span>
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                让所有人加入并在团队间无缝扩展。在保护私人文档安全的同时协作签署工作流程。使用 Space Sign 赋能您的团队。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
