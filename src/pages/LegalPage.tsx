import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOOTER_LEGAL_LINKS, SITE_CONFIG } from '../config/site';
import { SeoHead } from '../components/SeoHead';

export type LegalDocumentType = 'privacy-policy' | 'disclaimer' | 'terms-of-use';

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocumentContent {
  route: `/${LegalDocumentType}`;
  eyebrow: string;
  title: string;
  summary: string;
  sections: LegalSection[];
}

const LEGAL_DOCUMENTS: Record<LegalDocumentType, LegalDocumentContent> = {
  'privacy-policy': {
    route: '/privacy-policy',
    eyebrow: 'Legal & Privacy · Provisional Notice',
    title: 'Privacy Policy',
    summary:
      'How Lonkatech handles enquiry details shared via this website in alignment with South African privacy expectations.',
    sections: [
      {
        heading: 'Provisional status',
        paragraphs: [
          SITE_CONFIG.provisionalPrivacyNotice,
        ],
      },
      {
        heading: 'Information you choose to share',
        paragraphs: [
          'When you prepare an enquiry on our Contact page, the form collects only the details you enter—such as your name, company name, email address, optional telephone number, selected department, service interest and message—to prepare an email draft in your own email application.',
          'This website does not store submitted form entries in a browser database or transmit form submissions automatically in the background without your action.',
        ],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [
          'No nonessential cookies, advertising trackers or third-party behavioural analytics scripts are loaded on this website.',
        ],
      },
      {
        heading: 'Contact regarding privacy',
        paragraphs: [
          `If you have questions about how your enquiry information is used or would like to update or remove details you previously emailed to us, please write to ${SITE_CONFIG.emails.general} or call ${SITE_CONFIG.telephone}.`,
        ],
      },
    ],
  },
  disclaimer: {
    route: '/disclaimer',
    eyebrow: 'Legal Notice · Lonkatech',
    title: 'Disclaimer',
    summary:
      'Important information regarding proposed service descriptions, availability, compatibility and illustrative package options.',
    sections: [
      {
        heading: 'General information only',
        paragraphs: [
          'Content published on this website provides a general overview of Lonkatech’s proposed business VoIP, Cloud PBX, Microsoft Teams voice, handset and connectivity focus areas. It does not constitute a binding offer, service-level commitment or confirmed pricing schedule.',
        ],
      },
      {
        heading: 'Service availability and technical requirements',
        paragraphs: [
          'Feature availability, call quality, number porting eligibility, Microsoft Teams voice integration and internet connectivity options depend on network conditions, premises availability, existing provider rules, third-party licensing and confirmed commercial specifications.',
          'Illustrative package configurations shown on our Services page are guides for initial discussion; confirmed scope, pricing and terms are provided via a tailored written quotation.',
        ],
      },
      {
        heading: 'Third-party products and trademarks',
        paragraphs: [
          'References to third-party platforms such as Microsoft Teams are descriptive of potential compatibility and integration discussions only. Lonkatech does not claim any unconfirmed partner tier or official endorsement.',
        ],
      },
    ],
  },
  'terms-of-use': {
    route: '/terms-of-use',
    eyebrow: 'Website Terms · South Africa',
    title: 'Terms of Use',
    summary:
      'Standard conditions governing access to and use of the Lonkatech website.',
    sections: [
      {
        heading: 'Acceptance of terms',
        paragraphs: [
          'By accessing or browsing this website, you agree to use it lawfully and solely for legitimate informational or business enquiry purposes relating to Lonkatech’s services.',
        ],
      },
      {
        heading: 'Permitted use',
        paragraphs: [
          'You may view, download and reference pages from this website for your organisation’s internal evaluation. You must not attempt to disrupt website operation, scrape automated bulk content or misrepresent Lonkatech branding.',
        ],
      },
      {
        heading: 'Enquiries and quotations',
        paragraphs: [
          'Submitting an enquiry or requesting a quotation via email or telephone initiates a preliminary discussion and does not establish a client contract until written commercial agreements are accepted by both parties.',
        ],
      },
      {
        heading: 'Governing law and updates',
        paragraphs: [
          `These website terms are governed by the laws of the Republic of South Africa. Lonkatech may update these pages from time to time ahead of formal public launch. For questions, contact ${SITE_CONFIG.emails.general} or visit us by appointment at ${SITE_CONFIG.officeAddress}.`,
        ],
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalDocumentType }) {
  const doc = LEGAL_DOCUMENTS[type];

  return (
    <>
      <SeoHead route={doc.route} />

      <section className="border-b border-[#E2E5E8] bg-[#F5F6F7] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#C80000]">{doc.eyebrow}</p>
            <h1 className="mt-3 text-[34px] sm:text-[44px] font-bold leading-[1.12] text-[#26292C]">
              {doc.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#55595E] leading-relaxed">
              {doc.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              {doc.sections.map((section) => (
                <article
                  key={section.heading}
                  className="rounded-[16px] border border-[#E2E5E8] bg-white p-6 sm:p-8"
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-[#26292C]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-base text-[#55595E] leading-relaxed">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-[16px] border border-[#E2E5E8] bg-[#F5F6F7] p-6">
                <h2 className="text-base font-bold text-[#26292C]">Legal documents</h2>
                <nav aria-label="Legal documents" className="mt-4 space-y-2">
                  {FOOTER_LEGAL_LINKS.map((item) => {
                    const isCurrent = item.to === doc.route;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                          isCurrent
                            ? 'bg-[#26292C] text-white'
                            : 'bg-white text-[#26292C] border border-[#E2E5E8] hover:border-[#C80000] hover:text-[#C80000]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="rounded-[16px] border border-[#E2E5E8] bg-white p-6">
                <h2 className="text-base font-bold text-[#26292C]">Need to speak with us?</h2>
                <p className="mt-2 text-sm text-[#55595E] leading-relaxed">
                  Reach our Doornfontein team by email or telephone for business enquiries.
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <a
                      href={SITE_CONFIG.telephoneHref}
                      className="font-semibold text-[#C80000] hover:underline"
                    >
                      {SITE_CONFIG.telephone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.general}`}
                      className="font-semibold text-[#C80000] hover:underline"
                    >
                      {SITE_CONFIG.emails.general}
                    </a>
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to="/contact#enquiry"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#C80000] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A30000]"
                  >
                    <span>Contact Lonkatech</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
