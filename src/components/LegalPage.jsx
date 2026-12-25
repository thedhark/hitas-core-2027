import React, { useEffect } from 'react';
import { ArrowLeft, Mail, MapPin, ShieldCheck } from 'lucide-react';
import hitasLogoIcon from '../assets/hitas-logo.svg';
import { BlurText } from './ui/blur-text';

export const CORPORATE_ENTITY = {
  legalName: 'HITAS CORE VEXITY (OPC) PRIVATE LIMITED',
  brandName: 'HITAS CORE',
  cin: 'U62099KA2025OPC210881',
  address:
    'Plot No. 77, JBR Tech Park, Whitefield, Bangalore South, Bengaluru, Karnataka 560066, India',
  email: 'Support@hitascore.com',
  arogyonEmail: 'contact@arogyon.com',
  grievanceOfficer: 'Kandhala Srikanth',
  grievanceDesignation: 'Grievance Officer',
  effectiveDate: 'Effective Date: December 25, 2026',
};

export const LEGAL_DOCS = {
  terms: {
    id: 'terms',
    path: '/terms-of-service',
    title: 'Terms of Service',
    updated: 'Effective Date: December 25, 2026',
    summary:
      'Governing terms for HITAS CORE VEXITY (OPC) PRIVATE LIMITED websites, APIs, creator & partner workflows, payment services, and connected ecosystem platforms including Arogyon, Hitas BI, MedFlames, and Triangle Browser.',
    sections: [
      {
        heading: '1. Parent Operator, Scope & Ecosystem Agreement',
        body: [
          'These Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "Customer", "Creator", "Developer", "Partner", or "Organization") and HITAS CORE VEXITY (OPC) PRIVATE LIMITED (CIN: U62099KA2025OPC210881), having its registered office at Plot No. 77, JBR Tech Park, Whitefield, Bangalore South, Bengaluru, Karnataka 560066, India ("HITAS CORE", "we", "us", or "our").',
          'HITAS CORE is the parent technology company operating hitascore.com and governing our connected digital infrastructure and product ecosystem, including Arogyon (arogyon.com — healthcare discovery, appointment booking, home-care coordination, memberships, and health-record management), Hitas BI (hitasbi.com — clinical and enterprise business intelligence), MedFlames (medflames.com — clinical knowledge systems), Triangle Browser (trianglebrowser.com — sovereign web client), and HITAS CORE Enterprise APIs and messaging integrations.',
          'By accessing or using any HITAS CORE website, application, API, or payment-enabled service, you agree to be bound by these Terms together with our Privacy Policy, Cancellation, Refund & Financial Policy, Conditions & Acceptable Use Policy, and Data Governance & API Policy. Where a specific ecosystem product publishes product-specific terms, both sets of terms apply harmoniously, with product-specific rules governing that workflow.',
        ],
      },
      {
        heading: '2. Eligibility, Accounts & Authority',
        body: [
          'You must be at least 18 years of age and legally competent to contract under the Indian Contract Act, 1872, to create an account, publish content or services, enter into commercial agreements, or authorize payments. Organizations, creators, and healthcare partners represent that the individual accepting these Terms is duly authorized to bind the entity.',
          'You must provide accurate, complete, and current registration, business, and contact details. You are solely responsible for safeguarding your account credentials, API keys, webhook secrets, and signed-in devices. Never share passwords, OTPs, or payment PINs with anyone.',
          'On healthcare platforms such as Arogyon, you may manage another adult’s profile only with their explicit permission or lawful authority. A parent or lawful guardian must manage profiles and records for minors under 18. Independent child accounts are not offered.',
        ],
      },
      {
        heading: '3. Healthcare & Platform Service Boundaries',
        body: [
          'HITAS CORE and Arogyon operate technology infrastructure and discovery marketplaces. Neither HITAS CORE nor Arogyon provides emergency medical services, teleconsultations, video or audio consultations, online medical diagnosis, online prescribing, medicine sales, or inpatient clinical management. For any urgent symptoms or medical emergency, contact local emergency services immediately.',
          'Appointments, packages, and home-care services listed on Arogyon are delivered independently by the identified hospital, clinic, or healthcare practitioner, who retains sole responsibility for clinical judgment, professional credentials, patient consent, and clinical records.',
          'Where an optional AI assistant is enabled to help navigate listings or workflows via text, voice, or attached media, generated outputs are informational only, may be incomplete, and do not establish a clinician-patient relationship, diagnose any condition, prescribe treatment, or confirm a booking or payment.',
        ],
      },
      {
        heading: '4. Creators, Developers, Enterprise APIs & Messaging Integrations',
        body: [
          'Access to HITAS CORE APIs, analytics pipelines (Hitas BI), creator/partner tools, and enterprise messaging integrations (including Meta WhatsApp Business Platform, TRAI DLT-registered SMS gateways, and transactional email infrastructure) requires valid authorization and adherence to our Data Governance & API Policy.',
          'Organizations, creators, and developers using automated messaging or webhook integrations must maintain verifiable end-user opt-in consent, honor opt-out requests immediately, comply with Meta Business Messaging Policies and TRAI Telecom Commercial Communications Customer Preference Regulations (TCCCPR), and refrain from spoofing, spamming, or unauthorized cross-tenant access.',
        ],
      },
      {
        heading: '5. Payments, Payment Aggregators, Pricing & Tax Invoices',
        body: [
          'Payments across HITAS CORE and ecosystem properties are processed through authorized payment gateways, RBI-authorized Payment Aggregators, banking partners, UPI, card networks, netbanking, and supported platform wallets. All applicable prices, discounts, taxes, and separately disclosed charges are shown prior to payment authorization.',
          'Payment verification and service/provider confirmation are distinct steps. A successful gateway debit does not by itself confirm a healthcare appointment until the provider confirms the slot. Platform payment summaries record transaction references and status; for services delivered by an independent partner or creator, that partner issues any applicable GST tax invoice for its supply.',
          'Cancellations, refunds, chargebacks, and settlements are governed strictly by our Cancellation, Refund & Financial Policy.',
        ],
      },
      {
        heading: '6. Intellectual Property & User Content',
        body: [
          'All software, source code, user interfaces, trademarks, logos ("HITAS CORE", "Arogyon", "Hitas BI", "MedFlames", "Triangle Browser"), proprietary models, and documentation are the exclusive intellectual property of HITAS CORE VEXITY (OPC) PRIVATE LIMITED or its licensors. No license or ownership right is transferred except the limited, revocable right to use the Services as permitted.',
          'You retain ownership of documents, medical reports, creative assets, and lawful reviews you upload. You grant HITAS CORE only the limited license necessary to store, secure, display, and transmit that content to fulfill the services and authorized sharing workflows you initiate. We do not sell user content or use uploaded health records for advertising.',
        ],
      },
      {
        heading: '7. Suspension, Termination & Service Continuity',
        body: [
          'We may suspend or restrict access immediately where reasonably necessary to address a material breach of these Terms, suspected payment fraud, unauthorized API usage, security threats, or compliance with a valid legal order. Proportionate restrictions will never be used to evade an eligible refund, valid data request, or pending grievance.',
          'Closing an account does not automatically cancel active bookings, erase independently held provider records, or extinguish outstanding financial obligations. Uninstalling an app or signing out does not delete server-held data; use the account-deletion workflow or contact Support@hitascore.com.',
        ],
      },
      {
        heading: '8. Limitation of Liability & Statutory Rights',
        body: [
          'To the maximum extent permitted by applicable law, HITAS CORE is not liable for indirect, incidental, special, or consequential losses, third-party telecom/cloud/payment-network outages, or clinical outcomes of independent healthcare providers. Nothing in these Terms excludes or limits liability for fraud, wilful misconduct, negligence causing personal injury, breach of mandatory data-protection or consumer-protection duties, or our obligation to refund eligible payments.',
        ],
      },
      {
        heading: '9. Grievance Redressal & Governing Law',
        body: [
          'These Terms are governed by the laws of India. In accordance with the Information Technology Act, 2000 and Consumer Protection (E-Commerce) Rules, 2020, grievances may be addressed to our Grievance Officer, Kandhala Srikanth, at Support@hitascore.com (or contact@arogyon.com for Arogyon marketplace matters).',
          'Complaints are acknowledged within 48 hours of receipt and redressed within 30 days (or any shorter statutory period). Nothing in these Terms restricts a consumer’s statutory right to approach the National Consumer Helpline, a competent Consumer Disputes Redressal Commission, or a court of competent jurisdiction.',
        ],
      },
    ],
  },

  privacy: {
    id: 'privacy',
    path: '/privacy-policy',
    title: 'Privacy Policy',
    updated: 'Effective Date: December 25, 2026',
    summary:
      'How HITAS CORE VEXITY (OPC) PRIVATE LIMITED collects, processes, secures, retains, and protects personal, health, financial, and API data across HITAS CORE and its ecosystem.',
    sections: [
      {
        heading: '1. Data Fiduciary & Scope',
        body: [
          'HITAS CORE VEXITY (OPC) PRIVATE LIMITED (CIN: U62099KA2025OPC210881, Plot No. 77, JBR Tech Park, Whitefield, Bangalore South, Bengaluru, Karnataka 560066, India) acts as the Data Fiduciary under India’s Digital Personal Data Protection Act, 2023 (DPDP Act) and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.',
          'This Privacy Policy applies to hitascore.com and our connected platforms, mobile applications, creator/partner portals, and APIs, including Arogyon, Hitas BI, MedFlames, and Triangle Browser. Independent healthcare providers using Arogyon separately control clinical records generated during their own medical care under their respective notices.',
        ],
      },
      {
        heading: '2. Categories of Information We Collect',
        body: [
          'Account & Identity Information: Name, email address, phone number, organization name, role, date of birth, gender, city/address, and federated sign-in identifiers (Google or Apple Sign-In, including Apple private relay addresses where used).',
          'Health, Family & Insurance Records (Arogyon): Patient profiles, guardian declarations, uploaded medical reports, prescriptions, allergies, conditions, and optional insurance policy documents. Uploaded health-record contents are strictly segregated and excluded from optional usage analytics and promotional targeting.',
          'Financial & Payment Metadata: Order IDs, transaction references, payment method type (UPI, card network, netbanking, wallet), payment status, refund references/UTRs, and partner/creator settlement bank details. Authorized PCI-DSS compliant payment gateways and aggregators process full card numbers, CVVs, banking credentials, and OTPs directly within their secure checkouts; HITAS CORE never stores full card numbers, CVVs, PINs, or OTPs.',
          'Partner, Creator & Clinician Verification Data: Facility registrations, KYC/tax/settlement details, clinician qualification/registration documents, and identity verification records kept private outside public directory listings.',
          'Technical, API & Device Information: IP addresses, browser/device metadata, API request and webhook delivery logs, session cookies, and optional foreground location or system-picker photo/camera/microphone permissions when explicitly granted by you.',
        ],
      },
      {
        heading: '3. Purposes & Legal Basis for Processing',
        body: [
          'We process personal data strictly for specified, lawful purposes: provisioning and securing accounts; facilitating healthcare discovery, bookings, home-care coordination, memberships, and physical card fulfillment; verifying payments, processing refunds, and reconciling partner/creator payouts; delivering transactional SMS/email/push/WhatsApp notifications; authenticating API requests; preventing fraud; and complying with statutory tax, accounting, and legal mandates.',
          'Reading this policy or accepting general Terms of Service does not grant blanket consent for unrelated processing. Optional features—including app usage analytics and live AI assistant sharing—are off by default and activate only upon your separate, explicit affirmative consent, which you may withdraw at any time.',
        ],
      },
      {
        heading: '4. Optional AI Assistant & Zero-Training Commitment',
        body: [
          'When you explicitly opt in to use a live AI assistant feature (text, voice, or attached image), only the prompt, relevant recent conversation context, and items you specifically attach are transmitted to configured AI service providers to generate your response.',
          'We operate live AI integrations under contractual arrangements that prohibit AI providers from using your inputs to train general foundation models. Files stored in your Arogyon health-record library are never automatically shared with AI services.',
        ],
      },
      {
        heading: '5. Zero Sale of Data & Advertising Restrictions',
        body: [
          'HITAS CORE does not sell personal data or sensitive health data to data brokers, advertisers, or third parties. We never use uploaded health records, clinical details, diagnoses, family health information, or healthcare booking history to target promotional banners or external advertising.',
          'We do not deploy third-party cross-app advertising trackers. Any sponsored marketplace placement is clearly labeled as advertising and never relies on private clinical history.',
        ],
      },
      {
        heading: '6. Data Sharing, Subprocessors & International Transfers',
        body: [
          'We share data only on a need-to-know basis: (a) with the specific healthcare provider, creator, or enterprise partner you select to fulfill a booking or service; (b) with vetted infrastructure and service processors bound by strict confidentiality and data-processing agreements—including cloud hosting and storage providers, mapping/address-lookup providers, RBI-authorized payment gateways and banking partners, push-notification networks, DLT-compliant SMS and transactional email providers, and authorized print/courier partners; and (c) with competent legal or regulatory authorities when required by valid legal process.',
          'Where cloud or communication processors operate outside India, HITAS CORE ensures equivalent contractual, technical, and statutory safeguards in compliance with Indian data protection law.',
        ],
      },
      {
        heading: '7. Data Retention & Backup Expiry',
        body: [
          'We retain personal data only as long as necessary for its stated purpose and statutory obligations: active account and health records are retained until you delete them or close your account; optional usage analytics are retained for up to 90 days; closed support and callback records for up to 12 months; security and access audit logs for 180 days; and financial, payment, and tax/GST records for the statutory period mandated under Indian law (typically 8 years).',
          'Deleted records are purged from active systems and expire from encrypted backups within a 30-day backup cycle; deletion markers are re-applied if a backup restoration is ever performed.',
        ],
      },
      {
        heading: '8. Your Rights & Account Deletion',
        body: [
          'You have the right to access, review, correct, update, export, or request erasure of your personal data, withdraw optional consents, and nominate an authorized representative under the DPDP Act, 2023. Signing out or uninstalling an app does not delete server-held data.',
          'To exercise any right or request account deletion, use the in-app privacy/deletion controls or email Support@hitascore.com (or contact@arogyon.com). Our Grievance Officer, Kandhala Srikanth, will acknowledge requests within 48 hours and complete resolution within 30 days.',
        ],
      },
    ],
  },

  refunds: {
    id: 'refunds',
    path: '/refund-policy',
    title: 'Cancellation, Refund & Financial Policy',
    updated: 'Effective Date: December 25, 2026',
    summary:
      'End-to-end payment gateway, cancellation, refund, chargeback, and partner/creator settlement rules for HITAS CORE, Arogyon, and connected payment workflows.',
    sections: [
      {
        heading: '1. Scope & Payment Gateway Neutrality',
        body: [
          'This Cancellation, Refund & Financial Policy governs all digital payments, bookings, subscriptions, API/enterprise plans, memberships, physical card orders, and partner or creator settlements processed by HITAS CORE VEXITY (OPC) PRIVATE LIMITED across hitascore.com, arogyon.com, hitasbi.com, medflames.com, and connected ecosystem platforms through any authorized payment gateway, RBI-authorized Payment Aggregator, UPI, credit/debit card network, netbanking, or supported platform wallet.',
          'All cancellations, refunds, and financial adjustments are governed by the terms disclosed at checkout, applicable product schedules, and mandatory Indian consumer and payment regulations.',
        ],
      },
      {
        heading: '2. Booking & Order Cancellations',
        body: [
          'Unpaid & Pending Requests: An unpaid reservation may be cancelled freely with no charge. If a paid booking request is pending provider confirmation and is cancelled by you or rejected by the provider before service begins, the verified amount paid is eligible for a full refund.',
          'Confirmed Bookings (Pre-Service): On Arogyon, eligible confirmed healthcare bookings cancelled before check-in and before the service begins qualify for a refund of the verified amount actually paid in accordance with the disclosed checkout terms.',
          'Provider Rejection or Non-Delivery: If a healthcare provider or partner cancels a confirmed order, cannot supply an agreed package, or fails to deliver a confirmed service (and an agreed alternative is not accepted), you are entitled to a full refund of the verified amount paid for the undelivered portion.',
          'No-Show & Post-Service Disputes: A no-show status is not an automatic forfeiture of funds. If an attendance record is inaccurate or a service was deficient or undelivered, contact Support@hitascore.com or contact@arogyon.com with your booking and payment references for evidence-based review.',
        ],
      },
      {
        heading: '3. Refund Processing, Timelines & Destination',
        body: [
          'HITAS CORE initiates eligible refunds within 3 business days (Monday to Friday, excluding Indian bank holidays) after payment verification and eligibility confirmation.',
          'Where supported by the payment method, gateway-paid transactions (UPI, cards, netbanking) are refunded to the original payment source through the respective payment processor. Issuing banks and card networks determine final credit posting times (typically 5–7 business days after initiation). Wallet-paid transactions are restored to the corresponding wallet cash and promotional-credit balances.',
          'For enterprise, SaaS, or creator-platform plans where non-refundable third-party usage, statutory taxes, or committed compute/messaging charges have already been consumed, any applicable deductions are strictly limited to what was expressly disclosed prior to purchase.',
        ],
      },
      {
        heading: '4. Duplicate, Failed, Late Payments & Chargebacks',
        body: [
          'If your account is debited for a failed/unpaid order or debited twice for a single transaction, contact Support@hitascore.com with the transaction reference/UTR. Uncaptured failed debits are reversed by the issuing bank or payment processor; captured duplicate payments are reconciled and refunded in full.',
          'If a delayed payment confirmation arrives after an order was already cancelled or rejected, the cancellation stands and the verified payment is refunded. In the event of a bank chargeback or payment dispute, HITAS CORE reserves the right to pause related unfulfilled services or offset disputed amounts pending processor resolution. Never share your card PIN, CVV, password, or OTP with anyone.',
        ],
      },
      {
        heading: '5. Memberships, Subscriptions & Physical Card Orders',
        body: [
          'Unpaid membership or subscription orders may be cancelled anytime prior to payment. Physical membership card orders may be cancelled or have their delivery address updated before printing begins. Once printing starts, routine cancellation closes, while statutory remedies for damaged, defective, incorrect, or undelivered cards remain available.',
          'Recurring enterprise or creator subscriptions are governed by the plan terms accepted at checkout; automatic renewal is never charged without prior disclosure and user authorization.',
        ],
      },
      {
        heading: '6. Partner & Creator Collections, Payouts & Tax Compliance',
        body: [
          'For healthcare partners, creators, and merchants across HITAS CORE platforms, eligible net earnings arise only upon verified payment capture and completed service/order fulfillment (never merely upon check-in or pending status).',
          'Undisputed eligible net earnings are settled via bank transfer within 7 business days after completion and KYC/bank verification, accompanied by settlement statements and bank/UTR references. Commercial fee schedules, payment-gateway cost allocations, and recovery offsets for post-payout refunds are governed by the accepted Partner or Creator Agreement.',
          'Each party remains independently responsible for issuing GST tax invoices, credit notes, and statutory tax filings (including TDS/TCS where applicable) for its own supplies. Routine statement discrepancies should be reported within 30 days for reconciliation without extinguishing valid statutory claims.',
        ],
      },
    ],
  },

  conditions: {
    id: 'conditions',
    path: '/conditions',
    title: 'Conditions & Acceptable Use Policy',
    updated: 'Effective Date: December 25, 2026',
    summary:
      'Acceptable use standards, enterprise messaging rules, API integrity requirements, and review/content guidelines across HITAS CORE platforms.',
    sections: [
      {
        heading: '1. Lawful & Authorized Platform Use',
        body: [
          'All users, creators, developers, and enterprise partners must use HITAS CORE, Arogyon, Hitas BI, MedFlames, and Triangle Browser solely for lawful business, clinical-coordination, analytical, and personal healthcare purposes. Impersonating an individual, healthcare practitioner, hospital, creator, or HITAS CORE representative is strictly prohibited.',
        ],
      },
      {
        heading: '2. Messaging, WhatsApp Business & Telecom Compliance',
        body: [
          'Organizations utilizing HITAS CORE communication workflows, Meta WhatsApp Business Platform integrations, or SMS/email gateways must: (a) obtain and retain verifiable recipient opt-in consent; (b) register accurate headers and templates under TRAI DLT regulations where applicable in India; (c) honor opt-out, STOP, and suppression requests promptly; and (d) never transmit unsolicited spam, phishing links, deceptive medical claims, or malware.',
        ],
      },
      {
        heading: '3. API, Security & Infrastructure Integrity',
        body: [
          'You may not probe, scan, or test the vulnerability of any HITAS CORE system, bypass authentication or rate limits, scrape directory listings in bulk, reverse-engineer proprietary models, or attempt unauthorized access to another tenant’s workspace or patient records.',
        ],
      },
      {
        heading: '4. Authentic Reviews & Confidentiality',
        body: [
          'Marketplace reviews on Arogyon must reflect genuine first-hand experiences. Users must not disclose another person’s medical details or identify minors in public reviews. Healthcare partners must not coerce or condition refunds/complaint resolution on the removal of an honest review, nor disclose patient health information in public replies.',
        ],
      },
    ],
  },

  policy: {
    id: 'policy',
    path: '/data-policy',
    title: 'Data Governance, Security & API Policy',
    updated: 'Effective Date: December 25, 2026',
    summary:
      'Cookie governance, encryption standards, subprocessor oversight, API/webhook security, incident response, and verified corporate compliance details.',
    sections: [
      {
        heading: '1. Cookie & Local Storage Governance',
        body: [
          'HITAS CORE websites and web applications use strictly necessary cookies and local storage tokens for session authentication, CSRF protection, load balancing, and user interface preferences (including recording your privacy/analytics consent choice). We do not deploy invasive cross-site advertising or behavioral-profiling cookies.',
        ],
      },
      {
        heading: '2. Encryption & Technical Security Controls',
        body: [
          'All network traffic across HITAS CORE domains and APIs is encrypted in transit using TLS 1.2+ with HSTS enforcement. Sensitive stored data, health-record attachments, and backups are encrypted at rest using AES-256. Administrative and partner workspaces enforce role-based access control (RBAC), least-privilege scoping, and immutable security audit logging.',
        ],
      },
      {
        heading: '3. API Authentication, Webhooks & Incident Response',
        body: [
          'Enterprise APIs and webhooks require scoped bearer/API-key authentication and cryptographic signature verification. Partners and developers must keep webhook endpoints over HTTPS and notify HITAS CORE immediately—and no later than 1 hour after awareness—of any suspected credential compromise, unauthorized data access, or security incident affecting shared systems.',
        ],
      },
      {
        heading: '4. Verified Corporate Entity & Grievance Registry',
        body: [
          'Legal Entity: HITAS CORE VEXITY (OPC) PRIVATE LIMITED\nCIN: U62099KA2025OPC210881\nRegistered Office: Plot No. 77, JBR Tech Park, Whitefield, Bangalore South, Bengaluru, Karnataka 560066, India\nGrievance Officer: Kandhala Srikanth\nCompliance & Support Email: Support@hitascore.com (Arogyon: contact@arogyon.com)',
        ],
      },
    ],
  },
};

