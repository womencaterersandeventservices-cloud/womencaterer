import { Phone, MessageCircle, MapPin, Facebook, Instagram } from 'lucide-react';
import {
  BUSINESS_INFO,
  MEDIA_ASSETS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = [
    { label: 'Home', href: '#top' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Food Gallery', href: '#gallery' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Event Experience', href: '#experience' },
    { label: 'Service Areas', href: '#areas' },
    { label: 'Enquire Now', href: '#enquiry' },
  ];

  return (
    <footer className="bg-burgundy-deep text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-sm bg-ivory p-2.5">
              <img
                src={MEDIA_ASSETS.logo}
                alt="Woman Caterers & Event Services"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">
              {BUSINESS_INFO.name}
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/80">
              A proudly women-led catering and event hospitality venture rooted in
              Lalpur, Ranchi — bringing authentic Bengali flavours, Indian feasts
              and heartfelt service to every celebration.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Woman Caterers & Event Services, I would like to discuss catering for my upcoming event.',
                  BUSINESS_INFO.bookingWhatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-gold-light"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Contact Us
            </h4>
            <div className="mt-4 space-y-3.5 text-sm text-ivory/85">
              <p className="font-medium text-ivory">
                Proprietor: {BUSINESS_INFO.proprietor}
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums transition-colors hover:text-gold-light"
                >
                  +91 {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={buildWhatsAppUrl(
                    'Hello Woman Caterers & Event Services, I would like to book catering in Ranchi.',
                    BUSINESS_INFO.bookingWhatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-gold-light"
                >
                  Booking WhatsApp: {BUSINESS_INFO.bookingWhatsappDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-light/80" />
                <a
                  href={buildWhatsAppUrl(
                    'Hello Woman Caterers & Event Services, I have a catering enquiry in Ranchi.',
                    BUSINESS_INFO.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-gold-light"
                >
                  WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Tagline & Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center md:flex-row md:text-left">
          <p className="font-display text-lg font-medium tracking-wide text-gold-light">
            Good Food. Beautiful Celebrations. Unforgettable Memories.
          </p>
          <p className="text-xs text-ivory/65">
            © {year} {BUSINESS_INFO.name}, Lalpur, Ranchi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
