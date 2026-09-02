'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Script from 'next/script';
import { useMutation } from '@apollo/client/react';
import {
  FileText,
  CheckCircle,
  Lock,
  Zap,
  Upload,
  Shield,
  PenTool,
  X,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  RotateCcw,
  Eye,
  AlertCircle,
  Download,
  Edit,
  Mail,
  Loader2,
  ArrowLeft
} from 'lucide-react';
import SignatureCanvas from './SignatureCanvas';
import { REQUEST_LOGIN_OTP, VERIFY_LOGIN_OTP, WEBSITE_ID } from '@/lib/authMutations';
import { useAuth } from '@/context/AuthContext';

type Step = 'upload' | 'sign';

interface PlacedSignature {
  pageIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  dataUrl: string;
}

export default function ESignPdf() {
  const { login, isAuthenticated } = useAuth();
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);

  // Auth modal state
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpModalStep, setOtpModalStep] = useState<'email' | 'verify'>('email');
  const [authError, setAuthError] = useState('');
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [requestOtp, { loading: sending }] = useMutation<{ websiteRequestLoginOtp: { otpSent: boolean; message: string; email: string } }>(REQUEST_LOGIN_OTP);
  const [verifyOtp, { loading: verifying }] = useMutation<{ websiteVerifyLoginOtp: { token: string; userId: string; email: string; firstName: string; lastName: string; role: string; websiteId: string } }>(VERIFY_LOGIN_OTP);

  useEffect(() => {
    if (showAuthModal && otpModalStep === 'email') {
      otpInputRefs.current[0]?.focus();
    }
  }, [showAuthModal, otpModalStep]);

  useEffect(() => {
    if (step === 'sign' && !isAuthenticated) {
      setShowAuthModal(true);
    }
  }, [step, isAuthenticated]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!otpEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(otpEmail)) {
      setAuthError('Please enter a valid email address');
      return;
    }
    try {
      const { data } = await requestOtp({ variables: { websiteId: WEBSITE_ID, email: otpEmail.trim() } });
      if (data?.websiteRequestLoginOtp?.otpSent) {
        setOtpModalStep('verify');
      } else {
        setAuthError(data?.websiteRequestLoginOtp?.message || 'Failed to send OTP');
      }
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setAuthError('Please enter the complete 6-digit code');
      return;
    }
    try {
      const { data } = await verifyOtp({ variables: { websiteId: WEBSITE_ID, email: otpEmail, otp: otpString } });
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
        setShowAuthModal(false);
      } else {
        setAuthError('Invalid code. Please try again.');
      }
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Verification failed');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setAuthError('');
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      const newOtp = pasted.split('').concat(Array(6).fill('')).slice(0, 6);
      setOtp(newOtp);
      const nextEmpty = newOtp.findIndex((v) => !v);
      otpInputRefs.current[nextEmpty === -1 ? 5 : nextEmpty]?.focus();
    }
  };

  const handleResendOtp = async () => {
    setAuthError('');
    setOtp(['', '', '', '', '', '']);
    try {
      await requestOtp({ variables: { websiteId: WEBSITE_ID, email: otpEmail } });
    } catch {
      setAuthError('Failed to resend code');
    }
  };
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const pdfBytesRef = useRef<Uint8Array | null>(null);
  const [pageImages, setPageImages] = useState<string[]>([]);
  const [pageSizes, setPageSizes] = useState<{ width: number; height: number }[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [signatures, setSignatures] = useState<PlacedSignature[]>([]);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [isDraggingSig, setIsDraggingSig] = useState(false);
  const [sigPosition, setSigPosition] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [editingSigIndex, setEditingSigIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);

  const renderPdfPages = useCallback(async (bytes: Uint8Array) => {
    const pdfjsLib = await import('pdfjs-dist');
    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
    const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
    const images: string[] = [];
    const sizes: { width: number; height: number }[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (page as any).render({ canvasContext: ctx, viewport }).promise;
      images.push(canvas.toDataURL('image/png'));
      sizes.push({ width: viewport.width, height: viewport.height });
    }
    setPageImages(images);
    setPageSizes(sizes);
  }, []);

  const handleFile = useCallback(async (f: File) => {
    if (f.type !== 'application/pdf') {
      setError('Please select a valid PDF file.');
      return;
    }
    setError(null);
    setIsProcessing(true);
    try {
      setFile(f);
      const bytes = new Uint8Array(await f.arrayBuffer());
      if (bytes.length < 5 || new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') {
        setError('The uploaded file is not a valid PDF. Please select a valid PDF document.');
        setFile(null);
        setPdfBytes(null);
        pdfBytesRef.current = null;
        return;
      }
      setPdfBytes(bytes);
      pdfBytesRef.current = bytes;
      await renderPdfPages(new Uint8Array(bytes));
      setStep('sign');
      setCurrentPage(0);
    } catch (err) {
      console.error('Error loading PDF:', err);
      setError('Failed to load PDF. The file may be corrupted or too large. Please try another file.');
      setFile(null);
      setPdfBytes(null);
      pdfBytesRef.current = null;
    } finally {
      setIsProcessing(false);
    }
  }, [renderPdfPages]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  }, [handleFile]);

  const handleSignatureCreated = (dataUrl: string) => {
    setSignatureDataUrl(dataUrl);
    setShowSignatureModal(false);
    setIsDraggingSig(true);
  };

  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingSig || !signatureDataUrl || !pdfContainerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSigPosition({ x: x - 75, y: y - 30 });
  };

  const placeSignature = () => {
    if (!signatureDataUrl) return;
    const newSig: PlacedSignature = {
      pageIndex: currentPage,
      x: sigPosition.x,
      y: sigPosition.y,
      width: 150,
      height: 60,
      dataUrl: signatureDataUrl,
    };
    setSignatures((prev) => [...prev, newSig]);
    setIsDraggingSig(false);
    setSignatureDataUrl(null);
  };

  const removeSignature = (index: number) => {
    setSignatures((prev) => prev.filter((_, i) => i !== index));
  };

  const dataUrlToBytes = (dataUrl: string): Uint8Array => {
    const base64 = dataUrl.split(',')[1];
    if (!base64) throw new Error('Invalid signature data');
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  };

  const downloadSignedPdf = async () => {
    const currentPdfBytes = pdfBytesRef.current;
    if (!currentPdfBytes) {
      setError('No PDF loaded. Please upload a PDF first.');
      return;
    }
    if (signatures.length === 0) {
      setError('Please place at least one signature before downloading.');
      return;
    }
    setIsProcessing(true);
    setError(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdfDoc = await PDFDocument.load(currentPdfBytes, { ignoreEncryption: true });
      const pages = pdfDoc.getPages();

      for (const sig of signatures) {
        const page = pages[sig.pageIndex];
        if (!page) continue;
        const { width: pageWidth, height: pageHeight } = page.getSize();

        const pngImageBytes = dataUrlToBytes(sig.dataUrl);
        const pngImage = await pdfDoc.embedPng(pngImageBytes);

        const renderedSize = pageSizes[sig.pageIndex];
        if (!renderedSize) continue;
        const scaleX = pageWidth / renderedSize.width;
        const scaleY = pageHeight / renderedSize.height;

        page.drawImage(pngImage, {
          x: sig.x * scaleX,
          y: pageHeight - (sig.y + sig.height) * scaleY,
          width: sig.width * scaleX,
          height: sig.height * scaleY,
        });
      }

      const modifiedPdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(modifiedPdfBytes)], { type: 'application/pdf' });
      const fileName = file ? `signed-${file.name}` : 'signed-document.pdf';

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.target = '_self';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
    } catch (err) {
      console.error('Error signing PDF:', err);
      setError(`Failed to sign PDF: ${err instanceof Error ? err.message : 'Unknown error'}. Please try again.`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEditSignature = (index: number) => {
    const sig = signatures[index];
    if (!sig) return;
    setEditingSigIndex(index);
    setSignatureDataUrl(sig.dataUrl);
    setCurrentPage(sig.pageIndex);
    setSigPosition({ x: sig.x, y: sig.y });
    setIsDraggingSig(true);
  };

  const handleEditSignatureCreated = (dataUrl: string) => {
    if (editingSigIndex !== null) {
      setSignatures((prev) =>
        prev.map((s, i) => (i === editingSigIndex ? { ...s, dataUrl } : s))
      );
      setEditingSigIndex(null);
      setSignatureDataUrl(null);
      setIsDraggingSig(true);
    } else {
      handleSignatureCreated(dataUrl);
    }
  };

  const reset = () => {
    setStep('upload');
    setShowAuthModal(false);
    setOtpModalStep('email');
    setOtpEmail('');
    setOtp(['', '', '', '', '', '']);
    setAuthError('');
    setFile(null);
    setPdfBytes(null);
    pdfBytesRef.current = null;
    setPageImages([]);
    setPageSizes([]);
    setCurrentPage(0);
    setSignatures([]);
    setSignatureDataUrl(null);
    setIsDraggingSig(false);
    setError(null);
    setEditingSigIndex(null);
  };

  const features = [
    {
      icon: Upload,
      title: 'Upload Any PDF Instantly',
      description: 'Drag and drop any PDF document to start signing. Supports all standard PDF formats with no file size limits.',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: PenTool,
      title: 'Draw, Type or Upload Signatures',
      description: 'Create your signature by drawing, typing your name, or uploading an image. Save it for one-click reuse.',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Lock,
      title: 'Legally Binding & Tamper-Evident',
      description: 'Every signed PDF includes a tamper-evident seal, timestamp, and comprehensive audit trail. Fully compliant with eIDAS and ESIGN Act.',
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  const steps = [
    { title: 'Upload', desc: 'Drag and drop your PDF or browse to select it.', icon: Upload },
    { title: 'Sign & Download', desc: 'Add your signature, place it on the document, and download the signed PDF.', icon: PenTool },
  ];

  const pageSignatures = signatures.filter((s) => s.pageIndex === currentPage);

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      <Script
        id="esign-pdf-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I sign a PDF document online?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Upload your PDF to SpaceSign, click where you want to place your signature, choose to draw, type, or upload your signature, then download the signed PDF. The entire process takes less than a minute.',
                },
              },
              {
                '@type': 'Question',
                name: 'Are e-signed PDFs legally binding?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. E-signed PDFs from SpaceSign are legally binding and compliant with eIDAS (EU), ESIGN Act (US), UETA, and PIPEDA (Canada).',
                },
              },
              {
                '@type': 'Question',
                name: 'Can multiple people sign the same PDF?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. You can route your PDF to multiple signers in sequence or parallel. Set signing order, roles, and deadlines for each participant.',
                },
              },
            ],
          }),
        }}
      />

      {/* STEP INDICATOR */}
      <section className="pt-28 pb-6 md:pt-32">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            {(['upload', 'sign'] as Step[]).map((s, i) => {
              const stepOrder: Step[] = ['upload', 'sign'];
              const currentIdx = stepOrder.indexOf(step);
              const thisIdx = stepOrder.indexOf(s);
              const isActive = step === s;
              const isDone = currentIdx > thisIdx;
              return (
                <div key={s} className="flex items-center gap-2 sm:gap-4">
                  <div className="flex items-center gap-2">
                    <div className={`flex items-center justify-center h-9 w-9 rounded-full text-sm font-bold transition-colors ${
                      isDone ? 'bg-emerald-500 text-white' : isActive ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isDone ? <CheckCircle className="h-5 w-5" /> : i + 1}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </span>
                  </div>
                  {i < 1 && <div className={`w-8 sm:w-16 h-0.5 ${isDone ? 'bg-emerald-500' : 'bg-gray-200'}`} />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {/* STEP 1: UPLOAD */}
        {step === 'upload' && (
          <motion.section
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pb-16"
          >
            <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                  E-Sign PDF Documents Online
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Upload your PDF, add a signature, and download the signed file in seconds. Free to start.
                </p>
              </div>

              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
                  dragActive
                    ? 'border-purple-500 bg-purple-50 scale-[1.02]'
                    : 'border-gray-300 bg-white hover:border-purple-400 hover:bg-gray-50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={handleFileInput}
                />
                <div className="w-20 h-20 mx-auto rounded-2xl bg-purple-100 flex items-center justify-center mb-6">
                  <Upload className="h-10 w-10 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {dragActive ? 'Drop your PDF here' : 'Drag & drop your PDF here'}
                </h3>
                <p className="text-gray-500 mb-4">or click to browse files</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-500">
                  <FileText className="h-4 w-4" />
                  PDF files accepted
                </div>
              </div>

              {error && (
                <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center flex items-center justify-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 rounded-xl p-4 bg-white border border-gray-100 shadow-sm">
                  <Zap className="h-6 w-6 text-emerald-500" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Sign in seconds</div>
                    <div className="text-xs text-gray-500">No software install needed.</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl p-4 bg-white border border-gray-100 shadow-sm">
                  <Shield className="h-6 w-6 text-sky-600" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Bank-grade security</div>
                    <div className="text-xs text-gray-500">Your file never leaves your browser.</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl p-4 bg-white border border-gray-100 shadow-sm">
                  <Eye className="h-6 w-6 text-violet-600" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Free to start</div>
                    <div className="text-xs text-gray-500">No credit card required.</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* STEP 2: SIGN */}
        {step === 'sign' && (
          <motion.section
            key="sign"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pb-16"
          >
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Sign Your PDF</h2>
                  <p className="text-sm text-gray-500">{file?.name}</p>
                </div>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                >
                  <RotateCcw className="h-4 w-4" />
                  Start Over
                </button>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {/* PDF Preview */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between p-3 border-b border-gray-100">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                        disabled={currentPage === 0}
                        className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <span className="text-sm font-medium text-gray-700">
                        Page {currentPage + 1} of {pageImages.length}
                      </span>
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(pageImages.length - 1, p + 1))}
                        disabled={currentPage >= pageImages.length - 1}
                        className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>

                    <div
                      ref={pdfContainerRef}
                      className={`relative bg-gray-100 ${isDraggingSig ? 'cursor-crosshair' : ''}`}
                      onClick={handlePageClick}
                      data-page-index={currentPage}
                    >
                      {pageImages[currentPage] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={pageImages[currentPage]}
                          alt={`Page ${currentPage + 1}`}
                          className="w-full h-auto"
                        />
                      )}
                      {pageSignatures.map((sig, i) => (
                        <div
                          key={i}
                          className="absolute group"
                          style={{ left: sig.x, top: sig.y, width: sig.width, height: sig.height }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={sig.dataUrl}
                            alt="Signature"
                            className="w-full h-full object-contain"
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSignature(signatures.indexOf(sig));
                            }}
                            className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                      {isDraggingSig && signatureDataUrl && (
                        <div
                          className="absolute pointer-events-none opacity-60"
                          style={{ left: sigPosition.x, top: sigPosition.y, width: 150, height: 60 }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={signatureDataUrl} alt="Preview" className="w-full h-full object-contain" />
                        </div>
                      )}
                    </div>

                    {/* Page thumbnails */}
                    {pageImages.length > 1 && (
                      <div className="flex gap-2 p-3 overflow-x-auto border-t border-gray-100">
                        {pageImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentPage(i)}
                            className={`shrink-0 w-16 h-20 rounded-lg overflow-hidden border-2 transition ${
                              i === currentPage ? 'border-purple-500' : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={img} alt={`Page ${i + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                    <h3 className="font-bold text-gray-900 mb-3">Actions</h3>

                    {!isDraggingSig ? (
                      <button
                        onClick={() => setShowSignatureModal(true)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-lg hover:scale-[1.01] transition-transform"
                      >
                        <PenTool className="h-4 w-4" />
                        Add Signature
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600 text-center">Click anywhere on the PDF to place your signature</p>
                        <div className="flex gap-2">
                          <button
                            onClick={placeSignature}
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Place
                          </button>
                          <button
                            onClick={() => { setIsDraggingSig(false); setSignatureDataUrl(null); }}
                            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {signatures.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Placed Signatures ({signatures.length})
                        </p>
                        <div className="space-y-2">
                          {signatures.map((sig, i) => (
                            <div key={i} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                              <GripVertical className="h-4 w-4 text-gray-400" />
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={sig.dataUrl} alt="Sig" className="h-6 flex-1 object-contain" />
                              <span className="text-xs text-gray-500">P{sig.pageIndex + 1}</span>
                              <button
                                onClick={() => removeSignature(i)}
                                className="p-1 rounded hover:bg-gray-200 transition"
                              >
                                <X className="h-3 w-3 text-gray-500" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {signatures.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                        <button
                          onClick={downloadSignedPdf}
                          disabled={isProcessing}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm shadow-lg hover:scale-[1.01] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isProcessing ? (
                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Download className="h-4 w-4" />
                          )}
                          Download Signed PDF
                        </button>
                        <button
                          onClick={() => handleEditSignature(0)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 text-gray-600 font-semibold text-sm hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50 transition"
                        >
                          <Edit className="h-4 w-4" />
                          Edit Signature
                        </button>
                      </div>
                    )}

                  </div>

             

                  {error && (
                    <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center flex items-center justify-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Lock className="h-3 w-3" />
                    Your file is processed locally and never uploaded
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* HOW IT WORKS - only on auth & upload steps */}
      {step === 'upload' && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900">How to E-Sign a PDF</h2>
              <p className="mt-3 text-gray-600 max-w-xl mx-auto">Two simple steps to get your PDF signed.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100"
                >
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white mb-5">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-2">Step {i + 1}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURES - only on auth & upload steps */}
      {step === 'upload' && (
        <section className="py-16 border-t border-gray-100 bg-white">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Why Sign PDFs with SpaceSign?</h2>
              <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Secure, fast, and fully compliant PDF signing.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-2xl p-6 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br ${f.color} text-white mb-4`}>
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ - only on auth & upload steps */}
      {step === 'upload' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">PDF Signing FAQ</h2>
            </div>
            <div className="space-y-8">
              {[
                { q: 'How do I sign a PDF document online?', a: 'Upload your PDF, click to add your signature, draw/type/upload it, place it on the document, and download the signed file.' },
                { q: 'Are e-signed PDFs legally binding?', a: 'Yes. E-signed PDFs from SpaceSign are legally binding and compliant with eIDAS (EU), ESIGN Act (US), UETA, and PIPEDA (Canada).' },
                { q: 'Can multiple people sign the same PDF?', a: 'Yes. You can route your PDF to multiple signers in sequence or parallel with signing order and deadlines.' },
                { q: 'Is it free to sign a PDF?', a: 'Yes, you can sign PDF documents for free with no credit card required. Paid plans unlock bulk sending and templates.' },
              ].map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA - only on auth & upload steps */}
      {step === 'upload' && (
        <section className="py-12">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 shadow-2xl">
              <div className="grid gap-6 md:grid-cols-2 items-center">
                <div>
                  <h3 className="text-2xl font-bold">Ready to sign your PDF?</h3>
                  <p className="mt-2 text-white/90">Upload any PDF, add your signature, and download in seconds.</p>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <Link href="/pricing" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-purple-600 hover:scale-[1.02] transition-transform">
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SIGNATURE MODAL */}
      <AnimatePresence>
        {showSignatureModal && (
          <SignatureCanvas
            onSignature={handleEditSignatureCreated}
            onClose={() => {
              setShowSignatureModal(false);
              setEditingSigIndex(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* AUTH MODAL */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => { if (isAuthenticated) setShowAuthModal(false); }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
            >
              <button
                onClick={() => { if (isAuthenticated) setShowAuthModal(false); }}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>

              <div className="p-8">
                {otpModalStep === 'email' ? (
                  <>
                    <div className="text-center mb-6">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-blue-500 flex items-center justify-center mb-4">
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
                          value={otpEmail}
                          onChange={(e) => { setOtpEmail(e.target.value); setAuthError(''); }}
                          placeholder="you@company.com"
                          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          autoFocus
                        />
                      </div>

                      {authError && (
                        <motion.div
                          className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                          <span className="text-sm text-red-600">{authError}</span>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-blue-600 text-white font-semibold shadow-lg shadow-red-500/25 disabled:opacity-60 transition-all"
                      >
                        {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Continue'}
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <button
                        onClick={() => { setOtpModalStep('email'); setAuthError(''); setOtp(['', '', '', '', '', '']); }}
                        className="inline-flex items-center gap-1 text-gray-400 hover:text-gray-600 text-sm mb-3 transition-colors"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-blue-500 flex items-center justify-center mb-4">
                        <Mail className="h-7 w-7 text-white" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 mb-1">Enter verification code</h2>
                      <p className="text-gray-500 text-sm">
                        Sent to <span className="font-medium text-gray-700">{otpEmail}</span>
                      </p>
                    </div>

                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                      <div className="flex justify-center gap-2">
                        {otp.map((digit, index) => (
                          <input
                            key={index}
                            ref={(el) => { otpInputRefs.current[index] = el; }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange(index, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                            onPaste={index === 0 ? handleOtpPaste : undefined}
                            className="w-11 h-13 text-center text-lg font-bold rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                          />
                        ))}
                      </div>

                      {authError && (
                        <motion.div
                          className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                          <span className="text-sm text-red-600">{authError}</span>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={verifying || otp.some((d) => !d)}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-blue-600 text-white font-semibold shadow-lg shadow-red-500/25 disabled:opacity-60 transition-all"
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
                        onClick={handleResendOtp}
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
    </div>
  );
}
