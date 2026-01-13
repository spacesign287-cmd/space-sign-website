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

export default function JapaneseDemoRequest() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        company: '',
        companySize: '',
        projectDetails: '',
        formType: 'SpaceSign-Japanese',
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
            newErrors.firstName = '名は必須です。';
            isValid = false;
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = '姓は必須です。';
            isValid = false;
        }
        if (!formData.email.trim()) {
            newErrors.email = 'メールアドレスは必須です。';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'メールアドレスの形式が正しくありません。';
            isValid = false;
        }
        if (!formData.company.trim()) {
            newErrors.company = '会社名は必須です。';
            isValid = false;
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = '電話番号は必須です。';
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
                            <span className="text-sm font-semibold text-purple-600">デモ予約</span>
                        </div>

                        <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Space Sign
                            </span>
                            {' '}で<br />ドキュメントワークフローを変革
                        </h1>

                        <p className="mb-8 text-lg leading-relaxed text-gray-600">
                            署名プロセスを一新した数千社の企業に加わりませんか。法的効力のある電子署名、シームレスな統合、エンタープライズグレードのセキュリティを体験してください。
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    icon: Shield,
                                    title: '銀行レベルのセキュリティ',
                                    desc: '軍事グレードの暗号化、グローバル規制（ESIGN、eIDAS）に準拠。',
                                },
                                {
                                    icon: Zap,
                                    title: '超高速署名',
                                    desc: '数日ではなく数分で送信、署名、取引完了。学習曲線ゼロ。',
                                },
                                {
                                    icon: CheckCircle,
                                    title: 'シームレスな統合',
                                    desc: 'Salesforce、Google Workspaceなど900以上のアプリと接続。',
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
                                <h2 className="mb-2 text-3xl font-bold text-gray-900">リクエストを受け付けました！</h2>
                                <p className="text-lg text-gray-600">
                                    24時間以内に弊社チームからご連絡し、パーソナライズされたデモをスケジュールいたします。
                                </p>
                            </div>
                        ) : (
                            <>
                                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                                    パーソナライズされたデモをスケジュール
                                </h2>
                                <p className="mb-8 text-gray-600">
                                    Space Signの実力をご覧ください。お客様独自のニーズについてご相談させていただきます。
                                </p>

                                <form onSubmit={handleSubmit} noValidate>
                                    {/* First + Last Name */}
                                    <div className="grid gap-6 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="firstName"
                                                className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                                            >
                                                名*
                                            </label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.firstName ? 'border-red-400' : 'border-gray-200'
                                                    }`}
                                                placeholder="名を入力"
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
                                                姓*
                                            </label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.lastName ? 'border-red-400' : 'border-gray-200'
                                                    }`}
                                                placeholder="姓を入力"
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
                                            ビジネスメール*
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.email ? 'border-red-400' : 'border-gray-200'
                                                }`}
                                            placeholder="ビジネスメールアドレス"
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
                                            電話番号*
                                        </label>
                                        <input
                                            type="tel"
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.phoneNumber ? 'border-red-400' : 'border-gray-200'
                                                }`}
                                            placeholder="電話番号"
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
                                            会社名*
                                        </label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.company ? 'border-red-400' : 'border-gray-200'
                                                }`}
                                            placeholder="会社名"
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
                                            会社規模
                                        </label>
                                        <select
                                            id="companySize"
                                            name="companySize"
                                            value={formData.companySize}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        >
                                            <option value="">会社規模を選択</option>
                                            <option value="1-10">1-10 名</option>
                                            <option value="11-50">11-50 名</option>
                                            <option value="51-200">51-200 名</option>
                                            <option value="201-500">201-500 名</option>
                                            <option value="501+">501+ 名</option>
                                        </select>
                                    </div>

                                    {/* Project Details */}
                                    <div className="mt-6">
                                        <label
                                            htmlFor="projectDetails"
                                            className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                                        >
                                            ご要望について詳しくお聞かせください
                                        </label>
                                        <textarea
                                            id="projectDetails"
                                            name="projectDetails"
                                            rows={4}
                                            value={formData.projectDetails}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                            placeholder="ユースケース、現在の課題、またはお知りになりたい特定の機能についてご記入ください..."
                                        />
                                    </div>

                                    {/* Error message */}
                                    {error && (
                                        <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-600">
                                            <AlertCircle className="h-5 w-5" />
                                            <span className="text-sm">フォームの送信中にエラーが発生しました。再度お試しください。</span>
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
                                                送信中...
                                            </span>
                                        ) : (
                                            'デモを予約する'
                                        )}
                                    </motion.button>

                                    <p className="mt-4 text-center text-xs text-gray-500">
                                        このフォームを送信することにより、{' '}
                                        <a href="/ja-jp/termspolicy/privacypolicy" className="text-purple-600 hover:underline">
                                            プライバシーポリシー
                                        </a>
                                        に同意したものとみなされます。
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