export function resolveLegalDocFromPath(pathname) {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/terms' || clean === '/terms-of-service') return 'terms';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (
    clean === '/refunds' ||
    clean === '/refund-policy' ||
    clean === '/cancellation-and-refunds' ||
    clean === '/cancellations-and-refunds'
  ) {
    return 'refunds';
  }
  if (clean === '/conditions' || clean === '/acceptable-use') return 'conditions';
  if (clean === '/policy' || clean === '/data-policy') return 'policy';
  return null;
}

export default function LegalPage({ docId, onNavigate }) {
  const doc = LEGAL_DOCS[docId] || LEGAL_DOCS.privacy;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [docId]);

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={hitasLogoIcon} alt="HITAS CORE" className="w-8 h-8 object-contain" />
            <span className="text-lg font-semibold tracking-tight text-slate-950">
              HITAS <span className="font-light text-blue-600">CORE</span>
            </span>
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      {/* Editorial Two-Column Document Layout */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
        {/* Sidebar Document Index */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-3">
            Legal &amp; Policies
          </p>
          <nav aria-label="Legal documents" className="flex flex-row lg:flex-col flex-wrap gap-1.5">
            {Object.values(LEGAL_DOCS).map((item) => {
              const active = item.id === doc.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {item.title}
                </a>
              );
            })}
          </nav>
        </aside>

        {/* Main Document Content */}
        <article>
          <header className="pb-8 border-b border-slate-200 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">
              {CORPORATE_ENTITY.legalName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
              <BlurText key={doc.id} text={doc.title} />
            </h1>
            <p className="text-base text-slate-600 max-w-2xl">{doc.summary}</p>
            <p className="text-xs font-mono text-slate-400 pt-1">{doc.updated}</p>
          </header>

          <div className="py-10 space-y-8">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-950">
                  {section.heading}
                </h2>
                {Array.isArray(section.body) ? (
                  <div className="space-y-3">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {section.body}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Verified Entity & Grievance Officer Card */}
          <div className="mt-6 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{CORPORATE_ENTITY.legalName}</span>
              </div>
              <div className="text-xs text-slate-500 font-mono">
                CIN: {CORPORATE_ENTITY.cin} • Grievance Officer: {CORPORATE_ENTITY.grievanceOfficer}
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{CORPORATE_ENTITY.address}</span>
              </div>
            </div>
            <a
              href={`mailto:${CORPORATE_ENTITY.email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>{CORPORATE_ENTITY.email}</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
