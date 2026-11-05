'use client';

import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  Calculator,
  Clock,
  DollarSign,
  FileText,
  TrendingUp,
  ArrowRight,
  Download,
  Sparkles,
  CheckCircle,
  Zap,
  Shield,
  BarChart3,
  Users,
  RotateCcw,
  Info,
  ChevronDown,
  ArrowDown,
  Trophy,
  Target,
  Timer,
  Coins,
} from 'lucide-react';
import { jsPDF } from 'jspdf';

interface InputValues {
  documentVolume: number;
  signingTimeMinutes: number;
  employeeHourlyRate: number;
  digitalCostPerDocument: number;
  employeesCount: number;
}

interface Results {
  manualAnnualCost: number;
  digitalAnnualCost: number;
  annualSavings: number;
  timeSavedHours: number;
  timeSavedDays: number;
  roiPercentage: number;
  breakEvenDays: number;
  productivityGain: number;
}

const defaultValues: InputValues = {
  documentVolume: 500,
  signingTimeMinutes: 15,
  employeeHourlyRate: 35,
  digitalCostPerDocument: 1.5,
  employeesCount: 5,
};

const presets = [
  { label: 'Small Business', emoji: '🏢', docs: 200, time: 20, rate: 30, digital: 1.5, employees: 3 },
  { label: 'Mid-Market', emoji: '🏬', docs: 1000, time: 15, rate: 40, digital: 1.2, employees: 10 },
  { label: 'Enterprise', emoji: '🏗️', docs: 5000, time: 12, rate: 55, digital: 0.8, employees: 50 },
];

const sliderConfigs = [
  { key: 'documentVolume' as const, label: 'Monthly Document Volume', icon: FileText, color: 'purple', min: 10, max: 10000, step: 10, unit: 'docs', description: 'documents requiring signatures per month' },
  { key: 'signingTimeMinutes' as const, label: 'Avg. Signing Time', icon: Clock, color: 'blue', min: 1, max: 120, step: 1, unit: 'min', description: 'minutes per document (prep, print, sign, send)' },
  { key: 'employeeHourlyRate' as const, label: 'Employee Hourly Rate', icon: DollarSign, color: 'green', min: 5, max: 200, step: 1, unit: '$/hr', description: 'average fully-loaded hourly cost' },
];

const advancedSliderConfigs = [
  { key: 'digitalCostPerDocument' as const, label: 'Digital Cost / Document', icon: Coins, color: 'amber', min: 0.1, max: 10, step: 0.1, unit: '$', description: 'SpaceSign per-document fee' },
  { key: 'employeesCount' as const, label: 'Employees Involved', icon: Users, color: 'indigo', min: 1, max: 200, step: 1, unit: 'people', description: 'number of employees handling documents' },
];

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prevValue = useRef(0);

  useEffect(() => {
    if (!ref.current) return;
    const controls = animate(prevValue.current, value, {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (latest) => {
        if (ref.current) {
          const formatted = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }).format(latest);
          ref.current.textContent = `${prefix}${formatted}${suffix}`;
        }
      },
    });
    prevValue.current = value;
    return () => controls.stop();
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref}>{`${prefix}${new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value)}${suffix}`}</span>;
}

