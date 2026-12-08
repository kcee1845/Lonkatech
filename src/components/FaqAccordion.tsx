import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/content';

interface FaqAccordionProps {
  heading?: string;
  items: FaqItem[];
}

export function FaqAccordion({ heading = 'Frequently asked questions', items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="faq-section-heading">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2
            id="faq-section-heading"
            className="text-[26px] sm:text-[34px] font-bold text-[#26292C] text-center"
          >
            {heading}
          </h2>

          <div className="mt-8 sm:mt-10 divide-y divide-[#E2E5E8] rounded-[16px] border border-[#E2E5E8] bg-white">
            {items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left text-base sm:text-[17px] font-semibold text-[#26292C] transition-colors hover:bg-[#F5F6F7]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#DC0000]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C80000] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 text-base text-[#55595E] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
