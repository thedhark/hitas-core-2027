import React, { useEffect } from 'react';
import { ArrowLeft, Mail, MapPin } from 'lucide-react';
import hitasLogoIcon from '../assets/hitas-logo.svg';
import { BlurText } from './ui/blur-text';

export const LEGAL_DOCS = {
  terms: {
    id: 'terms',
    path: '/terms-of-service',
    title: 'Terms of Service',
    updated: 'Last updated: December 7, 2026',
    summary: 'Governing terms for accessing and using HITAS Core websites, APIs, and connected platforms.',
    sections: [
      {
        heading: '1. Scope & Agreement',
        body: 'These Terms of Service ("Terms") govern your access to and use of the websites, APIs, software platforms, and enterprise communication tools operated by HITAS Core ("HITAS Core", "we", "us"), including connected properties such as hitasbi.com, arogyon.com, and medflames.com. By accessing or using our Services, you agree to be bound by these Terms.'
      },
      {
        heading: '2. Eligibility & Account Security',
        body: 'You must provide accurate business and contact information when registering for an account or requesting API access. You are solely responsible for safeguarding your credentials, API keys, and webhook tokens, and for all actions taken under your organization workspace.'
      },
      {
        heading: '3. Enterprise APIs & Messaging Integrations',
        body: 'Where our Services integrate with third-party messaging or cloud infrastructure (including Meta WhatsApp Business Platform, analytics pipelines, or clinical workflows), you agree to maintain valid business authorization, adhere to applicable platform developer policies, and use such integrations solely for lawful, authorized business communications.'
      },
      {
        heading: '4. Intellectual Property',
        body: 'All trademarks, service marks, logos, proprietary models, user interfaces, and underlying source code remain the exclusive property of HITAS Core or its licensors. Nothing in these Terms grants you any right to use our brand assets without prior written consent.'
      },
      {
        heading: '5. Limitation of Liability & Governing Law',
        body: 'To the maximum extent permitted by law, HITAS Core shall not be liable for indirect, incidental, or consequential damages arising from service interruptions or third-party platform outages. These Terms are governed by the laws of India, with exclusive jurisdiction in Bengaluru, Karnataka.'
      }
    ]
  },
  privacy: {
    id: 'privacy',
    path: '/privacy-policy',
    title: 'Privacy Policy',
    updated: 'Last updated: December 7, 2026',
    summary: 'How HITAS Core collects, processes, protects, and retains information across our platforms and integrations.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'We collect information you directly provide (such as business name, contact person, work email, phone number, and billing or verification details) as well as technical telemetry (IP address, browser metadata, and API request logs) required to operate and secure our Services.'
      },
      {
        heading: '2. How We Use Information',
        body: 'We process data to provision and maintain your HITAS Core workspace, deliver transactional alerts and customer support, authenticate business integrations, prevent fraud or abuse, and comply with legal obligations. We do not sell personal information to third parties.'
      },
      {
        heading: '3. Messaging & Integration Data Processing',
        body: 'When organizations use HITAS Core for automated workflows or business messaging integrations, message payloads, delivery statuses, and recipient identifiers are processed strictly on behalf of the customer organization in accordance with their configured workflows and applicable data protection laws.'
      },
      {
        heading: '4. Data Security & Retention',
        body: 'All data is encrypted in transit (TLS 1.2+) and at rest (AES-256). We retain account and operational records only for as long as your account remains active or as required by statutory retention mandates.'
      },
      {
        heading: '5. Your Rights & Contact',
        body: 'You may request access, correction, export, or deletion of your personal data at any time by contacting our privacy team at Support@hitascore.com.'
      }
    ]
  },
  conditions: {
    id: 'conditions',
    path: '/conditions',
    title: 'Conditions & Acceptable Use',
    updated: 'Last updated: December 7, 2026',
    summary: 'Acceptable use standards, automation requirements, and platform integrity rules for HITAS Core.',
    sections: [
      {
        heading: '1. Lawful & Authorized Use',
        body: 'You may use HITAS Core platforms and automation APIs only for legitimate business, healthcare, analytical, and customer-support operations. Misrepresentation of business identity, spoofing, or unauthorized access to other tenants is strictly prohibited.'
      },
      {
        heading: '2. Messaging & Automation Standards',
        body: 'Organizations utilizing automated notifications or bulk business messaging must maintain verifiable recipient consent, honor opt-out and suppression lists promptly, and comply with all carrier, regional telecom (DLT/TRAI where applicable), and Meta Business Messaging guidelines.'
      },
      {
        heading: '3. Prohibited Content & Abuse',
        body: 'You may not transmit unsolicited spam, phishing links, malware, deceptive claims, or unlawful content through HITAS Core infrastructure. We monitor aggregate delivery health and reserve the right to throttle or suspend accounts that exhibit abusive traffic patterns.'
      }
    ]
  },
  policy: {
    id: 'policy',
    path: '/data-policy',
    title: 'Cookie & Data Governance Policy',
    updated: 'Last updated: December 7, 2026',
    summary: 'Cookie usage, subprocessor governance, and verified entity contact information.',
    sections: [
      {
        heading: '1. Essential & Functional Cookies',
        body: 'HITAS Core uses strictly necessary cookies and local storage tokens to preserve session state, CSRF protection, and user interface preferences. We do not deploy invasive cross-site advertising trackers.'
      },
      {
        heading: '2. Third-Party Subprocessors',
        body: 'We partner only with vetted cloud hosting, security, and communication infrastructure providers bound by strict data processing agreements and confidentiality obligations.'
      },
      {
        heading: '3. Business Verification & Compliance Contact',
        body: 'Legal Entity: HITAS Core • Location: JBR Tech Park, Whitefield, Bengaluru, Karnataka, India • Official Contact: Support@hitascore.com.'
      }
    ]
  }
};

export function resolveLegalDocFromPath(pathname) {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/terms' || clean === '/terms-of-service') return 'terms';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (clean === '/conditions') return 'conditions';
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
      <header className="sticky top-0 z-30 w-full bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={hitasLogoIcon} alt="HITAS Core" className="w-8 h-8 object-contain" />
            <span className="text-lg font-semibold tracking-tight text-slate-950">
              HITAS <span className="font-light text-blue-600">Core</span>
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
      <div className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-14">
        {/* Sidebar Document Index */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-3">
            Legal Documents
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
              HITAS Core Legal &amp; Compliance
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
              <BlurText key={doc.id} text={doc.title} />
            </h1>
            <p className="text-base text-slate-600 max-w-2xl">{doc.summary}</p>
            <p className="text-xs font-mono text-slate-400 pt-1">{doc.updated}</p>
          </header>

          <div className="py-10 space-y-8">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-950">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Entity Contact Card */}
          <div className="mt-6 p-6 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-950">HITAS Core Compliance &amp; Support</div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>JBR Tech Park, Whitefield, Bengaluru</span>
              </div>
            </div>
            <a
              href="mailto:Support@hitascore.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>Support@hitascore.com</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
