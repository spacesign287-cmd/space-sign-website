'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, Loader2, AlertCircle, ArrowLeft, Mail } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { VERIFY_LOGIN_OTP, REQUEST_LOGIN_OTP, WEBSITE_ID } from '@/lib/authMutations';
import { useAuth } from '@/context/AuthContext';

export default function VerifyPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [verifyOtp, { loading: verifying }] = useMutation<{ websiteVerifyLoginOtp: { token: string; userId: string; email: string; firstName: string; lastName: string; role: string; websiteId: string } }>(VERIFY_LOGIN_OTP);
  const [resendOtp, { loading: resending }] = useMutation<{ websiteRequestLoginOtp: { otpSent: boolean; message: string; email: string } }>(REQUEST_LOGIN_OTP);

  useEffect(() => {
    const stored = sessionStorage.getItem('login_email');
    if (stored) {
      setEmail(stored);
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      const newOtp = pasted.split('').concat(Array(6).fill('')).slice(0, 6);
      setOtp(newOtp);
      const nextEmpty = newOtp.findIndex((v) => !v);
      inputRefs.current[nextEmpty === -1 ? 5 : nextEmpty]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    try {
      const { data } = await verifyOtp({
        variables: {
          websiteId: WEBSITE_ID,
          email,
          otp: otpString,
        },
      });

      if (data?.websiteVerifyLoginOtp?.token) {
        const userData = data.websiteVerifyLoginOtp;
        login(userData.token, {
          userId: userData.userId,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          role: userData.role,
          websiteId: userData.websiteId,
        });
        sessionStorage.removeItem('login_email');

        const redirectTo = sessionStorage.getItem('login_redirect');
        sessionStorage.removeItem('login_redirect');
        router.push(redirectTo || '/');
      } else {
        setError('Invalid OTP. Please check the code and try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'Verification failed. Please try again.');
    }
  };

  const handleResend = async () => {
    setError('');
    setOtp(['', '', '', '', '', '']);
    try {
      const { data } = await resendOtp({
        variables: {
          websiteId: WEBSITE_ID,
          email,
        },
      });
      if (!data?.websiteRequestLoginOtp?.otpSent) {
        setError('Failed to resend OTP. Please try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to resend OTP.');
    }
  };

  const handleBack = () => {
    sessionStorage.removeItem('login_email');
    router.push('/login');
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
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1 text-white/50 hover:text-white/80 text-sm mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Check your email</h1>
            <p className="text-white/60 text-sm">
              We sent a 6-digit code to<br />
              <span className="text-white font-medium">{email}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-3 text-center">
                Enter verification code
              </label>
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className="w-12 h-14 text-center text-xl font-bold rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    autoFocus={index === 0}
                  />
                ))}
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
              disabled={verifying || otp.some((d) => !d)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {verifying ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <Shield className="h-5 w-5" />
                  Verify & Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm">
              Didn&apos;t receive the code?{' '}
              <button
                onClick={handleResend}
                disabled={resending}
                className="text-indigo-400 hover:text-indigo-300 font-medium disabled:opacity-50"
              >
                {resending ? 'Sending...' : 'Resend code'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
