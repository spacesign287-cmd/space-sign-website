"use client";

import React, { useEffect, useRef } from "react";
import { X, Check, Minus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface CompetitorModalProps {
  isOpen: boolean;
  onClose: () => void;
  competitor: CompetitorData | null;
}

interface CompetitorData {
  name: string;
  logo: string;
  tagline: string;
  description: string;
  painPointsTitle: string;
  painPoints: string[];
  advantages: string[];
}

const competitors: Record<string, CompetitorData> = {
  docusign: {
    name: "DocuSign",
    logo: "DocuSign",
    tagline: "DocuSign is expensive and outdated",
    description:
      "DocuSign is the most widely used e-signature platform, but it comes with high costs, limited AI capabilities, and vendor lock-in. Space-Sign offers a smarter, open-source alternative.",
    painPoints: [
      "Expensive per-user pricing that scales poorly for growing teams",
      "No built-in AI contract analysis or risk detection",
      "Limited customization and self-hosting options",
      "Vendor lock-in with proprietary format",
      "Basic document tracking without intelligent insights",
    ],
    painPointsTitle: "Why teams are leaving DocuSign",
    advantages: [
      "100% open-source with full self-hosting capability",
      "AI-powered contract analysis and risk detection built-in",
      "Unlimited users with transparent, predictable pricing",
      "Zero vendor lock-in with open document formats",
      "Advanced document intelligence and automated workflows",
    ],
  },
  boldsign: {
    name: "BoldSign",
    logo: "BoldSign",
    tagline: "BoldSign is cheap but lacks AI power",
    description:
      "BoldSign offers affordable e-signatures but misses advanced AI features and self-hosting. Space-Sign delivers intelligent document automation at competitive pricing.",
    painPointsTitle: "Why BoldSign falls short",
    painPoints: [
      "No AI contract analysis or risk detection",
      "Limited self-hosting options",
      "Basic document tracking without intelligence",
      "Fewer integration capabilities",
      "No open-source transparency",
    ],
    advantages: [
      "AI-powered contract analysis and risk detection",
      "Full self-hosting with complete data control",
      "Open-source with community-driven improvements",
      "Advanced document intelligence and workflows",
      "Scalable pricing without limitations",
    ],
  },
  pandadoc: {
    name: "PandaDoc",
    logo: "PandaDoc",
    tagline: "PandaDoc charges per seat and lacks AI",
    description:
      "PandaDoc focuses on document automation but lacks AI contract analysis and is expensive for teams. Space-Sign provides intelligent document automation at a fraction of the cost.",
    painPoints: [
      "High per-seat pricing that adds up quickly",
      "Limited AI capabilities for contract analysis",
      "Complex document builder with steep learning curve",
      "No self-hosting or open-source options",
      "Basic analytics without intelligent insights",
    ],
    painPointsTitle: "Why PandaDoc isn't worth the price",
    advantages: [
      "AI-powered contract analysis and risk detection",
      "Simple, intuitive interface with minimal learning curve",
      "Self-hostable with full data control",
      "Transparent pricing without per-seat limitations",
      "Advanced document intelligence and automation",
    ],
  },
  dropbox: {
    name: "Dropbox Sign",
    logo: "Dropbox",
    tagline: "Dropbox Sign is too basic for modern teams",
    description:
      "Dropbox Sign (formerly HelloSign) is simple but lacks advanced features and AI capabilities. Space-Sign offers a more powerful platform with intelligent document automation.",
    painPoints: [
      "Limited feature set compared to enterprise solutions",
      "No AI contract analysis or risk detection",
      "Basic document templates with limited customization",
      "Tied to the Dropbox ecosystem",
      "Limited API capabilities for complex workflows",
    ],
    painPointsTitle: "Why Dropbox Sign doesn't scale",
    advantages: [
      "Advanced AI-powered contract analysis",
      "Rich document automation and intelligence",
      "Full self-hosting capability with no ecosystem lock-in",
      "Comprehensive API for complex workflow automation",
      "Open-source with community-driven improvements",
    ],
  },

  ironclad: {
    name: "Ironclad",
    logo: "Ironclad",
    tagline: "Ironclad is complex and enterprise-only",
    description:
      "Ironclad focuses on contract lifecycle management but is expensive and complex. Space-Sign offers a simpler, more intelligent approach to contract management.",
    painPoints: [
      "Enterprise-only pricing that's inaccessible for SMBs",
      "Complex implementation with long onboarding times",
      "No self-hosting or open-source options",
      "Overwhelming feature set for most use cases",
      "Limited flexibility for custom workflows",
    ],
    painPointsTitle: "Why Ironclad is overkill",
    advantages: [
      "Simple, intuitive interface with quick setup",
      "AI-powered contract analysis built-in from day one",
      "Self-hostable with full customization control",
      "Flexible pricing for teams of all sizes",
      "Open-source with transparent development",
    ],
  },
  signwell: {
    name: "SignWell",
    logo: "SignWell",
    tagline: "SignWell lacks AI and self-hosting",
    description:
      "SignWell offers basic e-signature functionality but lacks modern AI features and self-hosting options. Space-Sign provides intelligent document automation with full control.",
    painPoints: [
      "Limited AI capabilities for document analysis",
      "No self-hosting or on-premise deployment options",
      "Basic workflow automation without intelligence",
      "Per-user pricing that doesn't scale well",
      "Limited document intelligence features",
    ],
    painPointsTitle: "Why SignWell falls short",
    advantages: [
      "AI-powered contract analysis and risk detection",
      "Full self-hosting with complete data sovereignty",
      "Intelligent document automation and workflows",
      "Scalable pricing without per-user limitations",
      "Open-source platform with active community",
    ],
  },
};

export { competitors };
export type { CompetitorData };

export default function CompetitorModal({
  isOpen,
  onClose,
  competitor,
}: CompetitorModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      previousFocus.current = document.activeElement as HTMLElement;
      const timer = setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 50);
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
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button, textarea, input, select, [tabindex="0"]'
        );
        if (focusableElements.length === 0) return;
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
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

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!competitor) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={handleBackdropClick}
          role="presentation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="competitor-modal-title"
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95, y: 20 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeOut" }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-hidden bg-white rounded-2xl shadow-2xl focus:outline-none z-10 flex flex-col"
          >
            {/* Header with gradient */}
            <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-100">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-gray-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-xs font-semibold text-white mb-3 shadow-sm">
                <span>VS</span>
              </div>
              <h2
                id="competitor-modal-title"
                className="text-xl sm:text-2xl font-bold text-gray-900 pr-10"
              >
                {competitor.tagline}
              </h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {competitor.description}
              </p>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Pain Points */}
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 bg-red-500 rounded-full"></span>
                  {competitor.painPointsTitle}
                </h3>
                <ul className="space-y-2.5 ml-1">
                  {competitor.painPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <Minus className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Advantages */}
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 bg-green-500 rounded-full"></span>
                  Space-Sign advantages
                </h3>
                <ul className="space-y-2.5 ml-1">
                  {competitor.advantages.map((advantage, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{advantage}</span>
                    </li>
                  ))}
                </ul>
              </div>


            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
