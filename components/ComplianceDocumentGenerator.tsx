'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  FileText,
  ArrowRight,
  ArrowLeft,
  Download,
  Zap,
  CheckCircle,
  Globe,
  Building2,
  Scale,
  ClipboardList,
  Clock,
  ChevronRight,
  Sparkles,
  Lock,
  AlertTriangle,
  Info,
  Pen,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import {
  industries,
  jurisdictions,
  complianceFrameworks,
  complianceChecklistTemplates,
  auditTrailTemplates,
  regulatoryAdherenceTemplates,
  getFrameworksByIndustry,
  getFrameworksByJurisdiction,
  type ComplianceFramework,
  type DocumentTemplate,
} from '@/data/compliance-requirements';

type Step = 'industry' | 'jurisdiction' | 'frameworks' | 'documents' | 'preview';

const steps: { id: Step; label: string; icon: typeof Building2 }[] = [
  { id: 'industry', label: 'Industry', icon: Building2 },
  { id: 'jurisdiction', label: 'Jurisdiction', icon: Globe },
  { id: 'frameworks', label: 'Frameworks', icon: Scale },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'preview', label: 'Generate', icon: ClipboardList },
];

const documentTypeColors: Record<string, string> = {
  Checklist: 'bg-blue-100 text-blue-700 border-blue-200',
  'Audit Trail': 'bg-purple-100 text-purple-700 border-purple-200',
  'Regulatory Adherence': 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const frameworkColorMap: Record<string, string> = {
  hipaa: 'bg-red-100 text-red-700 border-red-200',
  gdpr: 'bg-blue-100 text-blue-700 border-blue-200',
  sox: 'bg-amber-100 text-amber-700 border-amber-200',
  'pci-dss': 'bg-orange-100 text-orange-700 border-orange-200',
  soc2: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  iso27001: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  ferpa: 'bg-teal-100 text-teal-700 border-teal-200',
  ccpa: 'bg-violet-100 text-violet-700 border-violet-200',
  'basel-iii': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  hitrust: 'bg-rose-100 text-rose-700 border-rose-200',
  fisma: 'bg-slate-100 text-slate-700 border-slate-200',
  fedramp: 'bg-gray-100 text-gray-700 border-gray-200',
};

const priorityColors: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-blue-100 text-blue-700',
  Low: 'bg-gray-100 text-gray-600',
};

// jsPDF's built-in fonts only support the WinAnsi character set. Emoji and
// other non-Latin characters are written as raw bytes and render as mojibake
// (e.g. "Ø=Ü»"), so strip them before writing to the PDF.
function toPdfText(value: unknown, fallback = 'N/A'): string {
  if (value === null || value === undefined) return fallback;
  const text = String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text || fallback;
}

function generateChecklistItems(
  template: DocumentTemplate,
  framework: ComplianceFramework
): { category: string; requirement: string; priority: string }[] {
  const items: { category: string; requirement: string; priority: string }[] = [];
  const priorities = ['Critical', 'High', 'Medium', 'Low'];

  template.sections.forEach((section, si) => {
    const reqCount = 2 + (si % 3);
    for (let r = 0; r < reqCount; r++) {
      items.push({
        category: section,
        requirement: `${section} - Requirement ${r + 1}: Implement and document controls for ${section.toLowerCase()} per ${framework.name} standards`,
        priority: priorities[si % 4],
      });
    }
  });

  return items;
}

function generateAuditEntries(template: DocumentTemplate): {
  action: string;
  description: string;
  timestamp: string;
  status: string;
}[] {
  const statuses = ['Complete', 'Pending', 'In Progress'];
  return template.sections.map((section, i) => ({
    action: section,
    description: `Verification and documentation of ${section.toLowerCase()} compliance controls`,
    timestamp: `2026-${String(i + 1).padStart(2, '0')}-15`,
    status: statuses[i % 3],
  }));
}

