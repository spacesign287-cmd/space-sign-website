# Tool-to-Signup Email Automation Flow

**Purpose:** Convert anonymous tool users (NDA Risk Audit, Renewal Calculator) into qualified leads by sending a follow-up email that teases additional value and links to a gated full report.

---

## Flow Overview

```
┌─────────────────┐      ┌──────────────────┐      ┌────────────────────────┐
│ User completes  │ ──▶  │ Store lead in    │ ──▶  │ Trigger email after    │
│ Free Tool       │      │ CRM / Supabase   │      │ 60 min delay           │
└─────────────────┘      └──────────────────┘      └────────────────────────┘
                                                              │
                                                              ▼
                                               ┌─────────────────────────────┐
                                               │ Send "Unlock Full Report"   │
                                               │ email with personalized     │
                                               │ risk summary                │
                                               └─────────────────────────────┘
```

---

## Step-by-Step Implementation

### 1. Capture Lead Data (Client)

When a user submits their email in the NDA Risk Audit or Renewal Calculator:

```ts
// POST /api/leads
const payload = {
  email: user.email,
  source: 'nda-risk-audit', // or 'renewal-calculator'
  toolResult: {
    score: 67,
    flaggedChecks: ['indemnity', 'confidentiality'],
  },
  createdAt: new Date().toISOString(),
}
```

### 2. Store in Database

Use Supabase, Postgres, or your CRM API. Example table:

| Column       | Type      | Notes                       |
| ------------ | --------- | --------------------------- |
| id           | uuid      | Primary key                 |
| email        | text      | Unique                      |
| source       | text      | Tool identifier             |
| tool_result  | jsonb     | Serialized audit results    |
| created_at   | timestamp |                             |
| email_sent   | boolean   | Default false               |

### 3. Schedule Delayed Email

Options:
- **Serverless cron** (Vercel Cron, AWS EventBridge)
- **Queue** (Inngest, QStash, BullMQ)
- **Email platform workflow** (Customer.io, Loops, Resend Broadcasts)

Delay: **60 minutes** after `created_at`.

### 4. Email Content

**Subject:** "We found 2 more risks in your NDA — here's the full picture"

```
Hi {{firstName | "there"}},

An hour ago you ran a quick audit on your NDA. Our AI flagged a few items:

✅ Termination Rights — looks good
⚠️ Indemnification Balance — one-sided
⚠️ Confidentiality Scope — overly broad

But that's only 3 of the 12 risk categories we check.

We also detected potential issues with:
• Auto-Renewal Trap
• Jurisdiction & Governing Law

👉 Unlock the full report here: {{reportUrl}}

SpaceSign gives you unlimited NDA audits, clause-by-clause risk scoring, and the ability to negotiate with data — not gut feel.

— The SpaceSign Team

P.S. Questions? Reply to this email; a human reads every response.
```

### 5. Track Opens & Clicks

Use UTM params on `reportUrl`:
```
https://space-sign.ai/report/{{reportId}}?utm_source=email&utm_medium=tool_followup&utm_campaign=nda_audit
```

Sync events back to CRM for lead scoring.

---

## Metrics to Track

| Metric                     | Target   |
| -------------------------- | -------- |
| Email open rate            | > 45%    |
| Click-through to report    | > 20%    |
| Report → Demo request      | > 8%     |
| Demo → Paid conversion     | > 25%    |

---

## Tech Stack Recommendations

| Component        | Recommended Tool        |
| ---------------- | ----------------------- |
| Email delivery   | Resend, Postmark, Loops |
| Delay/queue      | Inngest, QStash         |
| CRM              | HubSpot, Attio          |
| Analytics        | PostHog, Mixpanel       |

---

## Legal / Compliance Notes

- Obtain explicit consent before sending follow-up (checkbox or implied via form submission).
- Include unsubscribe link in every email.
- Store consent timestamp for GDPR/CCPA audits.