function SliderInput({
  config,
  value,
  onChange,
}: {
  config: typeof sliderConfigs[number] | typeof advancedSliderConfigs[number];
  value: number;
  onChange: (val: number) => void;
}) {
  const Icon = config.icon;
  const percentage = ((value - config.min) / (config.max - config.min)) * 100;

  const colorMap: Record<string, { track: string; thumb: string; bg: string; text: string }> = {
    purple: { track: 'bg-purple-500', thumb: 'shadow-purple-500/40', bg: 'bg-purple-50', text: 'text-purple-600' },
    blue: { track: 'bg-blue-500', thumb: 'shadow-blue-500/40', bg: 'bg-blue-50', text: 'text-blue-600' },
    green: { track: 'bg-green-500', thumb: 'shadow-green-500/40', bg: 'bg-green-50', text: 'text-green-600' },
    amber: { track: 'bg-amber-500', thumb: 'shadow-amber-500/40', bg: 'bg-amber-50', text: 'text-amber-600' },
    indigo: { track: 'bg-indigo-500', thumb: 'shadow-indigo-500/40', bg: 'bg-indigo-50', text: 'text-indigo-600' },
  };
  const colors = colorMap[config.color] || colorMap.purple;

  const displayValue = config.key === 'employeeHourlyRate' || config.key === 'digitalCostPerDocument'
    ? `$${value.toFixed(config.step < 1 ? 1 : 0)}`
    : `${value.toLocaleString()} ${config.unit}`;

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <div className={`${colors.bg} p-1 rounded-lg`}>
            <Icon className={`h-3.5 w-3.5 ${colors.text}`} />
          </div>
          {config.label}
        </label>
        <motion.span
          key={value}
          initial={{ scale: 1.2, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-sm font-bold ${colors.text} ${colors.bg} px-2.5 py-0.5 rounded-lg`}
        >
          {displayValue}
        </motion.span>
      </div>

      <div className="relative h-10 flex items-center">
        {/* Track background */}
        <div className="absolute inset-x-0 h-2 bg-gray-100 rounded-full overflow-hidden">
          {/* Filled portion */}
          <motion.div
            className={`h-full ${colors.track} rounded-full`}
            initial={false}
            animate={{ width: `${percentage}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>

        {/* Range input (invisible, on top) */}
        <input
          type="range"
          min={config.min}
          max={config.max}
          step={config.step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-x-0 w-full h-10 opacity-0 cursor-pointer z-10"
        />

        {/* Custom thumb */}
        <motion.div
          className={`absolute h-5 w-5 rounded-full bg-white border-2 border-current shadow-lg ${colors.thumb} pointer-events-none`}
          style={{ left: `calc(${percentage}% - 10px)` }}
          initial={false}
          animate={{ left: `calc(${percentage}% - 10px)` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          whileHover={{ scale: 1.2 }}
        />
      </div>

      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-gray-400">{config.key === 'employeeHourlyRate' || config.key === 'digitalCostPerDocument' ? `$${config.min}` : config.min.toLocaleString()}</span>
        <span className="text-[10px] text-gray-400">{config.description}</span>
        <span className="text-[10px] text-gray-400">{config.key === 'employeeHourlyRate' || config.key === 'digitalCostPerDocument' ? `$${config.max}` : config.max.toLocaleString()}</span>
      </div>
    </div>
  );
}

function CostBreakdownChart({ manualCost, digitalCost }: { manualCost: number; digitalCost: number }) {
  const maxCost = Math.max(manualCost, digitalCost, 1);
  const manualPercent = (manualCost / maxCost) * 100;
  const digitalPercent = (digitalCost / maxCost) * 100;

  const manualBarPoints = useMemo(() => {
    const points: string[] = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 100;
      const wave = Math.sin((i / steps) * Math.PI * 2 + 1) * 3;
      const y = 100 - (manualPercent * 0.8) + wave;
      points.push(`${x},${y}`);
    }
    points.push('100,100');
    points.push('0,100');
    return points.join(' ');
  }, [manualPercent]);

  const digitalBarPoints = useMemo(() => {
    const points: string[] = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 100;
      const wave = Math.sin((i / steps) * Math.PI * 2) * 2;
      const y = 100 - (digitalPercent * 0.8) + wave;
      points.push(`${x},${y}`);
    }
    points.push('100,100');
    points.push('0,100');
    return points.join(' ');
  }, [digitalPercent]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
      <h3 className="text-lg font-bold text-gray-900 mb-2">Cost Comparison</h3>
      <p className="text-sm text-gray-500 mb-6">Visual breakdown of annual costs</p>

      {/* SVG Chart */}
      <div className="relative h-48 mb-6">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          {/* Grid lines */}
          {[20, 40, 60, 80].map((y) => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#f3f4f6" strokeWidth="0.5" />
          ))}

          {/* Manual cost area */}
          <motion.polygon
            points={manualBarPoints}
            fill="url(#manualGradient)"
            opacity={0.9}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.8 }}
          />

          {/* Digital cost area */}
          <motion.polygon
            points={digitalBarPoints}
            fill="url(#digitalGradient)"
            opacity={0.9}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <defs>
            <linearGradient id="manualGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="digitalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-2">
          {['$', '', '', '', '$0'].map((label, i) => (
            <span key={i} className="text-[10px] text-gray-400 font-medium">{label}</span>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-sm font-semibold text-gray-600">Manual Process</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm font-semibold text-gray-600">Digital Signatures</span>
        </div>
      </div>

      {/* Bar comparison */}
      <div className="mt-6 space-y-3">
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Manual</span>
            <AnimatedNumber value={manualCost} prefix="$" suffix="/yr" />
          </div>
          <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full relative overflow-hidden"
              initial={false}
              animate={{ width: `${manualPercent}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
            </motion.div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Digital</span>
            <AnimatedNumber value={digitalCost} prefix="$" suffix="/yr" />
          </div>
          <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full relative overflow-hidden"
              initial={false}
              animate={{ width: `${digitalPercent}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SavingsGauge({ percentage }: { percentage: number }) {
  const clamped = Math.min(Math.max(percentage, 0), 100);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (clamped / 100) * circumference * 0.75;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="120" height="100" viewBox="0 0 120 100">
        {/* Background arc */}
        <circle
          cx="60"
          cy="55"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="8"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform="rotate(135, 60, 55)"
        />
        {/* Animated arc */}
        <motion.circle
          cx="60"
          cy="55"
          r="45"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="8"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          strokeLinecap="round"
          transform="rotate(135, 60, 55)"
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <AnimatedNumber value={percentage} suffix="%" />
        <p className="text-[10px] text-gray-500 font-medium mt-0.5">Efficiency</p>
      </div>
    </div>
  );
}

function InteractiveComparison({ manualCost, digitalCost, savings }: { manualCost: number; digitalCost: number; savings: number }) {
  const [hovered, setHovered] = useState<'manual' | 'digital' | null>(null);
  const sliderX = useMotionValue(50);
  const manualOpacity = useTransform(sliderX, [0, 50, 100], [0.3, 0.8, 1]);
  const digitalOpacity = useTransform(sliderX, [0, 50, 100], [1, 0.8, 0.3]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          <Target className="h-4 w-4 text-purple-500" />
          Interactive Comparison
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">Hover to explore each scenario</p>
      </div>

      <div className="grid grid-cols-2 divide-x divide-gray-100">
        {/* Manual Side */}
        <motion.div
          className="p-6 cursor-pointer relative overflow-hidden"
          style={{ opacity: manualOpacity }}
          onHoverStart={() => setHovered('manual')}
          onHoverEnd={() => setHovered(null)}
          whileHover={{ backgroundColor: 'rgba(254, 226, 226, 0.3)' }}
        >
          <AnimatePresence>
            {hovered === 'manual' && (
              <motion.div
                className="absolute inset-0 bg-red-50/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center mb-3">
              <Timer className="h-5 w-5 text-red-600" />
            </div>
            <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Manual Process</p>
            <AnimatedNumber value={manualCost} prefix="$" suffix="/yr" />
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-red-400" />
                Printing & mailing costs
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-red-400" />
                Manual data entry
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-red-400" />
                Physical storage
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-red-400" />
                Chasing signatures
              </div>
            </div>
          </div>
        </motion.div>

        {/* Digital Side */}
        <motion.div
          className="p-6 cursor-pointer relative overflow-hidden"
          style={{ opacity: digitalOpacity }}
          onHoverStart={() => setHovered('digital')}
          onHoverEnd={() => setHovered(null)}
          whileHover={{ backgroundColor: 'rgba(187, 247, 208, 0.3)' }}
        >
          <AnimatePresence>
            {hovered === 'digital' && (
              <motion.div
                className="absolute inset-0 bg-green-50/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-3">
              <Zap className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-1">Digital Signatures</p>
            <AnimatedNumber value={digitalCost} prefix="$" suffix="/yr" />
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-green-400" />
                Instant delivery
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-green-400" />
                Automated workflows
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-green-400" />
                Cloud storage included
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-1 h-1 rounded-full bg-green-400" />
                Auto-reminders
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Savings callout */}
      <motion.div
        className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-t border-green-100"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-center gap-2">
          <ArrowDown className="h-4 w-4 text-green-600" />
          <span className="text-sm font-bold text-green-700">
            You save <AnimatedNumber value={savings} prefix="$" suffix=" per year" /> with digital
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function ESignatureROICalculator() {
  const [values, setValues] = useState<InputValues>(defaultValues);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const handleSliderChange = useCallback((field: keyof InputValues, value: number) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setActivePreset(null);
  }, []);

  const applyPreset = useCallback((preset: typeof presets[number]) => {
    setValues({
      documentVolume: preset.docs,
      signingTimeMinutes: preset.time,
      employeeHourlyRate: preset.rate,
      digitalCostPerDocument: preset.digital,
      employeesCount: preset.employees,
    });
    setActivePreset(preset.label);
  }, []);

  const results = useMemo<Results>(() => {
    const annualDocuments = values.documentVolume * 12;
    const manualTimeHours = (values.signingTimeMinutes / 60) * annualDocuments;
    const manualCost = manualTimeHours * values.employeeHourlyRate;
    const digitalCost = annualDocuments * values.digitalCostPerDocument;
    const savings = manualCost - digitalCost;
    const roi = digitalCost > 0 ? ((savings / digitalCost) * 100) : 0;
    const timeSavedHrs = manualTimeHours * 0.85;
    const timeSavedDays = timeSavedHrs / 8;
    const breakEven = savings > 0 ? (digitalCost / (savings / 365)) : 0;
    const productivityGain = (timeSavedHrs / (values.employeesCount * 2080)) * 100;

    return {
      manualAnnualCost: manualCost,
      digitalAnnualCost: digitalCost,
      annualSavings: savings,
      timeSavedHours: timeSavedHrs,
      timeSavedDays: timeSavedDays,
      roiPercentage: roi,
      breakEvenDays: breakEven,
      productivityGain: Math.min(productivityGain, 100),
    };
  }, [values]);

  const formatCurrency = (num: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(num);

  const formatNumber = (num: number) =>
    new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(num);

  const generatePDF = useCallback(async () => {
    setPdfGenerating(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();

      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, pageWidth, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('E-Signature ROI Analysis Report', pageWidth / 2, 20, { align: 'center' });
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('SpaceSign | space-sign.ai', pageWidth / 2, 30, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, pageWidth / 2, 37, { align: 'center' });

      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Input Parameters', 20, 58);
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 61, pageWidth - 20, 61);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const inputRows: [string, string][] = [
        ['Monthly Document Volume', `${formatNumber(values.documentVolume)} documents`],
        ['Average Signing Time', `${values.signingTimeMinutes} minutes`],
        ['Employee Hourly Rate', formatCurrency(values.employeeHourlyRate)],
        ['Digital Cost Per Document', formatCurrency(values.digitalCostPerDocument)],
        ['Employees Involved', `${values.employeesCount}`],
        ['Annual Document Volume', `${formatNumber(values.documentVolume * 12)} documents`],
      ];

      let y = 68;
      inputRows.forEach(([label, value]) => {
        doc.setFont('helvetica', 'normal');
        doc.text(label, 25, y);
        doc.setFont('helvetica', 'bold');
        doc.text(value, 120, y);
        y += 8;
      });

      y += 5;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Financial Results', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      const resultRows: [string, string][] = [
        ['Current Annual Manual Cost', formatCurrency(results.manualAnnualCost)],
        ['Annual Digital Signature Cost', formatCurrency(results.digitalAnnualCost)],
        ['Annual Cost Savings', formatCurrency(results.annualSavings)],
        ['Return on Investment (ROI)', `${formatNumber(results.roiPercentage)}%`],
        ['Break-Even Period', `${formatNumber(results.breakEvenDays)} days`],
      ];

      resultRows.forEach(([label, value]) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text(label, 25, y);
        doc.setFont('helvetica', 'bold');
        doc.text(value, 120, y);
        y += 8;
      });

      y += 5;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Time Savings', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      const timeRows: [string, string][] = [
        ['Annual Hours Saved', `${formatNumber(results.timeSavedHours)} hours`],
        ['Equivalent Working Days', `${formatNumber(results.timeSavedDays)} days`],
        ['Productivity Gain', `${results.productivityGain.toFixed(1)}%`],
      ];

      timeRows.forEach(([label, value]) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text(label, 25, y);
        doc.setFont('helvetica', 'bold');
        doc.text(value, 120, y);
        y += 8;
      });

      y += 8;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Key Benefits of Switching to Digital Signatures', 20, y);
      y += 3;
      doc.line(20, y, pageWidth - 20, y);
      y += 8;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const benefits = [
        `Save ${formatCurrency(results.annualSavings)} annually in document processing costs`,
        `Recover ${formatNumber(results.timeSavedHours)} hours per year in productive time`,
        `Achieve ${formatNumber(results.roiPercentage)}% return on investment`,
        `Break even in just ${formatNumber(results.breakEvenDays)} days`,
        `Reduce document turnaround from days to minutes`,
        `Eliminate printing, shipping, and storage costs`,
        `Improve compliance with audit trails and tamper-proof records`,
      ];

      benefits.forEach((benefit) => {
        doc.text(`• ${benefit}`, 25, y);
        y += 7;
      });

      doc.setFillColor(245, 245, 250);
      doc.rect(0, 260, pageWidth, 37, 'F');
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text('This report is generated by SpaceSign E-Signature ROI Calculator.', pageWidth / 2, 272, { align: 'center' });
      doc.text('For more information, visit space-sign.ai or contact us at info@spaceaiapp.com', pageWidth / 2, 278, { align: 'center' });
      doc.text('© ' + new Date().getFullYear() + ' Space AI Inc. All rights reserved.', pageWidth / 2, 284, { align: 'center' });

      doc.save('SpaceSign-ROI-Report.pdf');
    } catch {
      // Silently handle PDF generation errors
    } finally {
      setPdfGenerating(false);
    }
  }, [values, results]);

  const resetForm = useCallback(() => {
    setValues(defaultValues);
    setActivePreset(null);
  }, []);

  return (
    <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      {/* HERO */}
      <motion.div
        className="text-center max-w-4xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 border border-purple-200/50 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <Calculator className="h-4 w-4 text-purple-600" />
          <span className="text-sm font-semibold text-purple-800">Free ROI Calculator</span>
        </motion.div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          E-Signature{' '}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            ROI Calculator
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Calculate your annual cost savings, time recovered, and ROI from switching to
          digital signatures. Download a PDF report for stakeholder buy-in.
        </p>
      </motion.div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 mb-16">
        {/* INPUT PANEL */}
        <motion.div
          className="xl:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Your Numbers
              </h2>
              <motion.button
                onClick={resetForm}
                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </motion.button>
            </div>

            {/* Presets */}
            <div className="mb-8">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Presets</p>
              <div className="grid grid-cols-3 gap-2">
                {presets.map((preset) => (
                  <motion.button
                    key={preset.label}
                    onClick={() => applyPreset(preset)}
                    className={`px-3 py-2.5 text-xs font-semibold rounded-xl border transition-all ${
                      activePreset === preset.label
                        ? 'border-purple-300 bg-purple-100 text-purple-700 shadow-md shadow-purple-200'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700'
                    }`}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="mr-1">{preset.emoji}</span>
                    {preset.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Slider Inputs */}
            <div className="space-y-6">
              {sliderConfigs.map((config) => (
                <SliderInput
                  key={config.key}
                  config={config}
                  value={values[config.key]}
                  onChange={(val) => handleSliderChange(config.key, val)}
                />
              ))}

              {/* Advanced Toggle */}
              <motion.button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
                whileTap={{ scale: 0.97 }}
              >
                <motion.div
                  animate={{ rotate: showAdvanced ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
                Advanced Options
              </motion.button>

              {/* Advanced Sliders */}
              <AnimatePresence>
                {showAdvanced && (
                  <motion.div
                    className="space-y-6 pl-4 border-l-2 border-purple-100"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {advancedSliderConfigs.map((config) => (
                      <SliderInput
                        key={config.key}
                        config={config}
                        value={values[config.key]}
                        onChange={(val) => handleSliderChange(config.key, val)}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Download PDF */}
            <motion.button
              onClick={generatePDF}
              disabled={pdfGenerating}
              className="mt-8 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg shadow-lg shadow-purple-500/25 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden"
              whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -12px rgba(139, 92, 246, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Animated shimmer */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
              <span className="relative z-10 flex items-center gap-2">
                {pdfGenerating ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating Report...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Download PDF Report
                  </>
                )}
              </span>
            </motion.button>
            <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
              <Info className="h-3 w-3" />
              Ready-to-share stakeholder report
            </p>
          </div>
        </motion.div>

        {/* RESULTS PANEL */}
        <motion.div
          className="xl:col-span-3 space-y-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Top Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Annual Savings', value: results.annualSavings, prefix: '$', icon: TrendingUp, gradient: 'from-green-50 to-emerald-50', border: 'border-green-200/60', iconBg: 'bg-green-100 text-green-600', text: 'text-green-700' },
              { label: 'Hours Saved / Year', value: results.timeSavedHours, prefix: '', icon: Clock, gradient: 'from-blue-50 to-cyan-50', border: 'border-blue-200/60', iconBg: 'bg-blue-100 text-blue-600', text: 'text-blue-700' },
              { label: 'ROI', value: results.roiPercentage, prefix: '', suffix: '%', icon: BarChart3, gradient: 'from-purple-50 to-violet-50', border: 'border-purple-200/60', iconBg: 'bg-purple-100 text-purple-600', text: 'text-purple-700' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className={`bg-gradient-to-br ${stat.gradient} rounded-2xl border ${stat.border} p-6 text-center relative overflow-hidden`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  whileHover={{ scale: 1.03, y: -4 }}
                >
                  {/* Decorative pulse */}
                  <motion.div
                    className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  />
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${stat.iconBg} mb-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className={`text-3xl sm:text-4xl font-extrabold ${stat.text}`}>
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix || ''} />
                  </p>
                  <p className={`text-sm font-semibold ${stat.text} opacity-80 mt-1`}>{stat.label}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Cost Breakdown Chart */}
          <CostBreakdownChart manualCost={results.manualAnnualCost} digitalCost={results.digitalAnnualCost} />

          {/* Interactive Comparison */}
          <InteractiveComparison
            manualCost={results.manualAnnualCost}
            digitalCost={results.digitalAnnualCost}
            savings={results.annualSavings}
          />

          {/* Time & Efficiency Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
              whileHover={{ y: -2, boxShadow: '0 8px 25px -5px rgba(0,0,0,0.1)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-100 text-blue-600">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900">Time Recovery</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Hours saved per year', value: results.timeSavedHours, suffix: 'h' },
                  { label: 'Working days recovered', value: results.timeSavedDays, suffix: ' days' },
                  { label: 'Break-even period', value: results.breakEvenDays, suffix: ' days' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className="text-sm font-bold text-gray-900">
                      <AnimatedNumber value={item.value} suffix={item.suffix} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <SavingsGauge percentage={results.productivityGain} />
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
              whileHover={{ y: -2, boxShadow: '0 8px 25px -5px rgba(0,0,0,0.1)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-purple-100 text-purple-600">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900">Efficiency Gains</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Productivity increase', value: results.productivityGain, suffix: '%', decimals: 1 },
                  { label: 'Annual documents', value: values.documentVolume * 12, suffix: '' },
                  { label: 'Cost per document saved', value: (results.manualAnnualCost - results.digitalAnnualCost) / Math.max(values.documentVolume * 12, 1), prefix: '$', suffix: '', decimals: 2 },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className="text-sm font-bold text-gray-900">
                      <AnimatedNumber value={item.value} prefix={item.prefix || ''} suffix={item.suffix} decimals={item.decimals || 0} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <SavingsGauge percentage={Math.min(results.roiPercentage / 10, 100)} />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">ROI Rating</p>
                    <p className="text-lg font-extrabold text-purple-700">
                      {results.roiPercentage > 500 ? 'Exceptional' : results.roiPercentage > 200 ? 'Excellent' : results.roiPercentage > 100 ? 'Good' : 'Moderate'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 5-Year Projection */}
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Animated dots */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-1 w-1 bg-white/10 rounded-full"
                  style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                  animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.5, 1] }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                />
              ))}
            </div>

            <div className="relative z-10">
              <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 shrink-0 text-green-400" />
                5-Year Savings Projection
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
                {[1, 2, 3, 4, 5].map((year) => (
                  <motion.div
                    key={year}
                    className="min-w-0 text-center p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10 last:col-span-2 sm:last:col-span-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * year }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  >
                    <p className="text-xs text-gray-400 mb-1">Year {year}</p>
                    <p className="text-base sm:text-lg lg:text-xl xl:text-2xl font-extrabold text-green-400 tabular-nums leading-tight break-words">
                      <AnimatedNumber value={results.annualSavings * year} prefix="$" />
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">cumulative</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Shield, label: 'ESIGN & eIDAS', color: 'text-green-600 bg-green-50 border-green-100' },
              { icon: CheckCircle, label: 'Legally Binding', color: 'text-blue-600 bg-blue-50 border-blue-100' },
              { icon: Zap, label: 'Instant Processing', color: 'text-amber-600 bg-amber-50 border-amber-100' },
              { icon: Trophy, label: 'Audit Trail', color: 'text-purple-600 bg-purple-50 border-purple-100' },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.label}
                  className={`flex items-center gap-2 rounded-xl p-3 border bg-white`}
                  whileHover={{ scale: 1.03, y: -2 }}
                >
                  <Icon className={`h-4 w-4 ${badge.color.split(' ')[0]}`} />
                  <span className="text-xs font-semibold text-gray-700">{badge.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* CTA SECTION */}
      <motion.div
        className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Start Saving Today
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of businesses using SpaceSign for secure,
            AI-powered e-signatures and contract management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-purple-700 shadow-xl"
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

      {/* Global shimmer keyframes */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
