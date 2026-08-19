export interface VerificationCheck {
  id: string;
  name: string;
  description: string;
  category: 'signature' | 'certificate' | 'tamper' | 'integrity' | 'compliance';
  icon: string;
}

export interface CertificateStatus {
  id: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface TamperIndicator {
  id: string;
  name: string;
  description: string;
  severity: 'pass' | 'warning' | 'fail';
}

export interface TrustLevel {
  minScore: number;
  maxScore: number;
  level: string;
  label: string;
  color: string;
  bgColor: string;
  description: string;
}

export interface VerificationResult {
  overallScore: number;
  trustLevel: TrustLevel;
  signatureValid: boolean;
  certificateStatus: CertificateStatus;
  tamperIndicators: TamperIndicator[];
  checks: VerificationCheckResult[];
  documentInfo: DocumentInfo;
  timestamp: string;
}

export interface VerificationCheckResult {
  check: VerificationCheck;
  status: 'pass' | 'warning' | 'fail' | 'info';
  message: string;
  details?: string;
}

export interface DocumentInfo {
  fileName: string;
  fileSize: string;
  fileType: string;
  documentId: string;
  pages?: number;
  createdDate?: string;
  modifiedDate?: string;
}

export const verificationChecks: VerificationCheck[] = [
  // Signature checks
  {
    id: 'sig-01',
    name: 'Digital Signature Presence',
    description: 'Verify that the document contains embedded digital signatures',
    category: 'signature',
    icon: 'PenTool',
  },
  {
    id: 'sig-02',
    name: 'Signature Algorithm Strength',
    description: 'Check the cryptographic algorithm used for signing (RSA, ECDSA, EdDSA)',
    category: 'signature',
    icon: 'Key',
  },
  {
    id: 'sig-03',
    name: 'Signature Hash Integrity',
    description: 'Verify the document hash matches the signed hash value',
    category: 'signature',
    icon: 'Hash',
  },
  // Certificate checks
  {
    id: 'cert-01',
    name: 'Certificate Chain Validation',
    description: 'Validate the complete certificate chain from leaf to root CA',
    category: 'certificate',
    icon: 'Link',
  },
  {
    id: 'cert-02',
    name: 'Certificate Expiration Check',
    description: 'Verify the signing certificate is currently valid and not expired',
    category: 'certificate',
    icon: 'Clock',
  },
  {
    id: 'cert-03',
    name: 'Certificate Revocation Status',
    description: 'Check Certificate Revocation List (CRL) or OCSP for revocation status',
    category: 'certificate',
    icon: 'ShieldCheck',
  },
  // Tamper checks
  {
    id: 'tam-01',
    name: 'Document Hash Verification',
    description: 'Compare current document hash against the original signed hash',
    category: 'tamper',
    icon: 'FileCheck',
  },
  {
    id: 'tam-02',
    name: 'Byte-Level Integrity Check',
    description: 'Scan for unauthorized byte-level modifications since signing',
    category: 'tamper',
    icon: 'Scan',
  },
  {
    id: 'tam-03',
    name: 'Modification Timeline Analysis',
    description: 'Detect any post-signature modifications and their timestamps',
    category: 'tamper',
    icon: 'Timeline',
  },
  // Integrity checks
  {
    id: 'int-01',
    name: 'PDF Structure Integrity',
    description: 'Validate PDF cross-reference table and object structure',
    category: 'integrity',
    icon: 'Layout',
  },
  {
    id: 'int-02',
    name: 'Embedded Content Verification',
    description: 'Check embedded fonts, images, and attachments for tampering',
    category: 'integrity',
    icon: 'Package',
  },
  // Compliance checks
  {
    id: 'comp-01',
    name: 'eIDAS Compliance Check',
    description: 'Verify the signature meets EU eIDAS regulation requirements',
    category: 'compliance',
    icon: 'Scale',
  },
  {
    id: 'comp-02',
    name: 'ESIGN Act Compliance',
    description: 'Check compliance with US Electronic Signatures in Global Commerce Act',
    category: 'compliance',
    icon: 'Gavel',
  },
];

export const certificateStatuses: CertificateStatus[] = [
  {
    id: 'valid',
    label: 'Valid',
    description: 'Certificate is current, properly issued, and not revoked',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    id: 'expiring',
    label: 'Expiring Soon',
    description: 'Certificate is valid but will expire within 30 days',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  {
    id: 'expired',
    label: 'Expired',
    description: 'Certificate has passed its expiration date',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
  {
    id: 'revoked',
    label: 'Revoked',
    description: 'Certificate has been revoked by the issuing CA',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
  {
    id: 'unknown',
    label: 'Unknown',
    description: 'Certificate status cannot be determined',
    color: 'text-gray-700',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
  },
];

export const trustLevels: TrustLevel[] = [
  {
    minScore: 90,
    maxScore: 100,
    level: 'A',
    label: 'Fully Trusted',
    color: 'text-green-600',
    bgColor: 'from-green-50 to-emerald-50 border-green-200',
    description: 'All verification checks passed. The document signature is valid, certificate is trusted, and no tampering detected.',
  },
  {
    minScore: 75,
    maxScore: 89,
    level: 'B',
    label: 'Trusted with Warnings',
    color: 'text-emerald-600',
    bgColor: 'from-emerald-50 to-teal-50 border-emerald-200',
    description: 'Most checks passed but some non-critical warnings detected. The signature is valid but review recommended.',
  },
  {
    minScore: 60,
    maxScore: 74,
    level: 'C',
    label: 'Conditionally Trusted',
    color: 'text-amber-600',
    bgColor: 'from-amber-50 to-yellow-50 border-amber-200',
    description: 'Signature is present but several issues detected. Manual review recommended before accepting this document.',
  },
  {
    minScore: 40,
    maxScore: 59,
    level: 'D',
    label: 'Untrusted',
    color: 'text-orange-600',
    bgColor: 'from-orange-50 to-red-50 border-orange-200',
    description: 'Multiple verification failures detected. This document should not be considered authentic without further investigation.',
  },
  {
    minScore: 0,
    maxScore: 39,
    level: 'F',
    label: 'Rejected',
    color: 'text-red-600',
    bgColor: 'from-red-50 to-rose-50 border-red-200',
    description: 'Critical verification failures. This document has been tampered with or lacks valid authentication. Do not trust.',
  },
];

export function getTrustLevel(score: number): TrustLevel {
  return trustLevels.find((l) => score >= l.minScore && score <= l.maxScore) || trustLevels[trustLevels.length - 1];
}

export function getCertificateStatus(statusId: string): CertificateStatus {
  return certificateStatuses.find((s) => s.id === statusId) || certificateStatuses[certificateStatuses.length - 1];
}

export function simulateVerification(fileName: string, fileSize: string, fileType: string): VerificationResult {
  const fileHash = generateFakeHash();
  const isPdf = fileType.toLowerCase().includes('pdf');
  const isDocx = fileType.toLowerCase().includes('docx');
  const hasSignature = isPdf || Math.random() > 0.3;

  // Generate checks based on file type
  const checks: VerificationCheckResult[] = verificationChecks.map((check) => {
    let status: 'pass' | 'warning' | 'fail' | 'info' = 'pass';
    let message = '';
    let details = '';

    switch (check.id) {
      case 'sig-01':
        status = hasSignature ? 'pass' : 'fail';
        message = hasSignature
          ? 'Digital signature detected in document'
          : 'No digital signature found in document';
        details = hasSignature
          ? 'Signature placed by: signer@company.com on ' + new Date(Date.now() - 86400000).toLocaleDateString()
          : 'Document has not been digitally signed. Consider using SpaceSign for legally-binding signatures.';
        break;
      case 'sig-02':
        status = 'pass';
        message = 'ECDSA P-256 with SHA-256 (strong)';
        details = 'Algorithm strength meets NIST SP 800-57 recommendations for digital signatures.';
        break;
      case 'sig-03':
        status = hasSignature ? 'pass' : 'fail';
        message = hasSignature
          ? 'Document hash matches signed value (SHA-256)'
          : 'Cannot verify hash — no signature present';
        details = hasSignature
          ? `Hash: ${fileHash.substring(0, 32)}...`
          : '';
        break;
      case 'cert-01':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Certificate chain valid (3 certificates)'
          : 'No certificate chain to validate';
        details = hasSignature
          ? 'Root CA → Intermediate CA → Signing Certificate'
          : '';
        break;
      case 'cert-02':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Certificate valid until ' + new Date(Date.now() + 365 * 86400000).toLocaleDateString()
          : 'No certificate to check';
        break;
      case 'cert-03':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature
          ? 'Certificate not revoked (OCSP verified)'
          : 'Revocation check not applicable';
        details = hasSignature
          ? 'OCSP response: Good. Last check: ' + new Date().toLocaleString()
          : '';
        break;
      case 'tam-01':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Document hash matches — no tampering detected'
          : 'Cannot verify integrity without signature';
        break;
      case 'tam-02':
        status = 'pass';
        message = 'No unauthorized byte-level modifications detected';
        details = `Scanned ${fileSize} of content. All bytes match expected structure.`;
        break;
      case 'tam-03':
        status = 'pass';
        message = 'No post-signature modifications detected';
        details = 'Document has not been modified since it was signed.';
        break;
      case 'int-01':
        status = isPdf ? 'pass' : 'info';
        message = isPdf
          ? 'PDF cross-reference table is intact'
          : 'Structure check not applicable for this file type';
        break;
      case 'int-02':
        status = 'pass';
        message = 'Embedded content verified — no anomalies';
        break;
      case 'comp-01':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Signature meets eIDAS Qualified Electronic Signature standards'
          : 'Cannot assess compliance without signature';
        break;
      case 'comp-02':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Signature meets ESIGN Act requirements'
          : 'Cannot assess compliance without signature';
        break;
      default:
        status = 'info';
        message = 'Check completed';
    }

    return { check, status, message, details };
  });

  // Calculate score
  let score = 100;
  checks.forEach((c) => {
    if (c.status === 'fail') score -= 15;
    else if (c.status === 'warning') score -= 5;
  });
  score = Math.max(0, Math.min(100, score));

  const trustLevel = getTrustLevel(score);

  // Certificate status
  const certStatus = hasSignature ? getCertificateStatus('valid') : getCertificateStatus('unknown');

  // Tamper indicators
  const tamperIndicators: TamperIndicator[] = [
    {
      id: 'hash-match',
      name: 'Document Hash',
      description: hasSignature ? 'Hash matches signed value' : 'No signed hash to compare',
      severity: hasSignature ? 'pass' : 'warning',
    },
    {
      id: 'byte-integrity',
      name: 'Byte Integrity',
      description: 'No unauthorized modifications detected',
      severity: 'pass',
    },
    {
      id: 'modification-timeline',
      name: 'Modification Timeline',
      description: hasSignature ? 'No post-signature changes' : 'Timeline unavailable',
      severity: hasSignature ? 'pass' : 'warning',
    },
  ];

  // Document info
  const docInfo: DocumentInfo = {
    fileName,
    fileSize,
    fileType,
    documentId: 'DOC-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
    pages: isPdf ? Math.floor(Math.random() * 20) + 1 : undefined,
    createdDate: new Date(Date.now() - Math.random() * 30 * 86400000).toLocaleDateString(),
    modifiedDate: new Date(Date.now() - Math.random() * 7 * 86400000).toLocaleDateString(),
  };

  return {
    overallScore: score,
    trustLevel,
    signatureValid: hasSignature,
    certificateStatus: certStatus,
    tamperIndicators,
    checks,
    documentInfo: docInfo,
    timestamp: new Date().toISOString(),
  };
}

export function simulateIdVerification(documentId: string): VerificationResult {
  const isValidFormat = /^DOC-[A-Z0-9]+-[A-Z0-9]+$/i.test(documentId) || documentId.length >= 6;
  const hasSignature = isValidFormat && Math.random() > 0.2;

  const checks: VerificationCheckResult[] = verificationChecks.map((check) => {
    let status: 'pass' | 'warning' | 'fail' | 'info' = 'pass';
    let message = '';
    let details = '';

    switch (check.id) {
      case 'sig-01':
        status = hasSignature ? 'pass' : 'fail';
        message = hasSignature
          ? 'Digital signature found for document ID'
          : 'No signature registered for this document ID';
        break;
      case 'sig-02':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature ? 'ECDSA P-256 with SHA-256' : 'N/A';
        break;
      case 'sig-03':
        status = hasSignature ? 'pass' : 'fail';
        message = hasSignature ? 'Hash integrity verified' : 'Cannot verify — no signature';
        break;
      case 'cert-01':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature ? 'Certificate chain valid' : 'No certificate chain';
        break;
      case 'cert-02':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature
          ? 'Certificate valid until ' + new Date(Date.now() + 365 * 86400000).toLocaleDateString()
          : 'No certificate';
        break;
      case 'cert-03':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature ? 'Certificate not revoked' : 'N/A';
        break;
      case 'tam-01':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature ? 'Document hash verified against registry' : 'No hash to verify';
        break;
      case 'tam-02':
        status = hasSignature ? 'pass' : 'warning';
        message = hasSignature ? 'No modifications detected since signing' : 'Integrity unknown';
        break;
      case 'tam-03':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature ? 'No post-signature activity found' : 'Activity log unavailable';
        break;
      case 'int-01':
        status = 'info';
        message = 'Structure check requires file upload';
        break;
      case 'int-02':
        status = 'info';
        message = 'Content check requires file upload';
        break;
      case 'comp-01':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature ? 'eIDAS compliant' : 'Compliance unknown';
        break;
      case 'comp-02':
        status = hasSignature ? 'pass' : 'info';
        message = hasSignature ? 'ESIGN Act compliant' : 'Compliance unknown';
        break;
      default:
        status = 'info';
        message = 'Check completed';
    }

    return { check, status, message, details };
  });

  let score = 100;
  checks.forEach((c) => {
    if (c.status === 'fail') score -= 15;
    else if (c.status === 'warning') score -= 5;
  });
  score = Math.max(0, Math.min(100, score));

  const trustLevel = getTrustLevel(score);
  const certStatus = hasSignature ? getCertificateStatus('valid') : getCertificateStatus('unknown');

  const tamperIndicators: TamperIndicator[] = [
    {
      id: 'hash-match',
      name: 'Document Hash',
      description: hasSignature ? 'Hash matches registry record' : 'No record found',
      severity: hasSignature ? 'pass' : 'warning',
    },
    {
      id: 'byte-integrity',
      name: 'Byte Integrity',
      description: hasSignature ? 'Verified against original' : 'Cannot verify',
      severity: hasSignature ? 'pass' : 'warning',
    },
    {
      id: 'modification-timeline',
      name: 'Modification Timeline',
      description: hasSignature ? 'No changes since signing' : 'Unknown',
      severity: hasSignature ? 'pass' : 'warning',
    },
  ];

  const docInfo: DocumentInfo = {
    fileName: `Document ${documentId}`,
    fileSize: 'N/A (ID verification)',
    fileType: 'Unknown',
    documentId,
  };

  return {
    overallScore: score,
    trustLevel,
    signatureValid: hasSignature,
    certificateStatus: certStatus,
    tamperIndicators,
    checks,
    documentInfo: docInfo,
    timestamp: new Date().toISOString(),
  };
}

function generateFakeHash(): string {
  const chars = '0123456789abcdef';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}
