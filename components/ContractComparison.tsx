'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  AlertCircle,
  ArrowRight,
  ArrowRightLeft,
  Ban,
  Check,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  CreditCard,
  Download,
  FileDiff,
  FileText,
  FileUp,
  GitCompare,
  Info,
  Loader2,
  Lock,
  Minus,
  PencilLine,
  Plus,
  RefreshCw,
  Upload,
  X,
} from 'lucide-react';

type DiffTokenType = 'equal' | 'added' | 'removed';
type ChangeType = 'added' | 'removed' | 'modified';
type Filter = 'all' | ChangeType | 'payment';
type VersionMode = 'upload' | 'paste';

interface VersionState {
  text: string;
  file: File | null;
  mode: VersionMode;
}

interface DiffToken {
  type: DiffTokenType;
  text: string;
}

interface WordDiff {
  original: DiffToken[];
  revised: DiffToken[];
}

interface ContractChange {
  id: string;
  type: ChangeType;
  originalIndex?: number;
  revisedIndex?: number;
  original?: string;
  revised?: string;
  similarity?: number;
  payment: boolean;
}

interface PaymentFact {
  kind: string;
  value: string;
  normalized: string;
  context: string;
}

interface PaymentChange {
  id: string;
  kind: string;
  type: ChangeType;
  oldValue?: string;
  newValue?: string;
  context: string;
}

interface ComparisonReport {
  changes: ContractChange[];
  added: number;
  removed: number;
  modified: number;
  unchanged: number;
  paymentChanges: PaymentChange[];
  originalWords: number;
  revisedWords: number;
  originalParagraphs: number;
  revisedParagraphs: number;
  similarity: number;
  generatedAt: string;
  originalName: string;
  revisedName: string;
}

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MIN_TEXT_CHARS = 80;
const MAX_UNITS = 1200;
const SIMILARITY_THRESHOLD = 0.45;

const PAYMENT_RE =
  /\b(?:payments?|invoices?|invoiced|fees?|compensation|consideration|billing|payable|remuneration|salary|royalt(?:y|ies)|late\s+(?:fee|charge|payment)|amount\s+due|net\s*\d+|interest|price)\b/i;

const changeConfig = {
  added: {
    label: 'Added',
    icon: Plus,
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    panel: 'bg-emerald-50/70 border-emerald-100',
    accent: 'text-emerald-600',
  },
  removed: {
    label: 'Removed',
    icon: Minus,
    badge: 'bg-red-100 text-red-800 border-red-200',
    panel: 'bg-red-50/70 border-red-100',
    accent: 'text-red-600',
  },
  modified: {
    label: 'Modified',
    icon: PencilLine,
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    panel: 'bg-amber-50/60 border-amber-100',
    accent: 'text-amber-600',
  },
} as const;

function countNonWhitespace(value: string): number {
  return value.replace(/\s+/g, '').length;
}