export default function ComplianceDocumentGenerator() {
  const [currentStep, setCurrentStep] = useState<Step>('industry');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>('');
  const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([]);
  const [selectedDocType, setSelectedDocType] = useState<'Checklist' | 'Audit Trail' | 'Regulatory Adherence'>('Checklist');
  const [generatedDoc, setGeneratedDoc] = useState<DocumentTemplate | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const stepIndex = steps.findIndex((s) => s.id === currentStep);

  const availableFrameworks = useMemo(() => {
    if (!selectedIndustry || !selectedJurisdiction) return [];
    const industryFws = getFrameworksByIndustry(selectedIndustry);
    const jurisdictionFws = getFrameworksByJurisdiction(selectedJurisdiction);
    const fwIds = new Set(jurisdictionFws.map((f) => f.id));
    return industryFws.filter((f) => fwIds.has(f.id));
  }, [selectedIndustry, selectedJurisdiction]);

  const availableTemplates = useMemo(() => {
    if (selectedFrameworks.length === 0) return [];
    const allTemplates =
      selectedDocType === 'Checklist'
        ? complianceChecklistTemplates
        : selectedDocType === 'Audit Trail'
        ? auditTrailTemplates
        : regulatoryAdherenceTemplates;

    return allTemplates.filter((t) => {
      const matchesIndustry = t.industries.includes(selectedIndustry);
      const matchesFramework = selectedFrameworks.some((fid) => t.frameworks.includes(fid));
      return matchesIndustry && matchesFramework;
    });
  }, [selectedIndustry, selectedFrameworks, selectedDocType]);

  const canProceed = useMemo(() => {
    switch (currentStep) {
      case 'industry':
        return selectedIndustry !== '';
      case 'jurisdiction':
        return selectedJurisdiction !== '';
      case 'frameworks':
        return selectedFrameworks.length > 0;
      case 'documents':
        return availableTemplates.length > 0;
      case 'preview':
        return true;
      default:
        return false;
    }
  }, [currentStep, selectedIndustry, selectedJurisdiction, selectedFrameworks, availableTemplates]);

  const toggleFramework = useCallback((fwId: string) => {
    setSelectedFrameworks((prev) =>
      prev.includes(fwId) ? prev.filter((id) => id !== fwId) : [...prev, fwId]
    );
  }, []);

  const goNext = useCallback(() => {
    const idx = steps.findIndex((s) => s.id === currentStep);
    if (idx < steps.length - 1) {
      setCurrentStep(steps[idx + 1].id);
    }
  }, [currentStep]);

  const goBack = useCallback(() => {
    const idx = steps.findIndex((s) => s.id === currentStep);
    if (idx > 0) {
      setCurrentStep(steps[idx - 1].id);
    }
  }, [currentStep]);

  const handleGenerate = useCallback(
    (template: DocumentTemplate) => {
      setIsGenerating(true);
      setGeneratedDoc(template);
      setTimeout(() => {
        setIsGenerating(false);
        setCurrentStep('preview');
      }, 800);
    },
    []
  );

  const generatePDF = useCallback(() => {
    if (!generatedDoc) return;

    const doc = new jsPDF();
    const industry = industries.find((i) => i.id === selectedIndustry);
    const jurisdiction = jurisdictions.find((j) => j.id === selectedJurisdiction);
    const frameworks = complianceFrameworks.filter((f) => selectedFrameworks.includes(f.id));
    const industryName = toPdfText(industry?.name ?? selectedIndustry);
    const jurisdictionName = toPdfText(jurisdiction?.name ?? selectedJurisdiction);

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let y = margin;

    const addPage = () => {
      doc.addPage();
      y = margin;
    };

    const checkPage = (needed: number) => {
      if (y + needed > doc.internal.pageSize.getHeight() - margin) {
        addPage();
      }
    };

    // Header
    doc.setFillColor(99, 102, 241);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(toPdfText(generatedDoc.title), margin, 26);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated by SpaceSign | ${new Date().toLocaleDateString()}`, margin, 34);
    y = 50;

    // Metadata
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Industry:', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(industryName, margin + 30, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.text('Jurisdiction:', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(jurisdictionName, margin + 30, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.text('Frameworks:', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(toPdfText(frameworks.map((f) => f.name).join(', ')), margin + 30, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.text('Document Type:', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(toPdfText(generatedDoc.type), margin + 30, y);
    y += 12;

    // Divider
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;

    // Description
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Description', margin, y);
    y += 6;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    const descLines = doc.splitTextToSize(toPdfText(generatedDoc.description, ''), contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 5 + 8;

    if (generatedDoc.type === 'Checklist') {
      // Checklist content
      const framework = frameworks[0];
      const items = generateChecklistItems(generatedDoc, framework);

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(99, 102, 241);
      doc.text('Compliance Checklist', margin, y);
      y += 10;

      const categories = [...new Set(items.map((item) => item.category))];
      categories.forEach((category) => {
        checkPage(30);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(40, 40, 40);
        doc.text(toPdfText(category), margin, y);
        y += 7;

        const categoryItems = items.filter((item) => item.category === category);
        categoryItems.forEach((item) => {
          checkPage(12);
          doc.setFontSize(8);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(100, 100, 100);

          // Checkbox
          doc.setDrawColor(180, 180, 180);
          doc.rect(margin, y - 3, 3, 3);
          doc.text(toPdfText(item.requirement).substring(0, 90), margin + 6, y);

          doc.setFont('helvetica', 'bold');
          const priorityColor: [number, number, number] =
            item.priority === 'Critical'
              ? [220, 38, 38]
              : item.priority === 'High'
              ? [234, 88, 12]
              : item.priority === 'Medium'
              ? [59, 130, 246]
              : [107, 114, 128];
          doc.setTextColor(priorityColor[0], priorityColor[1], priorityColor[2]);
          doc.text(item.priority, pageWidth - margin - 15, y);
          y += 6;
        });
        y += 4;
      });
    } else if (generatedDoc.type === 'Audit Trail') {
      // Audit trail content
      const entries = generateAuditEntries(generatedDoc);

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(99, 102, 241);
      doc.text('Audit Trail Log', margin, y);
      y += 10;

      // Table header
      doc.setFillColor(245, 245, 245);
      doc.rect(margin, y - 4, contentWidth, 8, 'F');
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(60, 60, 60);
      doc.text('Action', margin + 2, y);
      doc.text('Description', margin + 50, y);
      doc.text('Date', margin + 120, y);
      doc.text('Status', margin + 145, y);
      y += 10;

      entries.forEach((entry) => {
        checkPage(10);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(40, 40, 40);
        doc.text(toPdfText(entry.action).substring(0, 30), margin + 2, y);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        doc.text(toPdfText(entry.description).substring(0, 50), margin + 50, y);
        doc.text(entry.timestamp, margin + 120, y);

        const statusColor: [number, number, number] =
          entry.status === 'Complete'
            ? [22, 163, 74]
            : entry.status === 'Pending'
            ? [234, 88, 12]
            : [59, 130, 246];
        doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
        doc.text(entry.status, margin + 145, y);
        y += 7;

        doc.setDrawColor(240, 240, 240);
        doc.line(margin, y, pageWidth - margin, y);
        y += 3;
      });
    } else {
      // Regulatory Adherence content
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(99, 102, 241);
      doc.text('Regulatory Adherence Plan', margin, y);
      y += 10;

      generatedDoc.sections.forEach((section, si) => {
        checkPage(25);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(40, 40, 40);
        doc.text(`${si + 1}. ${toPdfText(section)}`, margin, y);
        y += 7;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        const sectionContent = `Implement and document ${toPdfText(section).toLowerCase()} procedures in accordance with ${frameworks.map((f) => toPdfText(f.name)).join(', ')} requirements. Ensure all controls are tested, validated, and maintained with current documentation.`;
        const lines = doc.splitTextToSize(sectionContent, contentWidth - 10);
        doc.text(lines, margin + 5, y);
        y += lines.length * 5 + 6;
      });
    }

    // Footer
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(7);
      doc.setTextColor(160, 160, 160);
      doc.text(
        `SpaceSign Compliance Document Generator | Page ${i} of ${totalPages} | ${new Date().toISOString()}`,
        margin,
        doc.internal.pageSize.getHeight() - 10
      );
    }

    const safeName = (value: string) =>
      toPdfText(value, '')
        .replace(/[\\/:*?"<>|]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    const date = new Date().toISOString().split('T')[0];
    const fileName = `${safeName(generatedDoc.title)} - ${industryName} - ${jurisdictionName} - ${date}.pdf`;
    doc.save(fileName);
  }, [generatedDoc, selectedIndustry, selectedJurisdiction, selectedFrameworks]);

  return (
    <div className="container mx-auto max-w-[1400px] px-8 pt-24 pb-16">
      {/* HERO */}
      <motion.div
        className="text-center max-w-4xl mx-auto mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200/50 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-800">Instant Compliance Documents</span>
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Compliance Document{' '}
          <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            Generator
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Generate ready-to-sign compliance checklists, audit trails, and regulatory adherence
          documents tailored to your industry and jurisdiction.
        </p>
      </motion.div>

      {/* PROGRESS BAR */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === stepIndex;
            const isCompleted = idx < stepIndex;
            return (
              <div key={step.id} className="flex items-center">
                <motion.div
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-blue-600 text-white shadow-lg shadow-emerald-500/25'
                      : isCompleted
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">{step.label}</span>
                </motion.div>
                {idx < steps.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-gray-300 mx-1" />
                )}
              </div>
            );
          })}
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>
      </div>

      {/* STEP CONTENT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl mx-auto mb-10"
        >
          {/* Step 1: Industry Selection */}
          {currentStep === 'industry' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Industry</h2>
              <p className="text-gray-500 mb-6">Choose the industry that best matches your organization.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {industries.map((industry) => (
                  <motion.button
                    key={industry.id}
                    onClick={() => setSelectedIndustry(industry.id)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all ${
                      selectedIndustry === industry.id
                        ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-3xl mb-3 block">{industry.icon}</span>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{industry.name}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{industry.description}</p>
                    {selectedIndustry === industry.id && (
                      <motion.div
                        className="mt-3 flex items-center gap-1.5 text-emerald-600"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-xs font-semibold">Selected</span>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Jurisdiction Selection */}
          {currentStep === 'jurisdiction' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Jurisdiction</h2>
              <p className="text-gray-500 mb-6">Choose the primary jurisdiction for your compliance requirements.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {jurisdictions.map((jurisdiction) => (
                  <motion.button
                    key={jurisdiction.id}
                    onClick={() => setSelectedJurisdiction(jurisdiction.id)}
                    className={`text-center p-5 rounded-2xl border-2 transition-all ${
                      selectedJurisdiction === jurisdiction.id
                        ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-4xl mb-2 block">{jurisdiction.flag}</span>
                    <h3 className="text-sm font-bold text-gray-900">{jurisdiction.name}</h3>
                    {selectedJurisdiction === jurisdiction.id && (
                      <motion.div
                        className="mt-2 flex items-center justify-center gap-1 text-emerald-600"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Framework Selection */}
          {currentStep === 'frameworks' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Compliance Frameworks</h2>
              <p className="text-gray-500 mb-6">
                Choose the frameworks applicable to your organization. We have filtered by your industry and jurisdiction.
              </p>
              {availableFrameworks.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
                  <AlertTriangle className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                  <p className="text-lg font-bold text-gray-600 mb-2">No Matching Frameworks</p>
                  <p className="text-sm text-gray-400">
                    No frameworks match your current industry and jurisdiction combination.
                    Try a different jurisdiction.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableFrameworks.map((fw) => {
                    const isSelected = selectedFrameworks.includes(fw.id);
                    return (
                      <motion.button
                        key={fw.id}
                        onClick={() => toggleFramework(fw.id)}
                        className={`text-left p-5 rounded-2xl border-2 transition-all ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-500/10'
                            : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                        }`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                              frameworkColorMap[fw.id] || 'bg-gray-100 text-gray-700 border-gray-200'
                            }`}
                          >
                            {fw.name}
                          </span>
                          {isSelected && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                              <CheckCircle className="h-5 w-5 text-emerald-600" />
                            </motion.div>
                          )}
                        </div>
                        <h3 className="text-xs font-bold text-gray-900 mb-1">{fw.fullName}</h3>
                        <p className="text-[11px] text-gray-500 leading-relaxed mb-3">{fw.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {fw.categories.slice(0, 3).map((cat) => (
                            <span
                              key={cat}
                              className="text-[9px] font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded"
                            >
                              {cat}
                            </span>
                          ))}
                          {fw.categories.length > 3 && (
                            <span className="text-[9px] font-medium text-gray-400">
                              +{fw.categories.length - 3} more
                            </span>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Step 4: Document Type & Templates */}
          {currentStep === 'documents' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Document Type</h2>
              <p className="text-gray-500 mb-6">Select the type of compliance document to generate.</p>

              {/* Document Type Tabs */}
              <div className="flex gap-3 mb-8">
                {(['Checklist', 'Audit Trail', 'Regulatory Adherence'] as const).map((type) => (
                  <motion.button
                    key={type}
                    onClick={() => setSelectedDocType(type)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                      selectedDocType === type
                        ? 'bg-gradient-to-r from-emerald-600 to-blue-600 text-white shadow-lg shadow-emerald-500/25'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <ClipboardList className="h-4 w-4" />
                    {type}
                  </motion.button>
                ))}
              </div>

              {/* Template Cards */}
              {availableTemplates.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-lg font-bold text-gray-600 mb-2">No Templates Available</p>
                  <p className="text-sm text-gray-400">
                    No {selectedDocType.toLowerCase()} templates match your selected frameworks.
                    Try selecting different frameworks.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableTemplates.map((template, i) => (
                    <motion.div
                      key={template.id}
                      className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ y: -2, boxShadow: '0 8px 25px -5px rgba(0,0,0,0.1)' }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            documentTypeColors[template.type]
                          }`}
                        >
                          {template.type}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 mb-2">{template.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">{template.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {template.frameworks.slice(0, 3).map((fwId) => {
                          const fw = complianceFrameworks.find((f) => f.id === fwId);
                          return (
                            <span
                              key={fwId}
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                                frameworkColorMap[fwId] || 'bg-gray-100 text-gray-700 border-gray-200'
                              }`}
                            >
                              {fw?.name || fwId}
                            </span>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="h-3 w-3 text-gray-400" />
                        <span className="text-[10px] text-gray-400">
                          {template.sections.length} sections
                        </span>
                      </div>
                      <motion.button
                        onClick={() => handleGenerate(template)}
                        disabled={isGenerating}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-blue-600 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all disabled:opacity-50"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        {isGenerating ? 'Generating...' : 'Generate Document'}
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 5: Preview & Download */}
          {currentStep === 'preview' && generatedDoc && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Preview & Download</h2>
              <p className="text-gray-500 mb-6">Review your generated compliance document and download or sign it.</p>

              {/* Document Preview */}
              <motion.div
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {/* Document Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5" />
                    <span className="text-xs font-semibold opacity-80">Generated Document</span>
                  </div>
                  <h3 className="text-xl font-bold">{generatedDoc.title}</h3>
                  <p className="text-sm opacity-80 mt-1">
                    {industries.find((i) => i.id === selectedIndustry)?.name} |{' '}
                    {jurisdictions.find((j) => j.id === selectedJurisdiction)?.name} |{' '}
                    {complianceFrameworks
                      .filter((f) => selectedFrameworks.includes(f.id))
                      .map((f) => f.name)
                      .join(', ')}
                  </p>
                </div>

                {/* Document Body */}
                <div className="p-6">
                  <p className="text-sm text-gray-600 mb-6">{generatedDoc.description}</p>

                  <h4 className="text-sm font-bold text-gray-900 mb-3">Document Sections:</h4>
                  <div className="space-y-2 mb-6">
                    {generatedDoc.sections.map((section, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                          {i + 1}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{section}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 border border-blue-100">
                    <Info className="h-4 w-4 text-blue-600 shrink-0" />
                    <p className="text-xs text-blue-700">
                      This document is ready for review and signature. Download the PDF or sign directly with SpaceSign.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={generatePDF}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-bold shadow-lg shadow-emerald-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="h-5 w-5" />
                  Download PDF
                </motion.button>
                <motion.a
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-lg shadow-purple-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Pen className="h-5 w-5" />
                  Sign with SpaceSign
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* NAVIGATION BUTTONS */}
      {currentStep !== 'preview' && (
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <motion.button
            onClick={goBack}
            disabled={stepIndex === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              stepIndex === 0
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-600 bg-white border border-gray-200 hover:bg-gray-50'
            }`}
            whileHover={stepIndex > 0 ? { scale: 1.03 } : {}}
            whileTap={stepIndex > 0 ? { scale: 0.97 } : {}}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </motion.button>
          <motion.button
            onClick={goNext}
            disabled={!canProceed}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              canProceed
                ? 'bg-gradient-to-r from-emerald-600 to-blue-600 text-white shadow-lg shadow-emerald-500/25'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            whileHover={canProceed ? { scale: 1.03 } : {}}
            whileTap={canProceed ? { scale: 0.97 } : {}}
          >
            {stepIndex === steps.length - 2 ? 'Generate' : 'Continue'}
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      )}

      {/* RESTART BUTTON */}
      {currentStep === 'preview' && (
        <div className="max-w-5xl mx-auto mt-6 text-center">
          <motion.button
            onClick={() => {
              setCurrentStep('industry');
              setSelectedIndustry('');
              setSelectedJurisdiction('');
              setSelectedFrameworks([]);
              setSelectedDocType('Checklist');
              setGeneratedDoc(null);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Start Over
          </motion.button>
        </div>
      )}

      {/* TRUST BADGES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12 max-w-4xl mx-auto">
        {[
          { icon: ShieldCheck, label: 'Regulatory Compliant', color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
          { icon: Globe, label: 'Multi-Jurisdiction', color: 'text-blue-600 bg-blue-50 border-blue-100' },
          { icon: Lock, label: 'Secure Documents', color: 'text-purple-600 bg-purple-50 border-purple-100' },
          { icon: Zap, label: 'Instant Generation', color: 'text-amber-600 bg-amber-50 border-amber-100' },
        ].map((badge) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              className="flex items-center justify-center gap-2 rounded-xl p-3 border bg-white"
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <Icon className={`h-4 w-4 ${badge.color.split(' ')[0]}`} />
              <span className="text-xs font-semibold text-gray-700">{badge.label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* CTA SECTION */}
      <motion.div
        className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden mt-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Automate Your Compliance
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Generate, sign, and manage compliance documents at scale with SpaceSign&apos;s
            AI-powered platform.
          </p>
          <div className="flex gap-4 justify-center items-center">
            <motion.a
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-emerald-700 shadow-xl"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.98 }}
            >
              View Pricing
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
