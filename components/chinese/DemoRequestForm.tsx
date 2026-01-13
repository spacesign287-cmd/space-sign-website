'use client';

import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';
import { useState } from 'react';
import { CheckCircle, Loader, AlertCircle, FileSignature, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

// GraphQL Mutation
const CREATE_DEMO_REQUEST = gql`
  mutation CreateDemoRequest($input: CreateDemoRequestInput!) {
    createDemoRequest(input: $input) {
      _id
      firstName
      lastName
      email
      company
      phoneNumber
      companySize
      projectDetails
      formType
    }
  }
`;

export default function ChineseDemoRequest() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    company: '',
    companySize: '',
    projectDetails: '',
    formType: 'SpaceSign-Chinese',
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phoneNumber: '',
  });

  const [createDemoRequest, { loading, error, data }] = useMutation(CREATE_DEMO_REQUEST);

  const isSuccess = !!data;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      phoneNumber: '',
    };
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = '名字是必填项。';
      isValid = false;
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = '姓氏是必填项。';
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = '邮箱是必填项。';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '邮箱格式无效。';
      isValid = false;
    }
    if (!formData.company.trim()) {
      newErrors.company = '公司名称是必填项。';
      isValid = false;
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = '电话号码是必填项。';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await createDemoRequest({ variables: { input: formData } });
    }
  };

  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left Content - Static for SEO */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
              <FileSignature className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">预约演示</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
              使用{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Space Sign
              </span>
              {' '}转变您的文档工作流程
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              加入数千家已彻底改变签署流程的企业。体验具有法律效力的电子签名、无缝集成和企业级安全性的强大功能。
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Shield,
                  title: '银行级安全',
                  desc: '军事级加密，符合全球法规（ESIGN、eIDAS）。',
                },
                {
                  icon: Zap,
                  title: '闪电般快速签署',
                  desc: '在几分钟内发送、签署并完成交易，而不是几天。零学习曲线。',
                },
                {
                  icon: CheckCircle,
                  title: '无缝集成',
                  desc: '与900多个应用程序连接，包括Salesforce、Google Workspace等。',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-blue-100">
                    <item.icon className="h-6 w-6 text-purple-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form - Minimal animations */}
          <motion.div
            className="rounded-3xl border-2 border-purple-200 bg-white p-8 shadow-xl lg:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {isSuccess ? (
              <div className="py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <CheckCircle className="mx-auto mb-6 h-20 w-20 text-green-500" />
                </motion.div>
                <h2 className="mb-2 text-3xl font-bold text-gray-900">已收到请求！</h2>
                <p className="text-lg text-gray-600">
                  我们的团队将在24小时内与您联系，安排您的个性化演示。
                </p>
              </div>
            ) : (
              <>
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  安排您的个性化演示
                </h2>
                <p className="mb-8 text-gray-600">
                  亲眼见证 Space Sign 的强大功能。让我们讨论您的独特需求。
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  {/* First + Last Name */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        名字*
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                          errors.firstName ? 'border-red-400' : 'border-gray-200'
                        }`}
                        placeholder="输入您的名字"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        姓氏*
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                          errors.lastName ? 'border-red-400' : 'border-gray-200'
                        }`}
                        placeholder="输入您的姓氏"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mt-6">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      工作邮箱*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.email ? 'border-red-400' : 'border-gray-200'
                      }`}
                      placeholder="您的工作邮箱"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="mt-6">
                    <label
                      htmlFor="phoneNumber"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      电话号码*
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.phoneNumber ? 'border-red-400' : 'border-gray-200'
                      }`}
                      placeholder="您的电话号码"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-sm text-red-500">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="mt-6">
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      公司名称*
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.company ? 'border-red-400' : 'border-gray-200'
                      }`}
                      placeholder="您的公司名称"
                    />
                    {errors.company && (
                      <p className="mt-1 text-sm text-red-500">{errors.company}</p>
                    )}
                  </div>

                  {/* Company Size */}
                  <div className="mt-6">
                    <label
                      htmlFor="companySize"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      公司规模
                    </label>
                    <select
                      id="companySize"
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">选择公司规模</option>
                      <option value="1-10">1-10 名员工</option>
                      <option value="11-50">11-50 名员工</option>
                      <option value="51-200">51-200 名员工</option>
                      <option value="201-500">201-500 名员工</option>
                      <option value="501+">501+ 名员工</option>
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="mt-6">
                    <label
                      htmlFor="projectDetails"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      请告诉我们更多关于您的需求
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={formData.projectDetails}
                      onChange={handleChange}
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="描述您的用例、当前挑战或您希望了解的特定功能..."
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-600">
                      <AlertCircle className="h-5 w-5" />
                      <span className="text-sm">提交表单时出错。请重试。</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="mt-8 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 font-bold text-white shadow-lg transition-all hover:from-purple-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader className="h-5 w-5 animate-spin" />
                        提交中...
                      </span>
                    ) : (
                      '预约我的演示'
                    )}
                  </motion.button>

                  <p className="mt-4 text-center text-xs text-gray-500">
                    提交此表单即表示您同意我们的{' '}
                    <a href="/chinese/termspolicy/privacypolicy" className="text-purple-600 hover:underline">
                      隐私政策
                    </a>
                    。
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
