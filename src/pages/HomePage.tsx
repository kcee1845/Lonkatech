import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Cloud,
  Coffee,
  Laptop,
  PhoneCall,
  Store,
  TrendingUp,
  Users,
  Wifi,
} from 'lucide-react';
import { HOME_CONTENT } from '../data/content';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

const SOLUTION_ICONS = {
  phone: PhoneCall,
  cloud: Cloud,
  users: Users,
  wifi: Wifi,
};

const BUSINESS_ICONS = {
  store: Store,
  briefcase: Briefcase,
  coffee: Coffee,
  laptop: Laptop,
  trending: TrendingUp,
  building: Building2,
};

export function HomePage() {
  return (
    <>
      <SeoHead route="/" />

      <PageHero
        eyebrow={HOME_CONTENT.hero.eyebrow}
        heading={HOME_CONTENT.hero.heading}
        subheading={HOME_CONTENT.hero.subheading}
        primaryCta={HOME_CONTENT.hero.primaryCta}
        secondaryCta={HOME_CONTENT.hero.secondaryCta}
      />

      {/* Section 2 — Solutions grid with centered circular icon badges */}
      <section className="py-14 sm:py-20 lg:py-24" aria-labelledby="solutions-grid-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Our solutions</p>
            <h2
              id="solutions-grid-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
            >
              {HOME_CONTENT.solutions.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-[#526071]">
              {HOME_CONTENT.solutions.subheading}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CONTENT.solutions.cards.map((card) => {
              const Icon = SOLUTION_ICONS[card.icon];
              return (
                <Link
                  key={card.id}
                  to={card.to}
                  className="group flex flex-col items-center justify-between rounded-[16px] border border-[#E0E5EC] bg-white px-6 py-8 text-center shadow-[0_6px_20px_rgba(29,25,53,0.03)] transition-all duration-150 hover:border-[#159EA8] hover:shadow-[0_14px_34px_rgba(29,25,53,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
                >
                  <div className="flex flex-col items-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#08747D] text-white shadow-[0_10px_22px_rgba(8,116,125,0.22)] transition-transform duration-150 group-hover:scale-105">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#1D1935]">{card.title}</h3>
                    <p className="mt-2.5 text-[15px] text-[#526071] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#08747D]">
                    <span>Explore solution</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#08747D] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
            >
              <span>See all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3 — Benefits with reference-inspired editorial numbered rules on #F3F5F8 */}
      <section
        className="bg-[#F3F5F8] py-14 sm:py-20 lg:py-24"
        aria-labelledby="benefits-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Why Lonkatech</p>
            <h2
              id="benefits-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
            >
              {HOME_CONTENT.benefits.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {HOME_CONTENT.benefits.items.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div key={item.title} className="flex flex-col">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center gap-2.5 pt-1.5 shrink-0">
                      <span className="text-sm font-bold text-[#08747D] tabular-nums">
                        {num}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-[#C7D1DC]"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1D1935] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#526071] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 — Why Lonkatech (two-column split with matched 4:3 visual container) */}
      <section className="py-14 sm:py-20 lg:py-24" aria-labelledby="why-lonkatech-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E0E5EC] bg-[#F3F5F8]">
                <img
                  src="/assets/images/home-connections.jpg"
                  alt="Business professionals collaborating around a conference table with laptops"
                  width={854}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2
                id="why-lonkatech-heading"
                className="text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
              >
                {HOME_CONTENT.whyLonkatech.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-[17px] text-[#526071] leading-relaxed">
                {HOME_CONTENT.whyLonkatech.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={HOME_CONTENT.whyLonkatech.cta.to}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1D1935] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#292440] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                >
                  <span>{HOME_CONTENT.whyLonkatech.cta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact?department=sales#enquiry"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#E0E5EC] px-6 py-2.5 text-sm font-semibold text-[#1D1935] transition-colors hover:border-[#08747D] hover:text-[#08747D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Business types (01–06 structured editorial grid on #F3F5F8) */}
      <section
        className="bg-[#F3F5F8] py-14 sm:py-20 lg:py-24"
        aria-labelledby="business-types-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Built for South African organisations</p>
            <h2
              id="business-types-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935] lg:whitespace-nowrap"
            >
              {HOME_CONTENT.businessTypes.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-[#526071]">
              {HOME_CONTENT.businessTypes.subheading}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_CONTENT.businessTypes.items.map((item, idx) => {
              const Icon = BUSINESS_ICONS[item.icon];
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={item.id}
                  className="rounded-[16px] border border-[#E0E5EC] bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#08747D] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-[#526071] tabular-nums">
                      {num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#1D1935]">{item.title}</h3>
                  <p className="mt-2 text-[15px] text-[#526071] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 — FAQ accordion */}
      <FaqAccordion items={HOME_CONTENT.faqs} />

      {/* Section 7 — CTA */}
      <ConversionBanner
        heading={HOME_CONTENT.cta.heading}
        subheading={HOME_CONTENT.cta.subheading}
      />
    </>
  );
}
