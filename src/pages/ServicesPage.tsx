import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Layers,
  Laptop,
  PhoneCall,
  SlidersHorizontal,
  TrendingUp,
  Users,
} from 'lucide-react';
import { SERVICES_CONTENT } from '../data/content';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { HeroBackdrop } from '../components/HeroBackdrop';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

const BENEFIT_ICONS = [PhoneCall, Laptop, TrendingUp, SlidersHorizontal];
const PACKAGE_ICONS = [Layers, Users, Building2];

const SERVICE_PHOTOS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  voip: {
    src: '/assets/images/service-voip.jpg',
    alt: 'Hand dialling a modern VoIP desk phone next to a keyboard and mouse',
    width: 854,
    height: 640,
  },
  'cloud-pbx': {
    src: '/assets/images/service-cloud-pbx.jpg',
    alt: 'Modern cloud server rack infrastructure with green indicator lights',
    width: 852,
    height: 639,
  },
  'teams-voice': {
    src: '/assets/images/service-teams-voice.jpg',
    alt: 'Office team in a meeting room collaborating via video and voice conference',
    width: 854,
    height: 640,
  },
  connectivity: {
    src: '/assets/images/service-connectivity.jpg',
    alt: 'Fibre-optic network patch cables connected into a high-density optical panel',
    width: 852,
    height: 639,
  },
};

function ServicePhoto({ id }: { id: string }) {
  const photo = SERVICE_PHOTOS[id];
  if (!photo) return null;
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover object-center"
    />
  );
}

