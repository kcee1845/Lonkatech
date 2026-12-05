import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES_CONTENT } from '../data/content';

export interface HeroAction {
  label: string;
  to: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: HeroAction;
  secondaryCta?: HeroAction;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
}

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: HeroAction;
  secondaryCta?: HeroAction;
  primaryImageSrc?: string;
  primaryImageAlt?: string;
  primaryImagePosition?: string;
  extraSlides?: HeroSlide[];
}

const DEFAULT_SERVICE_SLIDES: HeroSlide[] = [
  {
    id: 'service-slide-voip',
    eyebrow: 'Services · Business VoIP',
    heading: SERVICES_CONTENT.solutions.items[0].title,
    subheading: SERVICES_CONTENT.solutions.items[0].description,
    primaryCta: {
      label: SERVICES_CONTENT.solutions.items[0].ctaLabel,
      to: `/contact?department=sales&service=${SERVICES_CONTENT.solutions.items[0].ctaServiceParam}#enquiry`,
    },
    secondaryCta: {
      label: 'View VoIP details',
      to: `/services#${SERVICES_CONTENT.solutions.items[0].anchorId}`,
    },
    imageSrc: '/assets/images/hero-voip.jpg',
    imageAlt: 'Hand dialling a modern business VoIP desk phone next to a keyboard and mouse',
    imagePosition: 'object-center',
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
];

const AUTO_ADVANCE_MS = 5000;

export function PageHero({
  eyebrow,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
  primaryImageSrc = '/assets/images/hero-collaboration.jpg',
  primaryImageAlt = 'Two business professionals collaborating with a laptop and tablet in a bright modern office',
  primaryImagePosition = 'object-[center_20%]',
  extraSlides,
}: PageHeroProps) {
  const slides: HeroSlide[] = [
    {
      id: 'primary-slide',
      eyebrow,
      heading,
      subheading,
      primaryCta,
      secondaryCta,
      imageSrc: primaryImageSrc,
      imageAlt: primaryImageAlt,
      imagePosition: primaryImagePosition,
    },
    ...(extraSlides ?? DEFAULT_SERVICE_SLIDES).slice(0, 2),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Reset to slide 0 when route heading changes
  useEffect(() => {
    setActiveIndex(0);
  }, [heading]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const renderAction = (action: HeroAction, isPrimary: boolean) => {
    const className = isPrimary
      ? 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#08747D] px-7 py-3 text-base font-semibold text-white shadow-[0_8px_20px_rgba(8,116,125,0.2)] transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap shrink-0'
      : 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1D1935] bg-white px-7 py-3 text-base font-semibold text-[#1D1935] transition-colors hover:bg-[#1D1935] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap shrink-0';

    if (action.to.startsWith('#')) {
      return (
        <a href={action.to} className={className}>
          <span>{action.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      );
    }

    return (
      <Link to={action.to} className={className}>
        <span>{action.label}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  };

  return (
    <section
      className="relative overflow-hidden border-b border-[#E0E5EC] bg-[#F3F5F8] lg:min-h-[520px] flex items-center"
      aria-roledescription="carousel"
      aria-label="Featured Lonkatech highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Desktop right-aligned crisp high-resolution photographs with 0.3s transition & sharp left-edge blend */}
      <div
        className="hidden lg:block absolute inset-y-0 left-[42%] right-0 overflow-hidden"
        aria-hidden="true"
      >
        {slides.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <img
              key={slide.id}
              src={slide.imageSrc}
              alt=""
              width={1600}
              height={1067}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover ${
                slide.imagePosition ?? 'object-center'
              } transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform] ${
                active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02] pointer-events-none'
              }`}
            />
          );
        })}

        {/* Tight, sharp feather blend strictly at the left seam (0% to 22% of right panel), keeping all subjects crisp */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-[22%]"
          style={{
            background:
              'linear-gradient(90deg, #F3F5F8 0%, rgba(243,245,248,0.92) 24%, rgba(243,245,248,0.42) 60%, rgba(243,245,248,0) 100%)',
          }}
        />
      </div>

      {/* Left solid canvas guarantee behind hero copy */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[42.2%] bg-[#F3F5F8]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[520px] xl:max-w-[560px]">
          <div
            key={currentSlide.id}
            className="animate-[heroSlideIn_0.3s_ease-out]"
          >
            <p className="text-sm font-semibold text-[#08747D]">{currentSlide.eyebrow}</p>
            <h1 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.1] text-[#1D1935]">
              {currentSlide.heading}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526071] leading-relaxed">
              {currentSlide.subheading}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              {renderAction(currentSlide.primaryCta, true)}
              {currentSlide.secondaryCta && renderAction(currentSlide.secondaryCta, false)}
            </div>
          </div>

          {/* Slide switcher controls (0.3s transition per slide) */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4DCE5] bg-white text-[#1D1935] transition-colors hover:border-[#08747D] hover:text-[#08747D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4DCE5] bg-white text-[#1D1935] transition-colors hover:border-[#08747D] hover:text-[#08747D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.heading}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] ${
                      isSelected ? 'w-8 bg-[#08747D]' : 'w-2.5 bg-[#C7D1DC] hover:bg-[#93A3B5]'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-xs font-semibold tracking-wide text-[#526071] tabular-nums">
              0{activeIndex + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        {/* Mobile & tablet matched-aspect high-resolution photograph frame */}
        <div className="mt-9 lg:hidden relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-[#E0E5EC] bg-white">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <img
                key={`${slide.id}-mobile`}
                src={slide.imageSrc}
                alt={active ? slide.imageAlt : ''}
                aria-hidden={active ? undefined : true}
                width={1600}
                height={1067}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover ${
                  slide.imagePosition ?? 'object-center'
                } transition-[opacity,transform] duration-300 ease-out ${
                  active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02] pointer-events-none'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