function countWords(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function getFileKind(file: File): 'pdf' | 'text' | null {
  const name = file.name.toLowerCase();
  if (file.type === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
  if (
    file.type === 'text/plain' ||
    file.type === 'text/markdown' ||
    name.endsWith('.txt') ||
    name.endsWith('.md')
  ) {
    return 'text';
  }
  return null;
}

function validateFile(file: File): string | null {
  if (file.size === 0) return 'This file is empty. Please choose a different file.';
  if (file.size > MAX_FILE_BYTES) return 'File is too large. Please upload a file smaller than 20 MB.';
  if (!getFileKind(file)) {
    return 'Unsupported file type. Please upload a PDF, TXT, or MD file, or paste the text instead.';
  }
  return null;
}

function normalizeText(input: string): string {
  return input
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isContentUnit(value: string): boolean {
  if (value.length < 3) return false;
  if (/^\d{1,3}$/.test(value)) return false;
  if (/^page\s+\d+(\s+of\s+\d+)?$/i.test(value)) return false;
  if (/^(?:-|\u2014)?\s*\d+\s*(?:-|\u2014)?$/.test(value)) return false;
  return true;
}

function splitLargeBlock(block: string): string[] {
  if (block.length <= 900) return [block];
  const sentences = block.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [block];
  const chunks: string[] = [];
  let current = '';

  sentences.forEach((sentence) => {
    if (current && (current + sentence).length > 900) {
      chunks.push(current.trim());
      current = '';
    }
    current += sentence;
  });

  if (current.trim()) chunks.push(current.trim());
  return chunks.length > 0 ? chunks : [block];
}

function limitUnits(units: string[]): string[] {
  if (units.length <= MAX_UNITS) return units;
  const factor = Math.ceil(units.length / MAX_UNITS);
  const merged: string[] = [];
  for (let index = 0; index < units.length; index += factor) {
    merged.push(units.slice(index, index + factor).join(' '));
  }
  return merged;
}

function prepareUnits(input: string): string[] {
  const text = normalizeText(input);
  if (!text) return [];

  let blocks = text
    .split(/\n{2,}/)
    .map((block) => block.replace(/\s+/g, ' ').trim())
    .filter(isContentUnit);

  if (blocks.length < 4) {
    const lineBlocks = text
      .split(/\n+/)
      .map((block) => block.replace(/\s+/g, ' ').trim())
      .filter(isContentUnit);
    if (lineBlocks.length > blocks.length) blocks = lineBlocks;
  }

  const expanded: string[] = [];
  blocks.forEach((block) => {
    expanded.push(...splitLargeBlock(block));
  });

  return limitUnits(expanded);
}

function canonical(value: string): string {
  return value
    .toLowerCase()
    .replace(/[“”‘’]/g, "'")
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

interface DiffOp {
  type: 'equal' | 'delete' | 'insert';
  aIndex?: number;
  bIndex?: number;
}

function computeOps(a: string[], b: string[]): DiffOp[] {
  const n = a.length;
  const m = b.length;
  if (n === 0) return b.map((_, index) => ({ type: 'insert' as const, bIndex: index }));
  if (m === 0) return a.map((_, index) => ({ type: 'delete' as const, aIndex: index }));

  const width = m + 1;
  const dp = new Uint32Array((n + 1) * width);

  for (let i = n - 1; i >= 0; i -= 1) {
    const row = i * width;
    const nextRow = (i + 1) * width;
    for (let j = m - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) {
        dp[row + j] = dp[nextRow + j + 1] + 1;
      } else {
        dp[row + j] = Math.max(dp[nextRow + j], dp[row + j + 1]);
      }
    }
  }

  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;

  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ops.push({ type: 'equal', aIndex: i, bIndex: j });
      i += 1;
      j += 1;
    } else if (dp[(i + 1) * width + j] >= dp[i * width + j + 1]) {
      ops.push({ type: 'delete', aIndex: i });
      i += 1;
    } else {
      ops.push({ type: 'insert', bIndex: j });
      j += 1;
    }
  }

  while (i < n) {
    ops.push({ type: 'delete', aIndex: i });
    i += 1;
  }
  while (j < m) {
    ops.push({ type: 'insert', bIndex: j });
    j += 1;
  }

  return ops;
}

function tokenize(value: string): string[] {
  return value.match(/\s+|[^\s]+/g) ?? [];
}

function mergeTokens(tokens: DiffToken[]): DiffToken[] {
  const merged: DiffToken[] = [];
  tokens.forEach((token) => {
    const last = merged[merged.length - 1];
    if (last && last.type === token.type) last.text += token.text;
    else merged.push({ ...token });
  });
  return merged;
}

function buildWordDiff(original: string, revised: string): WordDiff {
  const originalTokens = tokenize(original);
  const revisedTokens = tokenize(revised);
  const ops = computeOps(originalTokens, revisedTokens);
  const left: DiffToken[] = [];
  const right: DiffToken[] = [];

  ops.forEach((op) => {
    if (op.type === 'equal' && op.aIndex !== undefined && op.bIndex !== undefined) {
      const text = originalTokens[op.aIndex];
      left.push({ type: 'equal', text });
      right.push({ type: 'equal', text: revisedTokens[op.bIndex] });
    } else if (op.type === 'delete' && op.aIndex !== undefined) {
      left.push({ type: 'removed', text: originalTokens[op.aIndex] });
    } else if (op.type === 'insert' && op.bIndex !== undefined) {
      right.push({ type: 'added', text: revisedTokens[op.bIndex] });
    }
  });

  return { original: mergeTokens(left), revised: mergeTokens(right) };
}

function wordSet(value: string): Set<string> {
  return new Set(
    canonical(value)
      .split(' ')
      .filter((word) => word.length > 1)
  );
}

function similarity(a: string, b: string): number {
  const setA = wordSet(a);
  const setB = wordSet(b);
  if (setA.size === 0 && setB.size === 0) return 1;
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  setA.forEach((word) => {
    if (setB.has(word)) intersection += 1;
  });
  return (2 * intersection) / (setA.size + setB.size);
}

function isPaymentText(value: string): boolean {
  return PAYMENT_RE.test(value);
}

interface SimilarPair {
  originalIndex: number;
  revisedIndex: number;
  similarity: number;
}

function pairSimilar(
  deleted: number[],
  inserted: number[],
  originalUnits: string[],
  revisedUnits: string[]
): SimilarPair[] {
  const candidates: SimilarPair[] = [];
  deleted.forEach((originalIndex) => {
    inserted.forEach((revisedIndex) => {
      const score = similarity(originalUnits[originalIndex], revisedUnits[revisedIndex]);
      if (score >= SIMILARITY_THRESHOLD) {
        candidates.push({ originalIndex, revisedIndex, similarity: score });
      }
    });
  });

  candidates.sort((a, b) => b.similarity - a.similarity);
  const usedOriginal = new Set<number>();
  const usedRevised = new Set<number>();

  return candidates.filter((candidate) => {
    if (usedOriginal.has(candidate.originalIndex) || usedRevised.has(candidate.revisedIndex)) {
      return false;
    }
    usedOriginal.add(candidate.originalIndex);
    usedRevised.add(candidate.revisedIndex);
    return true;
  });
}

interface DiffResult {
  changes: ContractChange[];
  unchanged: number;
}

function diffUnits(
  originalUnits: string[],
  revisedUnits: string[],
  originalKeys: string[],
  revisedKeys: string[]
): DiffResult {
  const ops = computeOps(originalKeys, revisedKeys);
  const changes: ContractChange[] = [];
  let unchanged = 0;
  let changeCounter = 0;
  let index = 0;

  while (index < ops.length) {
    const op = ops[index];
    if (op.type === 'equal') {
      unchanged += 1;
      index += 1;
      continue;
    }

    const deleted: number[] = [];
    const inserted: number[] = [];

    while (index < ops.length && ops[index].type !== 'equal') {
      const current = ops[index];
      if (current.type === 'delete' && current.aIndex !== undefined) deleted.push(current.aIndex);
      if (current.type === 'insert' && current.bIndex !== undefined) inserted.push(current.bIndex);
      index += 1;
    }

    const pairs = pairSimilar(deleted, inserted, originalUnits, revisedUnits);
    const matchedRevised = new Set(pairs.map((pair) => pair.revisedIndex));

    deleted.forEach((originalIndex) => {
      const pair = pairs.find((candidate) => candidate.originalIndex === originalIndex);
      if (pair) {
        const originalText = originalUnits[pair.originalIndex];
        const revisedText = revisedUnits[pair.revisedIndex];
        changes.push({
          id: `change-${(changeCounter += 1)}`,
          type: 'modified',
          originalIndex: pair.originalIndex,
          revisedIndex: pair.revisedIndex,
          original: originalText,
          revised: revisedText,
          similarity: pair.similarity,
          payment: isPaymentText(originalText) || isPaymentText(revisedText),
        });
      } else {
        const originalText = originalUnits[originalIndex];
        changes.push({
          id: `change-${(changeCounter += 1)}`,
          type: 'removed',
          originalIndex,
          original: originalText,
          payment: isPaymentText(originalText),
        });
      }
    });

    inserted.forEach((revisedIndex) => {
      if (matchedRevised.has(revisedIndex)) return;
      const revisedText = revisedUnits[revisedIndex];
      changes.push({
        id: `change-${(changeCounter += 1)}`,
        type: 'added',
        revisedIndex,
        revised: revisedText,
        payment: isPaymentText(revisedText),
      });
    });
  }

  changes.sort(
    (a, b) => (a.revisedIndex ?? a.originalIndex ?? 0) - (b.revisedIndex ?? b.originalIndex ?? 0)
  );

  return { changes, unchanged };
}

function extractPaymentFacts(units: string[]): PaymentFact[] {
  const facts: PaymentFact[] = [];
  const seen = new Set<string>();

  units.forEach((unit) => {
    if (!isPaymentText(unit)) return;
    const context = unit.length > 260 ? `${unit.slice(0, 260)}…` : unit;

    const add = (kind: string, value: string, normalized: string) => {
      const key = `${kind}|${normalized}`;
      if (seen.has(key)) return;
      seen.add(key);
      facts.push({ kind, value, normalized, context });
    };

    for (const match of unit.matchAll(/\bnet\s*(\d{1,3})\b/gi)) {
      add('Net terms', `Net ${match[1]}`, `net ${match[1]}`);
    }

    for (const match of unit.matchAll(/(\d+(?:\.\d+)?)\s*%\s*(?:(?:per|a|\/)\s*(annum|month|year))?/gi)) {
      const suffix = match[2] ? ` per ${match[2].toLowerCase()}` : '';
      add(
        'Percentage',
        `${match[1]}%${suffix}`,
        `${match[1]}%${match[2] ? ` ${match[2].toLowerCase()}` : ''}`
      );
    }

    for (const match of unit.matchAll(
      /(?:[$€£¥]\s?\d[\d,]*(?:\.\d+)?|\b\d[\d,]*(?:\.\d+)?\s?(?:USD|EUR|GBP|INR|CAD|AUD|dollars?|euros?|pounds?)\b)/gi
    )) {
      const value = match[0].replace(/\s+/g, ' ').trim();
      add('Amount', value, value.toLowerCase().replace(/[,\s]/g, ''));
    }

    for (const match of unit.matchAll(
      /\b(?:within|after)\s*(\d+)\s*(?:calendar\s+|business\s+)?days?\b|\b(\d+)\s*(?:calendar\s+|business\s+)?days?\b(?=[^.]{0,80}\b(?:due|payable|payment|invoice)\b)/gi
    )) {
      const days = match[1] ?? match[2];
      if (days) add('Payment period', `${days} days`, `${days} days`);
    }

    for (const match of unit.matchAll(
      /\blate\s+(?:fee|charge|payment)[^.]{0,80}?(\d+(?:\.\d+)?\s*%|[$€£¥]\s?\d[\d,]*(?:\.\d+)?)/gi
    )) {
      const value = match[1].replace(/\s+/g, ' ').trim();
      add('Late fee', value, value.toLowerCase().replace(/[,\s]/g, ''));
    }
  });

  return facts;
}

function groupFacts(facts: PaymentFact[]): Map<string, PaymentFact[]> {
  const grouped = new Map<string, PaymentFact[]>();
  facts.forEach((fact) => {
    const existing = grouped.get(fact.kind) ?? [];
    existing.push(fact);
    grouped.set(fact.kind, existing);
  });
  return grouped;
}

function comparePaymentTerms(originalUnits: string[], revisedUnits: string[]): PaymentChange[] {
  const originalByKind = groupFacts(extractPaymentFacts(originalUnits));
  const revisedByKind = groupFacts(extractPaymentFacts(revisedUnits));
  const kinds = Array.from(new Set([...originalByKind.keys(), ...revisedByKind.keys()]));
  const changes: PaymentChange[] = [];
  let counter = 0;

  kinds.forEach((kind) => {
    const originalFacts = originalByKind.get(kind) ?? [];
    const revisedFacts = revisedByKind.get(kind) ?? [];
    const originalValues = Array.from(new Set(originalFacts.map((fact) => fact.normalized))).sort();
    const revisedValues = Array.from(new Set(revisedFacts.map((fact) => fact.normalized))).sort();

    if (originalValues.join('|') === revisedValues.join('|')) return;

    const oldValue = Array.from(new Set(originalFacts.map((fact) => fact.value))).join(', ');
    const newValue = Array.from(new Set(revisedFacts.map((fact) => fact.value))).join(', ');
    const type: ChangeType =
      originalValues.length === 0 ? 'added' : revisedValues.length === 0 ? 'removed' : 'modified';

    changes.push({
      id: `payment-${(counter += 1)}`,
      kind,
      type,
      oldValue: oldValue || undefined,
      newValue: newValue || undefined,
      context: (revisedFacts[0] ?? originalFacts[0])?.context ?? '',
    });
  });

  const signature = (value?: string) =>
    (value ?? '')
      .toLowerCase()
      .replace(/per\s+(?:month|year|annum)/g, '')
      .replace(/[^0-9.]/g, '');

  return changes.filter((change) => {
    if (change.kind !== 'Percentage') return true;
    return !changes.some(
      (other) =>
        other.kind === 'Late fee' &&
        signature(other.oldValue) === signature(change.oldValue) &&
        signature(other.newValue) === signature(change.newValue)
    );
  });
}

function compareContracts(
  originalText: string,
  revisedText: string,
  originalName: string,
  revisedName: string
): ComparisonReport {
  const originalUnits = prepareUnits(originalText);
  const revisedUnits = prepareUnits(revisedText);
  const originalKeys = originalUnits.map(canonical);
  const revisedKeys = revisedUnits.map(canonical);
  const { changes, unchanged } = diffUnits(originalUnits, revisedUnits, originalKeys, revisedKeys);
  const paymentChanges = comparePaymentTerms(originalUnits, revisedUnits);

  const added = changes.filter((change) => change.type === 'added').length;
  const removed = changes.filter((change) => change.type === 'removed').length;
  const modified = changes.filter((change) => change.type === 'modified').length;
  const denominator = originalUnits.length + revisedUnits.length;
  const modifiedSimilarity = changes
    .filter((change) => change.type === 'modified')
    .reduce((sum, change) => sum + 2 * (change.similarity ?? 0), 0);
  const similarityScore =
    denominator === 0
      ? 100
      : Math.min(100, Math.round(((2 * unchanged + modifiedSimilarity) * 100) / denominator));

  return {
    changes,
    added,
    removed,
    modified,
    unchanged,
    paymentChanges,
    originalWords: countWords(originalText),
    revisedWords: countWords(revisedText),
    originalParagraphs: originalUnits.length,
    revisedParagraphs: revisedUnits.length,
    similarity: similarityScore,
    generatedAt: new Date().toLocaleString(),
    originalName,
    revisedName,
  };
}

function readTextFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? '').replace(/^\uFEFF/, ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

async function extractPdfText(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({
    data: bytes,
    standardFontDataUrl: '/standard_fonts/',
  }).promise;

  let text = '';
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const pageContent = await page.getTextContent();
    const items = pageContent.items as Array<{ str?: string; transform?: number[] }>;
    let lastY: number | null = null;
    let line = '';

    for (const item of items) {
      const value = typeof item.str === 'string' ? item.str : '';
      if (!value) continue;
      const y = item.transform && item.transform.length >= 6 ? item.transform[5] : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2.5) {
        text += `${line.trimEnd()}\n`;
        line = '';
      }
      line += `${value} `;
      if (y !== null) lastY = y;
    }

    text += `${line.trimEnd()}\n\n`;
  }

  return text;
}