export function ServicesPage() {
  return (
    <>
      <SeoHead route="/services" />

      <PageHero
        eyebrow="Services · South Africa"
        heading={SERVICES_CONTENT.hero.heading}
        subheading={SERVICES_CONTENT.hero.subheading}
        primaryCta={SERVICES_CONTENT.hero.primaryCta}
        secondaryCta={SERVICES_CONTENT.hero.secondaryCta}
        primaryImageSrc="/assets/images/hero-voip.jpg"
        primaryImageAlt="Hand dialling a modern business VoIP desk phone next to a keyboard and mouse"
        primaryImagePosition="object-center"
        extraSlides={[
          {
            id: 'service-slide-cloud-pbx',
            eyebrow: 'Services · Cloud PBX',
            heading: SERVICES_CONTENT.solutions.items[1].title,
            subheading: SERVICES_CONTENT.solutions.items[1].description,
            primaryCta: {
              label: SERVICES_CONTENT.solutions.items[1].ctaLabel,
              to: `/contact?department=sales&service=${SERVICES_CONTENT.solutions.items[1].ctaServiceParam}#enquiry`,
            },
            secondaryCta: {
              label: 'Explore Cloud PBX',
              to: `/services#${SERVICES_CONTENT.solutions.items[1].anchorId}`,
            },
            imageSrc: '/assets/images/hero-collaboration.jpg',
            imageAlt: 'Two business professionals collaborating with a laptop and tablet in a bright modern office',
            imagePosition: 'object-[center_20%]',
          },
          {
            id: 'service-slide-teams',
            eyebrow: 'Services · Microsoft Teams voice',
            heading: SERVICES_CONTENT.solutions.items[2].title,
            subheading: SERVICES_CONTENT.solutions.items[2].description,
            primaryCta: {
              label: SERVICES_CONTENT.solutions.items[2].ctaLabel,
              to: `/contact?department=sales&service=${SERVICES_CONTENT.solutions.items[2].ctaServiceParam}#enquiry`,
            },
            secondaryCta: {
              label: 'Explore Teams voice',
              to: `/services#${SERVICES_CONTENT.solutions.items[2].anchorId}`,
            },
            imageSrc: '/assets/images/hero-teams-voice.jpg',
            imageAlt: 'Business team collaborating around a meeting table on a video and voice conference call',
            imagePosition: 'object-[center_35%]',
          },
        ]}
      />

      {/* Section 2 — Benefits with centered circular icon badges */}
      <section className="py-14 sm:py-20 lg:py-24" aria-labelledby="voip-benefits-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Key advantages</p>
            <h2
              id="voip-benefits-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
            >
              {SERVICES_CONTENT.benefits.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-[#526071]">
              {SERVICES_CONTENT.benefits.subheading}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_CONTENT.benefits.items.map((item, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center rounded-[16px] border border-[#E0E5EC] bg-white px-6 py-8 text-center"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#08747D] text-white shadow-[0_8px_20px_rgba(8,116,125,0.2)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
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

      {/* Section 3 — Core solutions (#solutions) with matched 4:3 image containers */}
      <section
        id="solutions"
        className="bg-[#F3F5F8] py-14 sm:py-20 lg:py-24"
        aria-labelledby="core-solutions-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Core communications</p>
            <h2
              id="core-solutions-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
            >
              {SERVICES_CONTENT.solutions.heading}
            </h2>
          </div>

          <div className="mt-12 sm:mt-16 space-y-12 sm:space-y-16">
            {SERVICES_CONTENT.solutions.items.map((service, index) => {
              const imageFirst = index % 2 === 1;
              const num = String(index + 1).padStart(2, '0');
              return (
                <article
                  key={service.id}
                  id={service.anchorId}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14 rounded-[20px] border border-[#E0E5EC] bg-white p-6 sm:p-10"
                >
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'order-1 lg:order-2' : 'order-1 lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#08747D] tabular-nums">
                      <span>{num}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-[#C7D1DC]" />
                    </div>
                    <h3 className="mt-3 text-[24px] sm:text-[28px] font-bold text-[#1D1935]">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base sm:text-[17px] text-[#526071] leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-7">
                      <Link
                        to={`/contact?department=sales&service=${service.ctaServiceParam}#enquiry`}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#08747D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'order-2 lg:order-1' : 'order-2 lg:order-2'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-[#E0E5EC] bg-[#F3F5F8]">
                      <ServicePhoto id={service.id} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 — Features */}
      <section className="py-14 sm:py-20 lg:py-24" aria-labelledby="calling-features-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold text-[#08747D]">Capabilities</p>
              <h2
                id="calling-features-heading"
                className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
              >
                {SERVICES_CONTENT.features.heading}
              </h2>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SERVICES_CONTENT.features.items.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3.5 rounded-[14px] border border-[#E0E5EC] bg-white px-5 py-4 text-base font-medium text-[#1D1935]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#08747D] text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-center text-sm text-[#526071] leading-relaxed">
              {SERVICES_CONTENT.features.note}
            </p>
          </div>
        </div>
      </section>

      {/* Section 5 — Packages */}
      <section
        className="bg-[#F3F5F8] py-14 sm:py-20 lg:py-24"
        aria-labelledby="packages-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#08747D]">Illustrative options</p>
            <h2
              id="packages-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#1D1935]"
            >
              {SERVICES_CONTENT.packages.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#526071]">
              {SERVICES_CONTENT.packages.subheading}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICES_CONTENT.packages.items.map((pkg, idx) => {
              const Icon = PACKAGE_ICONS[idx % PACKAGE_ICONS.length];
              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-[18px] border border-[#E0E5EC] bg-white p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-col items-center text-center">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#08747D] text-white shadow-[0_8px_20px_rgba(8,116,125,0.2)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-sm font-medium text-[#08747D]">{pkg.audience}</p>
                      <h3 className="mt-1 text-2xl font-bold text-[#1D1935]">{pkg.name}</h3>
                    </div>

                    <ul className="mt-6 space-y-3 border-t border-[#E0E5EC] pt-6">
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] text-[#202532]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#08747D]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <Link
                      to={`/contact?department=sales&package=${pkg.id}#enquiry`}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#08747D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                    >
                      <span>Request a quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 — Devices (#devices) with matched 4:3 visual container */}
      <section id="devices" className="pt-14 sm:pt-20 lg:pt-24" aria-labelledby="devices-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[22px] bg-[#1D1935] p-6 sm:p-10 lg:p-14 text-white">
            <HeroBackdrop />
            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#7FE0E7]">Hardware &amp; softphones</p>
                <h2
                  id="devices-heading"
                  className="mt-2 text-[28px] sm:text-[36px] font-bold text-white"
                >
                  {SERVICES_CONTENT.devices.heading}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                  {SERVICES_CONTENT.devices.description}
                </p>
                <div className="mt-8">
                  <Link
                    to={SERVICES_CONTENT.devices.ctaTo}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#08747D] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0A8A95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CD2DC] whitespace-nowrap"
                  >
                    <span>{SERVICES_CONTENT.devices.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-white/15 bg-[#292440]">
                  <img
                    src="/assets/images/service-devices.jpg"
                    alt="Matte black business desk telephone positioned on a clean wooden office desk"
                    width={854}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — FAQ */}
      <FaqAccordion items={SERVICES_CONTENT.faqs} />

      {/* Section 8 — CTA */}
      <ConversionBanner
        heading={SERVICES_CONTENT.cta.heading}
        subheading={SERVICES_CONTENT.cta.subheading}
      />
    </>
  );
}
