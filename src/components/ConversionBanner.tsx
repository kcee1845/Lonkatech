import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroBackdrop } from './HeroBackdrop';

interface ConversionBannerProps {
  heading: string;
  subheading: string;
}

export function ConversionBanner({ heading, subheading }: ConversionBannerProps) {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[22px] bg-[#26292C] px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
          <HeroBackdrop />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-[28px] sm:text-[36px] font-bold leading-tight text-white">
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              {subheading}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/contact?department=sales#enquiry"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C80000] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#DC0000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] whitespace-nowrap shrink-0"
              >
                <span>Talk to sales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-white/30 bg-[#383B3F] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B6B] whitespace-nowrap shrink-0"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
