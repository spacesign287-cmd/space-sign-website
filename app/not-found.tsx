'use client';

import Link from 'next/link';
import { Home, ArrowLeft, Search, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 flex items-center justify-center px-4">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
                {/* 404 Number */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <h1 className="text-[180px] sm:text-[220px] font-extrabold leading-none bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent select-none">
                        404
                    </h1>
                    <div className="absolute inset-0 text-[180px] sm:text-[220px] font-extrabold leading-none text-purple-200/30 blur-sm -z-10">
                        404
                    </div>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="space-y-4 -mt-6"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Page Not Found
                    </h2>
                    <p className="text-gray-600 max-w-md mx-auto">
                        Oops! The page you&apos;re looking for seems to have wandered off into space.
                        Don&apos;t worry, let&apos;s get you back on track.
                    </p>

                    {/* Multilingual message */}
                    <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
                        <span>ページが見つかりません</span>
                        <span>•</span>
                        <span>页面未找到</span>
                    </div>
                </motion.div>

                {/* Action buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-4 mt-8"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <Home className="h-5 w-5" />
                        Go Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:text-purple-600 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Go Back
                    </button>
                </motion.div>

                {/* Quick links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="mt-12 pt-8 border-t border-gray-200"
                >
                    <p className="text-sm text-gray-500 mb-4">Popular destinations:</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link
                            href="/pricing"
                            className="inline-flex items-center gap-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-colors"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/products/e-signature"
                            className="inline-flex items-center gap-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-colors"
                        >
                            E-Signature
                        </Link>
                        <Link
                            href="/request-a-demo"
                            className="inline-flex items-center gap-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-colors"
                        >
                            Request Demo
                        </Link>
                        <Link
                            href="/aboutus"
                            className="inline-flex items-center gap-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-colors"
                        >
                            About Us
                        </Link>
                    </div>
                </motion.div>

                {/* Language switcher */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="mt-8 flex justify-center gap-4 text-sm"
                >
                    <Link href="/" className="text-gray-500 hover:text-purple-600 transition-colors">
                        English
                    </Link>
                    <span className="text-gray-300">|</span>
                    <Link href="/chinese" className="text-gray-500 hover:text-purple-600 transition-colors">
                        中文
                    </Link>
                    <span className="text-gray-300">|</span>
                    <Link href="/ja-jp" className="text-gray-500 hover:text-purple-600 transition-colors">
                        日本語
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
