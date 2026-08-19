export interface AuditQuestion {
  id: string;
  category: string;
  categoryDescription: string;
  question: string;
  description: string;
  options: AuditOption[];
}

export interface AuditOption {
  label: string;
  description: string;
  points: number;
  risk: 'low' | 'medium' | 'high' | 'critical';
}

export interface SecurityCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  weight: number;
  maxPoints: number;
}

export interface Vulnerability {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  description: string;
  impact: string;
  remediation: string;
  spacesignFeature: string;
}

export interface AuditResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  grade: string;
  gradeLabel: string;
  gradeColor: string;
  categoryScores: Record<string, { score: number; max: number; percentage: number }>;
  vulnerabilities: Vulnerability[];
  topRecommendations: string[];
}

export const categories: SecurityCategory[] = [
  { id: 'encryption', name: 'Encryption Standards', description: 'Data protection in transit and at rest', icon: 'Lock', weight: 2, maxPoints: 0 },
  { id: 'access', name: 'Access Controls', description: 'Authentication, authorization, and identity management', icon: 'Shield', weight: 1.5, maxPoints: 0 },
  { id: 'audit', name: 'Audit Trails & Logging', description: 'Comprehensive activity tracking and evidence preservation', icon: 'FileText', weight: 2, maxPoints: 0 },
  { id: 'data-residency', name: 'Data Residency & Sovereignty', description: 'Geographic data storage and cross-border transfer controls', icon: 'Globe', weight: 1.5, maxPoints: 0 },
  { id: 'availability', name: 'Availability & Resilience', description: 'Uptime, backup, and disaster recovery capabilities', icon: 'Activity', weight: 1, maxPoints: 0 },
  { id: 'compliance', name: 'Compliance & Governance', description: 'Regulatory adherence and policy enforcement', icon: 'Scale', weight: 1.5, maxPoints: 0 },
];

