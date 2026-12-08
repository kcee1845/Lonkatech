import { ABOUT_CONTENT } from '../data/content';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

export function AboutPage() {
  return (
    <>
      <SeoHead route="/about" />

      <PageHero
        eyebrow="About Lonkatech · Doornfontein, Johannesburg"
        heading={ABOUT_CONTENT.hero.heading}
        subheading={ABOUT_CONTENT.hero.subheading}
        primaryCta={{ label: 'Explore our services', to: '/services' }}
        secondaryCta={{ label: 'Talk to our team', to: '/contact?department=sales#enquiry' }}
      />

      {/* Section 2 — Who we are (text left, matched 4:3 image right) */}
      <section
        className="py-14 sm:py-20 lg:py-24"
        aria-labelledby="who-we-are-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#C80000]">Who we are</p>
              <h2
                id="who-we-are-heading"
                className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#26292C]"
              >
                {ABOUT_CONTENT.whoWeAre.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-[17px] text-[#55595E] leading-relaxed">
                {ABOUT_CONTENT.whoWeAre.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E2E5E8] bg-[#F5F6F7]">
                <img
                  src="/assets/images/about-who-we-are.jpg"
                  alt="Colleagues working together with laptops and documents in a sunlit modern office"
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
      </section>

      {/* Section 3 — Our culture (matched 4:3 image left, text right) */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="our-culture-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E2E5E8] bg-[#F5F6F7]">
                <img
                  src="/assets/images/about-culture.jpg"
                  alt="Office specialists wearing communication headsets collaborating at workstation monitors"
                  width={854}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-sm font-semibold text-[#C80000]">Our culture</p>
              <h2
                id="our-culture-heading"
                className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#26292C]"
              >
                {ABOUT_CONTENT.culture.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-[17px] text-[#55595E] leading-relaxed">
                {ABOUT_CONTENT.culture.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Our purpose (text left, matched 4:3 image right) */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="our-purpose-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#C80000]">Our purpose</p>
              <h2
                id="our-purpose-heading"
                className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#26292C]"
              >
                {ABOUT_CONTENT.purpose.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-[17px] text-[#55595E] leading-relaxed">
                {ABOUT_CONTENT.purpose.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E2E5E8] bg-[#F5F6F7]">
                <img
                  src="/assets/images/about-purpose.jpg"
                  alt="Smiling business communications specialist wearing a wired headset with microphone"
                  width={854}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Our values with numbered editorial horizontal rules */}
      <section className="bg-[#F5F6F7] py-14 sm:py-20 lg:py-24" aria-labelledby="our-values-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#C80000]">Our values</p>
            <h2
              id="our-values-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-bold text-[#26292C]"
            >
              {ABOUT_CONTENT.values.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {ABOUT_CONTENT.values.items.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex items-center gap-2.5 pt-1.5 shrink-0">
                    <span className="text-sm font-bold text-[#C80000] tabular-nums">
                      {num}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-[#CFD3D8]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#26292C] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] text-[#55595E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 — FAQ */}
      <FaqAccordion items={ABOUT_CONTENT.faqs} />

      {/* Section 7 — CTA */}
      <ConversionBanner
        heading={ABOUT_CONTENT.cta.heading}
        subheading={ABOUT_CONTENT.cta.subheading}
      />
    </>
  );
}
