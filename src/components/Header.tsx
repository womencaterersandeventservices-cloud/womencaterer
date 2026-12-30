import { useState, useEffect } from 'react';
import { Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, MEDIA_ASSETS, buildWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Areas', href: '#areas' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWhatsAppUrl = buildWhatsAppUrl(
    'Hello Women Caterers & Event Services, I would like to book catering for an upcoming event in Ranchi.',
    BUSINESS_INFO.bookingWhatsappNumber
  );

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        scrolled
          ? 'bg-ivory/96 backdrop-blur-md shadow-md border-b border-gold-rule/80'
          : 'bg-ivory border-b border-gold-rule/60'
      }`}
    >
      {/* Subtle luxury top accent line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-burgundy via-gold to-burgundy"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:h-[74px] sm:px-6 lg:px-10">
        {/* Zone 1: Official Logo + Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
          aria-label={BUSINESS_INFO.name}
        >
          <img
            src={MEDIA_ASSETS.logo}
            alt="Women Caterers & Event Services logo"
            referrerPolicy="no-referrer"
            className="h-11 w-auto object-contain mix-blend-multiply sm:h-12"
          />
          <span className="font-display text-xl font-bold tracking-tight text-burgundy whitespace-nowrap shrink-0 sm:text-2xl">
            {BUSINESS_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Page Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-ink transition-colors duration-150 hover:text-burgundy whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-200 hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram + WhatsApp Booking Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={BUSINESS_INFO.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Women Caterers & Event Services on Instagram"
            title="Instagram @womencaterersandeventservices"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold-rule/90 text-burgundy transition-colors duration-150 hover:border-burgundy hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors duration-150 hover:bg-forest-soft whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold tabular-nums sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
            <span>WhatsApp · {BUSINESS_INFO.bookingWhatsappDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold-rule/80 text-burgundy transition-colors hover:bg-cream lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-gold-rule/60 bg-ivory px-5 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col divide-y divide-gold-rule/40">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-ink transition-colors hover:text-burgundy"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reel"
              onClick={handleNavClick}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-ink transition-colors hover:text-burgundy"
            >
              Event Video
            </a>
            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex min-h-[44px] items-center gap-2 py-2.5 text-base font-medium text-burgundy transition-colors hover:text-terracotta"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Instagram {BUSINESS_INFO.social.instagramHandle}
            </a>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={headerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ivory tabular-nums"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
              WhatsApp · {BUSINESS_INFO.bookingWhatsappDisplay}
            </a>
            <a
              href="#enquiry"
              onClick={handleNavClick}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-burgundy px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
            >
              Plan Your Event
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
