'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Shield, Loader2, AlertCircle } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { REQUEST_LOGIN_OTP, WEBSITE_ID } from '@/lib/authMutations';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const [requestOtp, { loading }] = useMutation<{ websiteRequestLoginOtp: { otpSent: boolean; message: string; email: string } }>(REQUEST_LOGIN_OTP);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const { data } = await requestOtp({
        variables: {
          websiteId: WEBSITE_ID,
          email: email.trim(),
        },
      });

      if (data?.websiteRequestLoginOtp?.otpSent) {
        sessionStorage.setItem('login_email', email.trim());
        router.push('/login/verify');
      } else {
        setError(data?.websiteRequestLoginOtp?.message || 'Failed to send OTP. Please try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1035] via-[#2d1b69] to-[#1a1035] flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Image
            src="/images/logo.jpg"
            alt="SpaceSign"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <span className="text-2xl font-bold text-white">SPACE-SIGN</span>
        </Link>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Sign in to SpaceSign</h1>
            <p className="text-white/60 text-sm">
              Enter your email to receive a one-time password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="you@company.com"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  autoComplete="email"
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <motion.div
                className="flex items-center gap-2 p-3 rounded-lg bg-red-500/20 border border-red-500/30"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
                <span className="text-sm text-red-300">{error}</span>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm">
              Don&apos;t have an account?{' '}
              <a
                href="https://sign.spaceaiapp.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">
          By continuing, you agree to our{' '}
          <Link href="/termspolicy" className="text-white/50 hover:text-white/70">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/termspolicy" className="text-white/50 hover:text-white/70">
            Privacy Policy
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