async function readVersion(
  state: VersionState,
  fallbackName: string
): Promise<{ text: string; name: string }> {
  if (state.mode === 'upload' && state.file) {
    const validationError = validateFile(state.file);
    if (validationError) throw new Error(validationError);
    const text =
      getFileKind(state.file) === 'pdf'
        ? await extractPdfText(state.file)
        : await readTextFile(state.file);
    return { text, name: state.file.name };
  }
  return { text: state.text, name: fallbackName };
}

function DiffText({ tokens, emptyLabel }: { tokens: DiffToken[]; emptyLabel: string }) {
  if (tokens.length === 0) {
    return <p className="text-sm text-gray-400 italic">{emptyLabel}</p>;
  }

  return (
    <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
      {tokens.map((token, index) =>
        token.type === 'equal' ? (
          <span key={`${token.type}-${index}`}>{token.text}</span>
        ) : (
          <span
            key={`${token.type}-${index}`}
            className={`rounded px-0.5 ${
              token.type === 'removed'
                ? 'bg-red-100 text-red-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {token.text}
          </span>
        )
      )}
    </p>
  );
}

function ChangeCard({
  change,
  index,
  onCopy,
  copiedId,
}: {
  change: ContractChange;
  index: number;
  onCopy: (id: string, text: string) => void;
  copiedId: string | null;
}) {
  const config = changeConfig[change.type];
  const Icon = config.icon;
  const wordDiff = useMemo(
    () =>
      change.type === 'modified' && change.original && change.revised
        ? buildWordDiff(change.original, change.revised)
        : null,
    [change]
  );
  const copyText = change.revised ?? change.original ?? '';

  return (
    <motion.div
      className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.4) }}
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 px-4 py-3">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${config.badge}`}
        >
          <Icon className="h-3 w-3" />
          {config.label}
        </span>
        {change.originalIndex !== undefined && (
          <span className="text-[11px] font-medium text-gray-400">
            Original paragraph {change.originalIndex + 1}
          </span>
        )}
        {change.revisedIndex !== undefined && (
          <span className="text-[11px] font-medium text-gray-400">
            Revised paragraph {change.revisedIndex + 1}
          </span>
        )}
        {change.payment && (
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
            <CreditCard className="h-3 w-3" />
            Payment terms
          </span>
        )}
        {change.similarity !== undefined && (
          <span className="text-[11px] font-medium text-gray-400">
            {Math.round(change.similarity * 100)}% similar
          </span>
        )}
        {copyText && (
          <button
            type="button"
            onClick={() => onCopy(change.id, copyText)}
            className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
          >
            {copiedId === change.id ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        )}
      </div>

      <div className="p-4">
        {change.type === 'added' && (
          <div className={`rounded-xl border p-3.5 ${config.panel}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mb-1.5">
              New clause
            </p>
            <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{change.revised}</p>
          </div>
        )}

        {change.type === 'removed' && (
          <div className={`rounded-xl border p-3.5 ${config.panel}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-red-700 mb-1.5">
              Removed clause
            </p>
            <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap line-through decoration-red-300">
              {change.original}
            </p>
          </div>
        )}

        {change.type === 'modified' && wordDiff && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-xl border border-red-100 bg-red-50/60 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-red-700 mb-1.5">
                Original · removed text highlighted
              </p>
              <DiffText tokens={wordDiff.original} emptyLabel="No original text" />
            </div>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mb-1.5">
                Revised · added text highlighted
              </p>
              <DiffText tokens={wordDiff.revised} emptyLabel="No revised text" />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function PaymentChangeCard({ change }: { change: PaymentChange }) {
  const tone =
    change.type === 'added'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : change.type === 'removed'
      ? 'border-red-200 bg-red-50 text-red-800'
      : 'border-amber-200 bg-amber-50 text-amber-800';

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{change.kind}</span>
        <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${tone}`}>
          {change.type === 'modified' ? 'Changed' : change.type === 'added' ? 'Added' : 'Removed'}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {change.oldValue && (
          <span className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 font-medium text-red-800 line-through decoration-red-300">
            {change.oldValue}
          </span>
        )}
        {change.oldValue && change.newValue && <ArrowRightLeft className="h-4 w-4 text-gray-400" />}
        {change.newValue && (
          <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
            {change.newValue}
          </span>
        )}
      </div>
      {change.context && (
        <p className="mt-2 text-xs leading-relaxed text-gray-500">{change.context}</p>
      )}
    </div>
  );
}

function VersionPanel({
  title,
  subtitle,
  tone,
  value,
  onChange,
}: {
  title: string;
  subtitle: string;
  tone: 'original' | 'revised';
  value: VersionState;
  onChange: (next: VersionState) => void;
}) {
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!value.file && fileInputRef.current) fileInputRef.current.value = '';
  }, [value.file]);

  const tones = {
    original: {
      chip: 'border-slate-200 bg-slate-100 text-slate-700',
      icon: 'text-slate-500',
      drop: dragActive
        ? 'border-slate-400 bg-slate-50'
        : value.file
        ? 'border-emerald-300 bg-emerald-50'
        : 'border-gray-200 bg-gray-50 hover:border-slate-300 hover:bg-slate-50/60',
      fileBox: 'bg-slate-100',
      fileIcon: 'text-slate-600',
    },
    revised: {
      chip: 'border-blue-200 bg-blue-100 text-blue-700',
      icon: 'text-blue-500',
      drop: dragActive
        ? 'border-blue-400 bg-blue-50'
        : value.file
        ? 'border-emerald-300 bg-emerald-50'
        : 'border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50/60',
      fileBox: 'bg-blue-100',
      fileIcon: 'text-blue-600',
    },
  } as const;

  const palette = tones[tone];

  const acceptFile = (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setFileError(validationError);
      onChange({ ...value, file: null });
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFileError(null);
    onChange({ ...value, mode: 'upload', file });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrag = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === 'dragenter' || event.type === 'dragover') setDragActive(true);
    else if (event.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) acceptFile(dropped);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (selected) acceptFile(selected);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${palette.chip}`}>
              {tone === 'original' ? 'Version A' : 'Version B'}
            </span>
            <h3 className="font-bold text-gray-900">{title}</h3>
          </div>
          <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
        </div>
        {value.file && (
          <button
            type="button"
            onClick={() => {
              onChange({ ...value, file: null });
              if (fileInputRef.current) fileInputRef.current.value = '';
            }}
            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
          >
            <X className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-gray-100 mb-4">
        {[
          { mode: 'upload' as const, label: 'Upload', icon: FileUp },
          { mode: 'paste' as const, label: 'Paste text', icon: ClipboardPaste },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = value.mode === tab.mode;
          return (
            <button
              key={tab.mode}
              type="button"
              onClick={() => {
                onChange({ ...value, mode: tab.mode });
                setFileError(null);
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                active ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {value.mode === 'upload' ? (
        <div
          className={`relative rounded-2xl border-2 border-dashed p-5 text-center transition-all duration-300 ${palette.drop}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            aria-label={`Upload ${title}`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.txt,.md,application/pdf,text/plain"
            onChange={handleFileChange}
          />
          {value.file ? (
            <div className="space-y-2">
              <div className={`w-12 h-12 mx-auto rounded-xl ${palette.fileBox} flex items-center justify-center`}>
                <FileText className={`h-6 w-6 ${palette.fileIcon}`} />
              </div>
              <p className="font-semibold text-gray-900 text-sm truncate max-w-[260px] mx-auto">
                {value.file.name}
              </p>
              <p className="text-xs text-gray-500">{(value.file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className={`w-12 h-12 mx-auto rounded-xl bg-gray-100 flex items-center justify-center`}>
                <Upload className={`h-6 w-6 ${palette.icon}`} />
              </div>
              <p className="font-semibold text-gray-700 text-sm">Drag & drop or click to browse</p>
              <p className="text-xs text-gray-500">PDF, TXT, or MD · up to 20 MB</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <textarea
            value={value.text}
            onChange={(event) => onChange({ ...value, text: event.target.value })}
            placeholder={`Paste the ${tone === 'original' ? 'original' : 'revised'} contract text here...`}
            className="w-full h-48 rounded-2xl border border-gray-200 bg-gray-50 p-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-300 resize-none"
          />
          <div className="text-right mt-1.5 text-xs text-gray-400">
            {countWords(value.text)} words
          </div>
        </div>
      )}

      {fileError && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
          <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
          <span>{fileError}</span>
        </div>
      )}
    </div>
  );
}

function reportToText(report: ComparisonReport): string {
  const lines: string[] = [
    'SpaceSign Contract Comparison Report',
    `Original: ${report.originalName}`,
    `Revised: ${report.revisedName}`,
    `Generated: ${report.generatedAt}`,
    '',
    'Summary',
    `  Added clauses: ${report.added}`,
    `  Removed clauses: ${report.removed}`,
    `  Modified paragraphs: ${report.modified}`,
    `  Unchanged paragraphs: ${report.unchanged}`,
    `  Similarity: ${report.similarity}%`,
    `  Word count: ${report.originalWords} -> ${report.revisedWords}`,
    '',
    'Payment term changes',
  ];

  if (report.paymentChanges.length === 0) {
    lines.push('  No payment-term changes detected.');
  } else {
    report.paymentChanges.forEach((change) => {
      lines.push(
        `  [${change.type.toUpperCase()}] ${change.kind}: ${change.oldValue ?? '—'} -> ${
          change.newValue ?? '—'
        }`
      );
      if (change.context) lines.push(`    ${change.context}`);
    });
  }

  lines.push('', 'Detailed changes');
  if (report.changes.length === 0) {
    lines.push('  No differences found between the two versions.');
  } else {
    report.changes.forEach((change, index) => {
      lines.push('', `${index + 1}. [${change.type.toUpperCase()}]${change.payment ? ' [PAYMENT]' : ''}`);
      if (change.original) lines.push(`   Original: ${change.original}`);
      if (change.revised) lines.push(`   Revised:  ${change.revised}`);
    });
  }

  lines.push('', 'Generated by SpaceSign. This tool is not legal advice.');
  return lines.join('\n');
}

export default function ContractComparison() {
  const [original, setOriginal] = useState<VersionState>({
    text: '',
    file: null,
    mode: 'upload',
  });
  const [revised, setRevised] = useState<VersionState>({
    text: '',
    file: null,
    mode: 'upload',
  });
  const [isComparing, setIsComparing] = useState(false);
  const [report, setReport] = useState<ComparisonReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const originalReady =
    original.mode === 'upload'
      ? Boolean(original.file)
      : countNonWhitespace(original.text) >= MIN_TEXT_CHARS;
  const revisedReady =
    revised.mode === 'upload'
      ? Boolean(revised.file)
      : countNonWhitespace(revised.text) >= MIN_TEXT_CHARS;
  const canCompare = originalReady && revisedReady && !isComparing;

  const filteredChanges = useMemo(() => {
    if (!report) return [];
    if (filter === 'all') return report.changes;
    if (filter === 'payment') return report.changes.filter((change) => change.payment);
    return report.changes.filter((change) => change.type === filter);
  }, [filter, report]);

  const reset = useCallback(() => {
    setOriginal({ text: '', file: null, mode: 'upload' });
    setRevised({ text: '', file: null, mode: 'upload' });
    setReport(null);
    setError(null);
    setFilter('all');
    setCopiedId(null);
  }, []);

  const handleCopy = useCallback(async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setError('Unable to copy to clipboard. Please select and copy the text manually.');
    }
  }, []);

  const runComparison = useCallback(async () => {
    if (!canCompare) return;
    setError(null);
    setIsComparing(true);
    setReport(null);
    setFilter('all');

    try {
      const originalVersion = await readVersion(original, 'Pasted original contract');
      const revisedVersion = await readVersion(revised, 'Pasted revised contract');

      if (
        countNonWhitespace(originalVersion.text) < MIN_TEXT_CHARS ||
        countNonWhitespace(revisedVersion.text) < MIN_TEXT_CHARS
      ) {
        setError(
          'We could not read enough text from one or both documents. If a file is a scanned PDF, paste the text instead.'
        );
        return;
      }

      await new Promise((resolve) => window.setTimeout(resolve, 850));
      setReport(
        compareContracts(
          originalVersion.text,
          revisedVersion.text,
          originalVersion.name,
          revisedVersion.name
        )
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'Unable to compare these documents. Please try again or paste the text directly.'
      );
    } finally {
      setIsComparing(false);
    }
  }, [canCompare, original, revised]);

  const generatePdfReport = useCallback(() => {
    if (!report) return;
    setPdfGenerating(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const contentTop = 24;
      const contentBottom = 272;

      doc.setFillColor(79, 70, 229);
      doc.rect(0, 0, pageWidth, 42, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('Contract Comparison Report', pageWidth / 2, 18, { align: 'center' });
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('SpaceSign | space-sign.ai', pageWidth / 2, 27, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 34, { align: 'center' });

      let y = 54;
      doc.setTextColor(30, 30, 30);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(doc.splitTextToSize(`Original: ${report.originalName}`, pageWidth - 40), 20, y);
      y += 6;
      doc.text(doc.splitTextToSize(`Revised: ${report.revisedName}`, pageWidth - 40), 20, y);
      y += 10;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const summaryLines = [
        `Added: ${report.added}    Removed: ${report.removed}    Modified: ${report.modified}`,
        `Unchanged paragraphs: ${report.unchanged}    Similarity: ${report.similarity}%`,
        `Words: ${report.originalWords} -> ${report.revisedWords}`,
        `Payment term changes: ${report.paymentChanges.length}`,
      ];
      summaryLines.forEach((line) => {
        doc.text(line, 20, y);
        y += 6;
      });
      y += 3;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text('Payment term changes', 20, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);

      if (report.paymentChanges.length === 0) {
        doc.text('No payment-term changes detected.', 24, y);
        y += 8;
      } else {
        report.paymentChanges.forEach((change) => {
          const text = `[${change.type.toUpperCase()}] ${change.kind}: ${
            change.oldValue ?? '—'
          } -> ${change.newValue ?? '—'}`;
          const lines = doc.splitTextToSize(text, pageWidth - 44);
          if (y + lines.length * 5 > contentBottom) {
            doc.addPage();
            y = contentTop;
          }
          doc.text(lines, 24, y);
          y += lines.length * 5 + 2;
        });
        y += 4;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      if (y + 10 > contentBottom) {
        doc.addPage();
        y = contentTop;
      }
      doc.text('Detailed changes', 20, y);
      y += 7;

      if (report.changes.length === 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.text('No differences found between the two versions.', 24, y);
      } else {
        report.changes.forEach((change, index) => {
          const heading = `${index + 1}. [${change.type.toUpperCase()}]${
            change.payment ? ' [PAYMENT]' : ''
          }`;
          const blocks: string[] = [heading];
          if (change.original) blocks.push(`Original: ${change.original}`);
          if (change.revised) blocks.push(`Revised: ${change.revised}`);

          doc.setFontSize(9);
          const wrapped = blocks.flatMap((block) => doc.splitTextToSize(block, pageWidth - 44));
          if (y + wrapped.length * 4.8 + 6 > contentBottom) {
            doc.addPage();
            y = contentTop;
          }

          blocks.forEach((block) => {
            const lines = doc.splitTextToSize(block, pageWidth - 44);
            doc.setFont('helvetica', block === heading ? 'bold' : 'normal');
            doc.setFontSize(9);
            if (y + lines.length * 4.8 > contentBottom) {
              doc.addPage();
              y = contentTop;
            }
            doc.text(lines, 24, y);
            y += lines.length * 4.8 + 1;
          });
          y += 4;
        });
      }

      const pageCount = doc.getNumberOfPages();
      for (let page = 1; page <= pageCount; page += 1) {
        doc.setPage(page);
        doc.setFillColor(245, 247, 250);
        doc.rect(0, 280, pageWidth, 17, 'F');
        doc.setTextColor(110, 110, 110);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.text(
          'Generated by SpaceSign Contract Comparison. Not legal advice.',
          pageWidth / 2,
          286,
          { align: 'center' }
        );
        doc.text(
          `© ${new Date().getFullYear()} Space AI Inc.  |  Page ${page} of ${pageCount}`,
          pageWidth / 2,
          291,
          { align: 'center' }
        );
      }

      doc.save('SpaceSign-Contract-Comparison.pdf');
    } catch {
      setError('Unable to generate the PDF report. Please try again.');
    } finally {
      setPdfGenerating(false);
    }
  }, [report]);

  const downloadText = useCallback(() => {
    if (!report) return;
    const blob = new Blob([reportToText(report)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'SpaceSign-Contract-Comparison.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }, [report]);

  const filters: { id: Filter; label: string; count: number }[] = report
    ? [
        { id: 'all', label: 'All changes', count: report.changes.length },
        { id: 'added', label: 'Added', count: report.added },
        { id: 'removed', label: 'Removed', count: report.removed },
        { id: 'modified', label: 'Modified', count: report.modified },
        { id: 'payment', label: 'Payment terms', count: report.changes.filter((change) => change.payment).length },
      ]
    : [];

  return (
    <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <motion.div
        className="text-center max-w-4xl mx-auto mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 rounded-full bg-indigo-100/80 border border-indigo-200/60 px-4 py-2 mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <GitCompare className="h-4 w-4 text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-800">Free Contract Comparison Tool</span>
        </motion.div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          Contract{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-transparent">
            Comparison
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Upload two contract versions to instantly highlight added clauses, removed clauses, modified
          paragraphs, and every change in payment terms.
        </p>
      </motion.div>

      <motion.div
        className="bg-white rounded-3xl border border-gray-200 shadow-xl p-5 sm:p-7 mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <FileDiff className="h-5 w-5 text-indigo-500" />
              Compare two versions
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Upload the original and revised contracts, or paste the text for each.
            </p>
          </div>
          {(original.file || original.text || revised.file || revised.text) && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <VersionPanel
            title="Original contract"
            subtitle="The version you are comparing from"
            tone="original"
            value={original}
            onChange={(next) => {
              setOriginal(next);
              setError(null);
            }}
          />
          <VersionPanel
            title="Revised contract"
            subtitle="The version you are comparing against"
            tone="revised"
            value={revised}
            onChange={(next) => {
              setRevised(next);
              setError(null);
            }}
          />
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
          <motion.button
            type="button"
            onClick={runComparison}
            disabled={!canCompare}
            className="w-full sm:w-auto sm:min-w-[240px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white font-bold shadow-lg shadow-indigo-500/25 disabled:opacity-60 disabled:cursor-not-allowed"
            whileHover={canCompare ? { scale: 1.02 } : {}}
            whileTap={canCompare ? { scale: 0.98 } : {}}
          >
            {isComparing ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <GitCompare className="h-5 w-5" />
            )}
            {isComparing ? 'Comparing...' : 'Compare contracts'}
          </motion.button>
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
            <Lock className="h-3 w-3" />
            Both documents are processed locally in your browser — never uploaded
          </p>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {isComparing ? (
          <motion.div
            key="comparing"
            className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-indigo-100 flex items-center justify-center mb-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <FileDiff className="h-10 w-10 text-indigo-600" />
                </motion.div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Comparing contracts...</h3>
              <p className="text-gray-500 mb-6">Aligning paragraphs and checking payment terms</p>
              <div className="max-w-xs mx-auto space-y-3">
                {[
                  'Reading both documents...',
                  'Aligning paragraphs...',
                  'Spotting additions and removals...',
                  'Checking payment term changes...',
                ].map((step, stepIndex) => (
                  <motion.div
                    key={step}
                    className="flex items-center gap-3 text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: stepIndex * 0.3 }}
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full bg-indigo-500"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 0.5, delay: stepIndex * 0.3 }}
                    />
                    <span className="text-gray-600">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : report ? (
          <motion.div key="report" className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 p-6 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-white/80 text-sm font-medium">Contract similarity</p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-extrabold">{report.similarity}%</span>
                      <span className="text-white/80">
                        {report.changes.length} change{report.changes.length === 1 ? '' : 's'} found
                      </span>
                    </div>
                    <p className="text-white/80 text-sm mt-2">
                      {report.originalParagraphs} → {report.revisedParagraphs} paragraphs ·{' '}
                      {report.originalWords.toLocaleString()} → {report.revisedWords.toLocaleString()} words
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={downloadText}
                      className="inline-flex items-center gap-2 rounded-lg bg-white/15 hover:bg-white/25 px-3.5 py-2 text-sm font-medium text-white transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      TXT
                    </button>
                    <button
                      type="button"
                      onClick={generatePdfReport}
                      disabled={pdfGenerating}
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 transition-colors disabled:opacity-60"
                    >
                      {pdfGenerating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      PDF report
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-100">
                {[
                  { label: 'Added', value: report.added, color: 'text-emerald-600' },
                  { label: 'Removed', value: report.removed, color: 'text-red-600' },
                  { label: 'Modified', value: report.modified, color: 'text-amber-600' },
                  { label: 'Payment changes', value: report.paymentChanges.length, color: 'text-sky-600' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 text-center">
                    <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard className="h-5 w-5 text-sky-500" />
                <h2 className="text-lg font-bold text-gray-900">Payment terms changes</h2>
                <span className="ml-auto text-xs text-gray-500">
                  {report.paymentChanges.length} detected
                </span>
              </div>

              {report.paymentChanges.length === 0 ? (
                <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm text-gray-600">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0 text-emerald-500" />
                  <span>No changes to payment amounts, periods, or rates were detected.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {report.paymentChanges.map((change) => (
                    <PaymentChangeCard key={change.id} change={change} />
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {filters.map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-indigo-200 bg-indigo-600 text-white'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-200 hover:text-indigo-700'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                          active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredChanges.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-3" />
                  <h3 className="font-bold text-gray-900 mb-1">
                    {report.changes.length === 0 ? 'No differences found' : 'Nothing in this category'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {report.changes.length === 0
                      ? 'These two contract versions appear to be identical.'
                      : 'Try another filter to see the remaining changes.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredChanges.map((change, index) => (
                    <ChangeCard
                      key={change.id}
                      change={change}
                      index={index}
                      onCopy={handleCopy}
                      copiedId={copiedId}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-fuchsia-50 rounded-2xl border border-indigo-100 p-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-600">
                  This tool aligns paragraphs heuristically and compares wording automatically. It is not
                  legal advice and may miss subtle changes in meaning — always have qualified counsel review
                  material contract revisions.
                </p>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition"
                >
                  Collaborate on contracts in SpaceSign
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 transition"
                >
                  <RefreshCw className="h-4 w-4" />
                  Compare another pair
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-100 to-fuchsia-100 flex items-center justify-center mb-5">
                <GitCompare className="h-8 w-8 text-indigo-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">See exactly what changed</h3>
              <p className="text-gray-500 max-w-lg mx-auto mb-7">
                Add both versions above to get a paragraph-by-paragraph comparison with word-level
                highlights and a dedicated payment terms summary.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
                {[
                  { icon: Plus, title: 'Added clauses', desc: 'New language highlighted in green' },
                  { icon: Ban, title: 'Removed clauses', desc: 'Deleted language highlighted in red' },
                  { icon: PencilLine, title: 'Modified paragraphs', desc: 'Word-level changes side by side' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-xl border border-gray-100 bg-gray-50 p-3.5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                        <Icon className="h-4 w-4 text-indigo-500" />
                        {item.title}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
