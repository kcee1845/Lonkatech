import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { PRIMARY_NAV, SITE_CONFIG } from '../config/site';
import { BrandWordmark } from './BrandWordmark';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const location = useLocation();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const servicesNav = PRIMARY_NAV.find((item) => item.children);

  useEffect(() => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    window.setTimeout(() => {
      mobileCloseRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key === 'Tab' && mobileDrawerRef.current) {
        const focusables = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      } else {
        menuButtonRef.current?.focus();
      }
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!servicesMenuOpen) return;

    const handleOutside = (event: MouseEvent) => {
      if (
        servicesContainerRef.current &&
        !servicesContainerRef.current.contains(event.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [servicesMenuOpen]);

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E0E5EC] bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(29,25,53,0.04)]">
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1240px] items-center justify-between gap-4 sm:gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & wordmark */}
        <Link
          to="/"
          className="inline-flex items-center py-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159EA8] shrink-0"
          aria-label="Lonkatech Home"
        >
          <BrandWordmark variant="onLight" showMark className="text-lg sm:text-xl" />
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {PRIMARY_NAV.map((item) => {
            if (item.children) {
              const isServicesActive = location.pathname === '/services';
              return (
                <div
                  key={item.to}
                  ref={servicesContainerRef}
                  className="relative flex items-center"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <div className="inline-flex items-center gap-1">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `relative py-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159EA8] rounded ${
                          isActive
                            ? 'text-[#08747D] font-semibold'
                            : 'text-[#202532] hover:text-[#08747D]'
                        }`
                      }
                    >
                      {item.label}
                      {isServicesActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-[#08747D]"
                        />
                      )}
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={servicesMenuOpen}
                      aria-haspopup="true"
                      aria-label="Toggle Services sections menu"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      className="inline-flex h-8 w-6 items-center justify-center rounded text-[#526071] hover:text-[#08747D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          servicesMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {servicesMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Services sections"
                      className="absolute left-1/2 top-full mt-2 w-72 -translate-x-1/2 rounded-2xl border border-[#E0E5EC] bg-white p-2 shadow-[0_16px_40px_rgba(29,25,53,0.12)]"
                    >
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => setServicesMenuOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F3F5F8] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#159EA8]"
                        >
                          <span className="block text-sm font-semibold text-[#1D1935]">
                            {sub.label}
                          </span>
                          <span className="block text-xs text-[#526071] mt-0.5">
                            {sub.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159EA8] rounded ${
                    isActive
                      ? 'text-[#08747D] font-semibold'
                      : 'text-[#202532] hover:text-[#08747D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0.5 h-0.5 rounded-full bg-[#08747D]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Telephone + Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.telephoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D1935] transition-colors hover:text-[#08747D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159EA8] rounded whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 text-[#08747D]" aria-hidden="true" />
            <span>{SITE_CONFIG.telephone}</span>
          </a>

          <Link
            to="/contact?department=sales#enquiry"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#08747D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap shrink-0"
          >
            Get a quote
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E0E5EC] text-[#1D1935] transition-colors hover:bg-[#F3F5F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1D1935]/55 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            ref={mobileDrawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-white p-6 shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E0E5EC] pb-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Lonkatech Home"
                  className="py-1"
                >
                  <BrandWordmark variant="onLight" showMark className="text-xl" />
                </Link>
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E0E5EC] text-[#1D1935] hover:bg-[#F3F5F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary navigation" className="mt-6 space-y-1">
                {PRIMARY_NAV.map((item) => (
                  <div key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#F3F5F8] text-[#08747D]'
                            : 'text-[#1D1935] hover:bg-[#F3F5F8]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    {item.children && servicesNav && (
                      <div className="mt-1 ml-4 space-y-1 border-l border-[#E0E5EC] pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-[40px] items-center rounded-lg px-3 py-1.5 text-sm font-medium text-[#526071] hover:bg-[#F3F5F8] hover:text-[#1D1935]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            <div className="mt-8 border-t border-[#E0E5EC] pt-6 space-y-3">
              <a
                href={SITE_CONFIG.telephoneHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#E0E5EC] bg-[#F3F5F8] px-6 py-2.5 text-base font-semibold text-[#1D1935] transition-colors hover:border-[#08747D] hover:text-[#08747D]"
              >
                <Phone className="h-4 w-4 text-[#08747D]" aria-hidden="true" />
                <span>{SITE_CONFIG.telephone}</span>
              </a>
              <Link
                to="/contact?department=sales#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#08747D] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
              >
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