export const auditQuestions: AuditQuestion[] = [
  // --- ENCRYPTION STANDARDS ---
  {
    id: 'enc-01',
    category: 'encryption',
    categoryDescription: 'Data protection in transit and at rest',
    question: 'What encryption standard protects documents in transit between your servers and signers?',
    description: 'Strong encryption in transit prevents interception and tampering during document delivery.',
    options: [
      { label: 'TLS 1.3 with AES-256', description: 'Latest protocol with military-grade encryption', points: 4, risk: 'low' },
      { label: 'TLS 1.2 with AES-256', description: 'Industry standard with strong encryption', points: 3, risk: 'low' },
      { label: 'TLS 1.1 or older', description: 'Outdated protocol with known vulnerabilities', points: 1, risk: 'high' },
      { label: 'Unknown / Not configured', description: 'Encryption standard is not documented or enforced', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'enc-02',
    category: 'encryption',
    categoryDescription: 'Data protection in transit and at rest',
    question: 'How are signed documents and signature data encrypted at rest?',
    description: 'Encryption at rest protects stored documents from unauthorized access even if storage is compromised.',
    options: [
      { label: 'AES-256 with managed keys', description: 'Full-disk or field-level encryption with regular key rotation', points: 4, risk: 'low' },
      { label: 'AES-128 or equivalent', description: 'Adequate encryption but lower key length', points: 3, risk: 'low' },
      { label: 'Basic encryption', description: 'Some encryption but no key rotation policy', points: 1, risk: 'medium' },
      { label: 'No encryption at rest', description: 'Documents stored without encryption', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'enc-03',
    category: 'encryption',
    categoryDescription: 'Data protection in transit and at rest',
    question: 'How frequently are encryption keys rotated and who manages the keys?',
    description: 'Regular key rotation limits exposure window if a key is compromised.',
    options: [
      { label: 'Quarterly rotation, HSM-backed', description: 'Hardware security module with automated rotation', points: 4, risk: 'low' },
      { label: 'Annual rotation, managed by vendor', description: 'Regular rotation with third-party management', points: 3, risk: 'low' },
      { label: 'Ad-hoc rotation', description: 'Keys rotated only when issues are detected', points: 1, risk: 'medium' },
      { label: 'No rotation policy', description: 'Keys never rotated or management is unknown', points: 0, risk: 'high' },
    ],
  },
  // --- ACCESS CONTROLS ---
  {
    id: 'acc-01',
    category: 'access',
    categoryDescription: 'Authentication, authorization, and identity management',
    question: 'What authentication method is required for users to access the signing platform?',
    description: 'Strong authentication prevents unauthorized access to the signing environment.',
    options: [
      { label: 'Multi-factor authentication (MFA)', description: 'Password + hardware token or authenticator app', points: 4, risk: 'low' },
      { label: 'MFA available but not enforced', description: 'Optional MFA with password as fallback', points: 2, risk: 'medium' },
      { label: 'Single-factor (password only)', description: 'Standard username/password without second factor', points: 1, risk: 'high' },
      { label: 'No authentication controls', description: 'Open access or shared credentials', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'acc-02',
    category: 'access',
    categoryDescription: 'Authentication, authorization, and identity management',
    question: 'How are signer identities verified before a signature is applied?',
    description: 'Identity verification ensures the person signing is who they claim to be.',
    options: [
      { label: 'Multi-factor identity verification', description: 'ID verification + knowledge factor + biometric or device', points: 4, risk: 'low' },
      { label: 'Email + SMS OTP', description: 'Two-factor verification via email and phone', points: 3, risk: 'low' },
      { label: 'Email-only verification', description: 'Verification limited to email link or code', points: 1, risk: 'medium' },
      { label: 'No identity verification', description: 'Anyone with the link can sign', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'acc-03',
    category: 'access',
    categoryDescription: 'Authentication, authorization, and identity management',
    question: 'How do you manage user roles and permissions for document access?',
    description: 'Proper role-based access controls prevent unauthorized document viewing or modification.',
    options: [
      { label: 'Granular RBAC with SSO integration', description: 'Role-based access with enterprise SSO and least-privilege enforcement', points: 4, risk: 'low' },
      { label: 'Role-based access (basic)', description: 'Admin/viewer roles without SSO', points: 3, risk: 'low' },
      { label: 'Shared admin credentials', description: 'Limited role differentiation with shared accounts', points: 1, risk: 'high' },
      { label: 'No access controls', description: 'All users have full access to all documents', points: 0, risk: 'critical' },
    ],
  },
  // --- AUDIT TRAILS ---
  {
    id: 'aud-01',
    category: 'audit',
    categoryDescription: 'Comprehensive activity tracking and evidence preservation',
    question: 'What level of detail is captured in your signature audit trail?',
    description: 'Detailed audit trails provide legal evidence and support dispute resolution.',
    options: [
      { label: 'Full cryptographic audit trail', description: 'IP, device, timestamp, hash, geolocation, intent verification, tamper seal', points: 4, risk: 'low' },
      { label: 'Comprehensive audit log', description: 'Timestamp, IP, user ID, document hash', points: 3, risk: 'low' },
      { label: 'Basic logging', description: 'Date/time and user identity only', points: 1, risk: 'medium' },
      { label: 'No audit trail', description: 'Signatures recorded without supporting evidence', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'aud-02',
    category: 'audit',
    categoryDescription: 'Comprehensive activity tracking and evidence preservation',
    question: 'Are audit trails tamper-proof and independently verifiable?',
    description: 'Tamper-proof trails ensure audit integrity cannot be altered after the fact.',
    options: [
      { label: 'Cryptographically sealed', description: 'Blockchain or hash-chained audit logs with independent verification', points: 4, risk: 'low' },
      { label: 'Digitally signed entries', description: 'Each log entry is individually signed', points: 3, risk: 'low' },
      { label: 'Centralized logs', description: 'Stored in a single system with admin access', points: 1, risk: 'medium' },
      { label: 'Editable logs', description: 'Audit entries can be modified or deleted', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'aud-03',
    category: 'audit',
    categoryDescription: 'Comprehensive activity tracking and evidence preservation',
    question: 'How long are audit trails and signed documents retained?',
    description: 'Adequate retention ensures legal enforceability and regulatory compliance.',
    options: [
      { label: '10+ years with certified retention', description: 'Guaranteed retention with legal admissibility certificate', points: 4, risk: 'low' },
      { label: '5-10 years', description: 'Standard retention period for most industries', points: 3, risk: 'low' },
      { label: '1-5 years', description: 'Limited retention that may not meet all regulations', points: 1, risk: 'medium' },
      { label: 'Less than 1 year or unknown', description: 'Retention period is too short or not defined', points: 0, risk: 'high' },
    ],
  },
  // --- DATA RESIDENCY ---
  {
    id: 'dr-01',
    category: 'data-residency',
    categoryDescription: 'Geographic data storage and cross-border transfer controls',
    question: 'Where is your signed document data physically stored?',
    description: 'Data residency affects compliance with local regulations like GDPR, CCPA, and data sovereignty laws.',
    options: [
      { label: 'Select region (own choice)', description: 'You choose specific geographic regions for data storage', points: 4, risk: 'low' },
      { label: 'Single known region', description: 'Data stored in one documented region', points: 3, risk: 'low' },
      { label: 'Unknown / multiple regions', description: 'Vendor stores data across unspecified locations', points: 1, risk: 'medium' },
      { label: 'No data residency controls', description: 'Data stored anywhere without geographic controls', points: 0, risk: 'high' },
    ],
  },
  {
    id: 'dr-02',
    category: 'data-residency',
    categoryDescription: 'Geographic data storage and cross-border transfer controls',
    question: 'Can you prevent cross-border data transfers for sensitive documents?',
    description: 'Cross-border controls are required for GDPR, data sovereignty laws, and government contracts.',
    options: [
      { label: 'Granular geo-fencing controls', description: 'Configurable rules to restrict data to specific countries', points: 4, risk: 'low' },
      { label: 'Regional isolation', description: 'Data stays within a selected continental region', points: 3, risk: 'low' },
      { label: 'Basic regional controls', description: 'Some controls but limited to major regions', points: 1, risk: 'medium' },
      { label: 'No cross-border controls', description: 'Data may be transferred anywhere globally', points: 0, risk: 'high' },
    ],
  },
  // --- AVAILABILITY & RESILIENCE ---
  {
    id: 'av-01',
    category: 'availability',
    categoryDescription: 'Uptime, backup, and disaster recovery capabilities',
    question: 'What is the guaranteed uptime SLA for your e-signature platform?',
    description: 'High availability ensures signing workflows are not interrupted during business-critical operations.',
    options: [
      { label: '99.99% uptime (4 nines)', description: 'Less than 53 minutes downtime per year', points: 4, risk: 'low' },
      { label: '99.9% uptime (3 nines)', description: 'Less than 8.7 hours downtime per year', points: 3, risk: 'low' },
      { label: '99% uptime', description: 'Up to 3.6 days downtime per year', points: 1, risk: 'medium' },
      { label: 'No SLA / Unknown', description: 'No guaranteed uptime or tracking', points: 0, risk: 'high' },
    ],
  },
  {
    id: 'av-02',
    category: 'availability',
    categoryDescription: 'Uptime, backup, and disaster recovery capabilities',
    question: 'What is your recovery point objective (RPO) and recovery time objective (RTO)?',
    description: 'Low RPO/RTO minimizes data loss and downtime during outages or disasters.',
    options: [
      { label: 'RPO < 1 hour, RTO < 1 hour', description: 'Near-zero data loss with rapid failover', points: 4, risk: 'low' },
      { label: 'RPO < 24 hours, RTO < 4 hours', description: 'Daily backups with same-day recovery', points: 3, risk: 'low' },
      { label: 'RPO < 7 days, RTO < 24 hours', description: 'Weekly backups with next-day recovery', points: 1, risk: 'medium' },
      { label: 'No disaster recovery plan', description: 'No defined RPO/RTO or backup strategy', points: 0, risk: 'critical' },
    ],
  },
  // --- COMPLIANCE & GOVERNANCE ---
  {
    id: 'com-01',
    category: 'compliance',
    categoryDescription: 'Regulatory adherence and policy enforcement',
    question: 'Which security certifications does your e-signature provider hold?',
    description: 'Third-party certifications provide independent validation of security controls.',
    options: [
      { label: 'SOC 2 Type II + ISO 27001 + FedRAMP', description: 'Full compliance suite with government-grade certification', points: 4, risk: 'low' },
      { label: 'SOC 2 Type II + ISO 27001', description: 'Industry-standard security certifications', points: 3, risk: 'low' },
      { label: 'SOC 2 Type I or ISO 27001 only', description: 'Partial certification coverage', points: 1, risk: 'medium' },
      { label: 'No certifications', description: 'No independent security validation', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'com-02',
    category: 'compliance',
    categoryDescription: 'Regulatory adherence and policy enforcement',
    question: 'How are document integrity and non-repudiation enforced?',
    description: 'Document hashing and tamper detection ensure signed documents cannot be altered without detection.',
    options: [
      { label: 'Cryptographic hash chain + timestamp', description: 'SHA-256 hashing with RFC 3161 timestamp for every document', points: 4, risk: 'low' },
      { label: 'Digital signatures with PKI', description: 'X.509 certificate-based document signing', points: 3, risk: 'low' },
      { label: 'Basic document hashing', description: 'Hash generated but no independent timestamp', points: 1, risk: 'medium' },
      { label: 'No integrity controls', description: 'Documents stored without tamper protection', points: 0, risk: 'critical' },
    ],
  },
  {
    id: 'com-03',
    category: 'compliance',
    categoryDescription: 'Regulatory adherence and policy enforcement',
    question: 'Does your signing process support legally mandated signing ceremonies?',
    description: 'Some jurisdictions and regulations require specific signing procedures or witness presence.',
    options: [
      { label: 'Full ceremony support with notarization', description: 'Guided signing workflow with optional remote notarization', points: 4, risk: 'low' },
      { label: 'Guided signing workflow', description: 'Step-by-step process with intent verification', points: 3, risk: 'low' },
      { label: 'Basic signing link', description: 'Standard email-to-sign flow without ceremony', points: 1, risk: 'medium' },
      { label: 'No ceremony or workflow controls', description: 'Direct document access without guided process', points: 0, risk: 'high' },
    ],
  },
];

// Pre-calculate max points per category
categories.forEach((cat) => {
  cat.maxPoints = Math.max(
    ...auditQuestions
      .filter((q) => q.category === cat.id)
      .map((q) => Math.max(...q.options.map((o) => o.points)))
  );
});

const totalMaxScore = categories.reduce((sum, cat) => {
  const catMax = Math.max(
    ...auditQuestions
      .filter((q) => q.category === cat.id)
      .map((q) => Math.max(...q.options.map((o) => o.points)))
  );
  return sum + catMax * cat.weight;
}, 0);

export function calculateAuditResult(answers: number[]): AuditResult {
  let totalScore = 0;
  const categoryScores: Record<string, { score: number; max: number; percentage: number }> = {};

  categories.forEach((cat) => {
    const catQuestions = auditQuestions.filter((q) => q.category === cat.id);
    let catScore = 0;
    let catMax = 0;

    catQuestions.forEach((q) => {
      const maxPts = Math.max(...q.options.map((o) => o.points));
      catMax += maxPts * cat.weight;

      const answerIdx = answers[auditQuestions.indexOf(q)];
      if (answerIdx >= 0 && answerIdx < q.options.length) {
        catScore += q.options[answerIdx].points * cat.weight;
      }
    });

    categoryScores[cat.id] = {
      score: catScore,
      max: catMax,
      percentage: catMax > 0 ? Math.round((catScore / catMax) * 100) : 0,
    };

    totalScore += catScore;
  });

  const percentage = Math.round((totalScore / totalMaxScore) * 100);

  let grade: string;
  let gradeLabel: string;
  let gradeColor: string;
  if (percentage >= 90) {
    grade = 'A';
    gradeLabel = 'Enterprise-Grade Security';
    gradeColor = 'text-green-600';
  } else if (percentage >= 75) {
    grade = 'B';
    gradeLabel = 'Strong — Minor Gaps';
    gradeColor = 'text-emerald-600';
  } else if (percentage >= 60) {
    grade = 'C';
    gradeLabel = 'Moderate — Improvement Needed';
    gradeColor = 'text-amber-600';
  } else if (percentage >= 40) {
    grade = 'D';
    gradeLabel = 'At Risk — Significant Gaps';
    gradeColor = 'text-orange-600';
  } else {
    grade = 'F';
    gradeLabel = 'Critical — Immediate Action Required';
    gradeColor = 'text-red-600';
  }

  // Identify vulnerabilities
  const vulnerabilities: Vulnerability[] = [];
  auditQuestions.forEach((q, i) => {
    const answerIdx = answers[i];
    if (answerIdx < 0 || answerIdx >= q.options.length) return;

    const selected = q.options[answerIdx];
    if (selected.risk === 'critical' || selected.risk === 'high') {
      const vulnTemplate = getVulnerabilityForQuestion(q.id);
      if (vulnTemplate) {
        vulnerabilities.push({
          ...vulnTemplate,
          severity: selected.risk === 'critical' ? 'critical' : 'high',
        });
      }
    }
  });

  // Sort vulnerabilities by severity
  vulnerabilities.sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return order[a.severity] - order[b.severity];
  });

  // Top recommendations
  const topRecommendations = getTopRecommendations(categoryScores);

  return {
    totalScore,
    maxScore: totalMaxScore,
    percentage,
    grade,
    gradeLabel,
    gradeColor,
    categoryScores,
    vulnerabilities,
    topRecommendations,
  };
}

function getVulnerabilityForQuestion(questionId: string): Omit<Vulnerability, 'severity'> | null {
  const vulnMap: Record<string, Omit<Vulnerability, 'severity'>> = {
    'enc-01': {
      id: 'v-enc-01',
      title: 'Outdated Transport Encryption',
      category: 'encryption',
      description: 'Your system uses outdated TLS versions or weak encryption algorithms for data in transit.',
      impact: 'Man-in-the-middle attacks, data interception, signature tampering during transmission.',
      remediation: 'Upgrade to TLS 1.3 with AES-256-GCM. Disable TLS 1.0/1.1. Implement HSTS headers and certificate pinning.',
      spacesignFeature: 'SpaceSign enforces TLS 1.3 with AES-256 encryption for all data in transit, with certificate pinning.',
    },
    'enc-02': {
      id: 'v-enc-02',
      title: 'Insufficient Data-at-Rest Encryption',
      category: 'encryption',
      description: 'Signed documents are stored without strong encryption, exposing them to unauthorized access.',
      impact: 'Data breach exposure, regulatory non-compliance (GDPR, CCPA), legal liability.',
      remediation: 'Implement AES-256 encryption for all stored documents. Use envelope encryption with key management service.',
      spacesignFeature: 'SpaceSign encrypts all documents at rest using AES-256 with AWS KMS-managed keys.',
    },
    'enc-03': {
      id: 'v-enc-03',
      title: 'Cryptographic Key Management Weakness',
      category: 'encryption',
      description: 'Encryption keys are not rotated regularly or managed through a secure key management system.',
      impact: 'Prolonged key exposure window, compliance violations, increased attack surface.',
      remediation: 'Implement quarterly key rotation. Use HSM or cloud KMS for key management. Automate rotation policies.',
      spacesignFeature: 'SpaceSign uses HSM-backed key management with automated quarterly rotation and dual-control access.',
    },
    'acc-01': {
      id: 'v-acc-01',
      title: 'Weak Authentication Controls',
      category: 'access',
      description: 'Users can access the signing platform without multi-factor authentication.',
      impact: 'Account takeover, unauthorized signing, identity fraud, legal disputes over signature validity.',
      remediation: 'Enforce MFA for all users. Implement hardware token or authenticator app requirements. Add login anomaly detection.',
      spacesignFeature: 'SpaceSign enforces MFA for all users with support for TOTP, WebAuthn, and enterprise SSO (SAML/OIDC).',
    },
    'acc-02': {
      id: 'v-acc-02',
      title: 'Inadequate Signer Identity Verification',
      category: 'access',
      description: 'Signer identities are not verified through robust multi-factor methods.',
      impact: 'Impersonation attacks, unenforceable signatures, compliance failures.',
      remediation: 'Implement multi-factor identity verification: ID document verification + SMS/email OTP + knowledge-based auth.',
      spacesignFeature: 'SpaceSign offers 5 levels of identity verification from email OTP to government ID verification with biometric matching.',
    },
    'acc-03': {
      id: 'v-acc-03',
      title: 'Insufficient Access Controls',
      category: 'access',
      description: 'Document access is not governed by role-based permissions or least-privilege principles.',
      impact: 'Unauthorized document access, insider threats, data leakage, audit failures.',
      remediation: 'Implement RBAC with granular permissions. Integrate with enterprise SSO. Enforce least-privilege and regular access reviews.',
      spacesignFeature: 'SpaceSign provides granular RBAC with enterprise SSO integration and automated access certification.',
    },
    'aud-01': {
      id: 'v-aud-01',
      title: 'Insufficient Audit Trail Detail',
      category: 'audit',
      description: 'Audit logs lack the granularity needed for legal evidence or forensic investigation.',
      impact: 'Inability to prove signature intent, legal challenge vulnerability, regulatory non-compliance.',
      remediation: 'Log all signing events with full context: IP, device fingerprint, geolocation, timestamp, intent verification, document hash.',
      spacesignFeature: 'SpaceSign captures 30+ data points per signing event with cryptographic integrity verification.',
    },
    'aud-02': {
      id: 'v-aud-02',
      title: 'Tamper-Vulnerable Audit Logs',
      category: 'audit',
      description: 'Audit trails can be modified or deleted, compromising their evidentiary value.',
      impact: 'Audit trail manipulation, loss of legal standing, regulatory penalties.',
      remediation: 'Implement hash-chained or blockchain-sealed audit logs. Ensure each entry is cryptographically signed and independently verifiable.',
      spacesignFeature: 'SpaceSign uses cryptographic hash chaining to create tamper-proof audit trails that are independently verifiable.',
    },
    'aud-03': {
      id: 'v-aud-03',
      title: 'Inadequate Record Retention',
      category: 'audit',
      description: 'Audit trails and signed documents are not retained for legally required periods.',
      impact: 'Loss of legal evidence, regulatory non-compliance, inability to defend signature validity in disputes.',
      remediation: 'Establish retention policies aligned with industry regulations (10+ years for most legal documents). Use certified retention services.',
      spacesignFeature: 'SpaceSign provides certified 10-year retention with legal admissibility certificates and immutable storage.',
    },
    'dr-01': {
      id: 'v-dr-01',
      title: 'Uncontrolled Data Residency',
      category: 'data-residency',
      description: 'Signed document data is stored in unspecified or non-compliant geographic locations.',
      impact: 'GDPR violations, data sovereignty breaches, contract non-compliance, loss of customer trust.',
      remediation: 'Select a provider with region-specific data centers. Configure storage to comply with applicable data residency regulations.',
      spacesignFeature: 'SpaceSign offers selectable data residency across US, EU, and APAC regions with full compliance documentation.',
    },
    'dr-02': {
      id: 'v-dr-02',
      title: 'No Cross-Border Transfer Controls',
      category: 'data-residency',
      description: 'Sensitive documents may be transferred across borders without geographic restrictions.',
      impact: 'Data sovereignty violations, GDPR fines (up to 4% of global revenue), loss of government contracts.',
      remediation: 'Implement geo-fencing rules to restrict data to approved regions. Enable cross-border transfer logging and alerts.',
      spacesignFeature: 'SpaceSign provides configurable geo-fencing with per-document region restrictions and transfer logging.',
    },
    'av-01': {
      id: 'v-av-01',
      title: 'Insufficient Availability SLA',
      category: 'availability',
      description: 'No guaranteed uptime or availability below business-critical thresholds.',
      impact: 'Signing workflow interruptions, missed deadlines, SLA penalties, reputational damage.',
      remediation: 'Select a provider with 99.99% uptime SLA. Implement multi-region failover and real-time monitoring.',
      spacesignFeature: 'SpaceSign delivers 99.99% uptime with multi-region active-active architecture and automatic failover.',
    },
    'av-02': {
      id: 'v-av-02',
      title: 'Inadequate Disaster Recovery',
      category: 'availability',
      description: 'Recovery point and time objectives are too high for business-critical signing workflows.',
      impact: 'Extended data loss during outages, prolonged downtime, regulatory non-compliance.',
      remediation: 'Define RPO < 1 hour and RTO < 1 hour. Implement real-time replication across geographically dispersed regions.',
      spacesignFeature: 'SpaceSign maintains RPO < 15 minutes and RTO < 30 minutes with real-time cross-region replication.',
    },
    'com-01': {
      id: 'v-com-01',
      title: 'Missing Security Certifications',
      category: 'compliance',
      description: 'Your e-signature provider lacks independent security certifications.',
      impact: 'Unvalidated security claims, audit failures, inability to meet vendor security requirements.',
      remediation: 'Require SOC 2 Type II, ISO 27001, and relevant industry certifications. Conduct annual third-party penetration testing.',
      spacesignFeature: 'SpaceSign holds SOC 2 Type II, ISO 27001, and FedRAMP certifications with annual independent audits.',
    },
    'com-02': {
      id: 'v-com-02',
      title: 'Weak Document Integrity Controls',
      category: 'compliance',
      description: 'Signed documents lack cryptographic integrity protection and independent timestamping.',
      impact: 'Document tampering without detection, loss of non-repudiation, legal unenforceability.',
      remediation: 'Implement SHA-256 document hashing with RFC 3161 trusted timestamps. Apply digital signatures to all documents.',
      spacesignFeature: 'SpaceSign applies SHA-256 hashing with RFC 3161 timestamps and PKI digital signatures to every document.',
    },
    'com-03': {
      id: 'v-com-03',
      title: 'No Signing Ceremony Controls',
      category: 'compliance',
      description: 'Signing process lacks guided ceremony controls or legally required witness presence features.',
      impact: 'Non-compliance with jurisdiction-specific requirements, challengeable signatures, lost contracts.',
      remediation: 'Implement guided signing workflows with intent verification. Add support for witness co-signing and remote notarization.',
      spacesignFeature: 'SpaceSign provides guided signing ceremonies with optional remote notarization and witness co-signing support.',
    },
  };

  return vulnMap[questionId] || null;
}

function getTopRecommendations(categoryScores: Record<string, { score: number; max: number; percentage: number }>): string[] {
  const recommendations: string[] = [];
  const sorted = Object.entries(categoryScores)
    .sort((a, b) => a[1].percentage - b[1].percentage);

  for (const [catId, score] of sorted) {
    if (score.percentage < 75) {
      const cat = categories.find((c) => c.id === catId);
      if (cat) {
        recommendations.push(
          `Improve ${cat.name}: Your current score is ${score.percentage}%. Focus on the highest-priority vulnerabilities in this category.`
        );
      }
    }
    if (recommendations.length >= 3) break;
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Excellent work! Your e-signature implementation has strong security posture. Consider periodic re-assessment to maintain standards.'
    );
  }

  return recommendations;
}

export function generateAuditReport(result: AuditResult, answers: number[]): string {
  const lines: string[] = [
    'DIGITAL SIGNATURE SECURITY AUDIT REPORT',
    '=' .repeat(60),
    '',
    `Overall Score: ${result.percentage}% (${result.grade})`,
    `Assessment: ${result.gradeLabel}`,
    `Date: ${new Date().toISOString().split('T')[0]}`,
    '',
    'CATEGORY SCORES:',
    ...categories.map((cat) => {
      const score = result.categoryScores[cat.id];
      return `  ${cat.name}: ${score.percentage}% (Weight: ${cat.weight}x)`;
    }),
    '',
    'VULNERABILITIES IDENTIFIED:',
    ...result.vulnerabilities.map((v) => [
      `  [${v.severity.toUpperCase()}] ${v.title}`,
      `    Impact: ${v.impact}`,
      `    Fix: ${v.remediation}`,
      '',
    ].join('\n')),
    '',
    'TOP RECOMMENDATIONS:',
    ...result.topRecommendations.map((r, i) => `  ${i + 1}. ${r}`),
    '',
    'DETAILED ANSWERS:',
    ...auditQuestions.map((q, i) => {
      const answerIdx = answers[i];
      const answer = answerIdx >= 0 ? q.options[answerIdx].label : 'Not answered';
      return `  [${q.category.toUpperCase()}] ${q.question}\n    Answer: ${answer}`;
    }),
    '',
    '=' .repeat(60),
    'Generated by SpaceSign Digital Signature Security Audit Tool',
    'For enterprise-grade security, visit https://space-sign.ai',
  ];
  return lines.join('\n');
}
