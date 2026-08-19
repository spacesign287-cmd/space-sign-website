'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Shield, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useMutation } from '@apollo/client/react';
import { REQUEST_LOGIN_OTP, VERIFY_LOGIN_OTP, WEBSITE_ID } from '@/lib/authMutations';
import { useAuth } from '@/context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type Step = 'email' | 'otp';

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const { login } = useAuth();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [requestOtp, { loading: sending }] = useMutation<{ websiteRequestLoginOtp: { otpSent: boolean; message: string; email: string } }>(REQUEST_LOGIN_OTP);
  const [verifyOtp, { loading: verifying }] = useMutation<{ websiteVerifyLoginOtp: { token: string; userId: string; email: string; firstName: string; lastName: string; role: string; websiteId: string } }>(VERIFY_LOGIN_OTP);

  useEffect(() => {
    if (isOpen) {
      setStep('email');
      setEmail('');
      setOtp(['', '', '', '', '', '']);
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 'otp') {
      inputRefs.current[0]?.focus();
    }
  }, [step]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const { data } = await requestOtp({
        variables: { websiteId: WEBSITE_ID, email: email.trim() },
      });
      if (data?.websiteRequestLoginOtp?.otpSent) {
        setStep('otp');
      } else {
        setError(data?.websiteRequestLoginOtp?.message || 'Failed to send OTP');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    try {
      const { data } = await verifyOtp({
        variables: { websiteId: WEBSITE_ID, email, otp: otpString },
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
        onSuccess();
      } else {
        setError('Invalid code. Please try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'Verification failed');
    }
  };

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

  const handleResend = async () => {
    setError('');
    setOtp(['', '', '', '', '', '']);
    try {
      await requestOtp({ variables: { websiteId: WEBSITE_ID, email } });
    } catch {
      setError('Failed to resend code');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>

            <div className="p-8">
              {step === 'email' ? (
                <>
                  <div className="text-center mb-6">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-4">
                      <Shield className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Sign in to scan</h2>
                    <p className="text-gray-500 text-sm">
                      Enter your email to receive a one-time password
                    </p>
                  </div>

                  <form onSubmit={handleRequestOtp} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                        placeholder="you@company.com"
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        autoFocus
                      />
                    </div>

                    {error && (
                      <motion.div
                        className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-red-600">{error}</span>
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold shadow-lg shadow-red-500/25 disabled:opacity-60 transition-all"
                    >
                      {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Continue'}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <button
                      onClick={() => { setStep('email'); setError(''); setOtp(['', '', '', '', '', '']); }}
                      className="inline-flex items-center gap-1 text-gray-400 hover:text-gray-600 text-sm mb-3 transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-4">
                      <Mail className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Enter verification code</h2>
                    <p className="text-gray-500 text-sm">
                      Sent to <span className="font-medium text-gray-700">{email}</span>
                    </p>
                  </div>

                  <form onSubmit={handleVerifyOtp} className="space-y-4">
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
                          className="w-11 h-13 text-center text-lg font-bold rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      ))}
                    </div>

                    {error && (
                      <motion.div
                        className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-red-600">{error}</span>
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={verifying || otp.some((d) => !d)}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold shadow-lg shadow-red-500/25 disabled:opacity-60 transition-all"
                    >
                      {verifying ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <>
                          <Shield className="h-5 w-5" />
                          Verify & Scan
                        </>
                      )}
                    </button>
                  </form>

                  <p className="text-center text-gray-400 text-sm mt-4">
                    Didn&apos;t get the code?{' '}
                    <button
                      onClick={handleResend}
                      disabled={sending}
                      className="text-red-500 hover:text-red-600 font-medium disabled:opacity-50"
                    >
                      {sending ? 'Sending...' : 'Resend'}
                    </button>
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
