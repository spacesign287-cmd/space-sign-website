"use client";

import React, { useEffect, useRef } from "react";
import { X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import VideoPlayer from "./VideoPlayer";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl,
  thumbnailUrl,
  title,
}: VideoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      // Save current active element to restore focus when modal closes
      previousFocus.current = document.activeElement as HTMLElement;

      // Focus the modal container
      const timer = setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 50);

      // Disable scrolling on body
      document.body.style.overflow = "hidden";

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
        if (previousFocus.current) {
          previousFocus.current.focus();
        }
      };
    }
  }, [isOpen]);

  // Handle keydown for escape and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        e.preventDefault();
        return;
      }

      if (e.key === "Tab") {
        if (!modalRef.current) return;

        // Find all focusable elements within the modal
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button, textarea, input, select, iframe, [tabindex="0"]'
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Click outside handler
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 sm:p-6"
          onClick={handleBackdropClick}
          role="presentation"
        >
          {/* Modal Overlay / Backdrop Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="absolute inset-0 bg-black/40"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeOut" }}
            className="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-2xl overflow-hidden p-5 sm:p-6 focus:outline-none z-10"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <h3
                id="modal-title"
                className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100"
              >
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="w-full">
              <VideoPlayer
                videoUrl={videoUrl}
                thumbnailUrl={thumbnailUrl}
                title={title}
              />
            </div>

            {/* Secondary CTA */}
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 text-center sm:text-left">
                Want a guided walkthrough instead?
              </p>
              <a
                href="/request-a-demo"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors group cursor-pointer focus:outline-none focus:underline"
              >
                Book a live demo
                <ArrowRight
                  className={`h-4 w-4 ${
                    shouldReduceMotion
                      ? ""
                      : "transition-transform duration-300 group-hover:translate-x-1"
                  }`}
                />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
