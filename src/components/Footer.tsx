import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_SOLUTION_LINKS,
  SITE_CONFIG,
} from '../config/site';
import { BrandWordmark } from './BrandWordmark';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 sm:mt-24 rounded-t-[24px] sm:rounded-t-[32px] bg-[#26292C] text-white">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        {/* Top brand & CTA bar */}
        <div className="flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              to="/"
              aria-label="Lonkatech Home"
              className="inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B6B]"
            >
              <BrandWordmark variant="onDark" className="text-2xl" />
            </Link>
            <p className="mt-3 text-base text-white/80">{SITE_CONFIG.tagline}</p>
          </div>

          <Link
            to="/contact?department=sales#enquiry"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-full bg-[#C80000] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DC0000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] whitespace-nowrap shrink-0 md:self-auto"
          >
            <span>Talk to our team</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Grouped link columns */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-normal text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 transition-colors hover:text-[#FF6B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-normal text-white">Solutions</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_SOLUTION_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 transition-colors hover:text-[#FF6B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-6">
            <h2 className="text-sm font-semibold tracking-normal text-white">
              Contact &amp; office
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-3 text-sm text-white/75">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <p>{SITE_CONFIG.officeAddress}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.telephoneHref}
                    className="font-semibold text-white hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.telephone}
                  </a>
                </div>
                <p className="text-xs text-white/60">
                  Please contact us before visiting to arrange a suitable time.
                </p>
              </div>

              <ul className="space-y-2 text-sm text-white/75">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.emails.general}`}
                    className="hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.emails.general}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.emails.sales}`}
                    className="hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.emails.sales}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.emails.support}`}
                    className="hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.emails.support}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.emails.accounts}`}
                    className="hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.emails.accounts}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.emails.partners}`}
                    className="hover:text-[#FF6B6B] transition-colors"
                  >
                    {SITE_CONFIG.emails.partners}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Provisional privacy notice, copyright & legal links */}
        <div className="border-t border-white/15 pt-8 space-y-5">
          <p className="text-xs leading-relaxed text-white/70 max-w-4xl">
            <strong className="font-semibold text-white/90">Provisional enquiry privacy notice:</strong>{' '}
            {SITE_CONFIG.provisionalPrivacyNotice}
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/65">
              &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <nav aria-label="Legal links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs font-medium text-white/80 transition-colors hover:text-[#FF6B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] rounded"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
