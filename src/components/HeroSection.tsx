import { ArrowRight, Instagram, MessageCircle, Play } from 'lucide-react';
import {
  BUSINESS_INFO,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const bookingWhatsAppUrl = buildWhatsAppUrl(
    'Hello Woman Caterers & Event Services, I would like to book catering for an upcoming celebration in Ranchi.',
    BUSINESS_INFO.bookingWhatsappNumber
  );

  return (
    <section
      id="top"
      aria-label="Woman Caterers & Event Services hero banner"
      className="relative flex min-h-[82vh] w-full items-end overflow-hidden bg-burgundy-deep lg:min-h-[86vh] lg:items-center"
    >
      {/* Full-bleed authentic Indian women-led catering photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={MEDIA_ASSETS.heroWomenCatering}
          alt="Woman Caterers & Event Services team presenting a grand traditional Indian wedding buffet counter in Ranchi"
          loading="eager"
          fallbackTitle={BUSINESS_INFO.name}
          className="hero-zoom h-full w-full object-cover object-center sm:object-[center_22%]"
        />
        {/* High-contrast editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#210406]/95 via-[#210406]/72 to-[#210406]/36 lg:bg-gradient-to-r lg:from-[#210406]/95 lg:via-[#210406]/76 lg:to-[#210406]/24"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
            Proudly Women-Led · Passionately Crafted · Made to Celebrate
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ivory sm:text-5xl lg:text-[4.25rem]">
            Celebrations Deserve Great Food.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/92 sm:text-lg">
            Bringing authentic flavours, beautiful experiences and exceptional
            catering to every celebration across Ranchi.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={bookingWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-burgundy-deep transition-colors duration-150 hover:bg-gold-light whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory tabular-nums"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Booking · {BUSINESS_INFO.bookingWhatsappDisplay}
            </a>

            <a
              href="#enquiry"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-ivory/60 bg-ivory/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory backdrop-blur-sm transition-colors duration-150 hover:border-ivory hover:bg-ivory/20 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
            >
              Plan Your Event
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#reel"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light underline decoration-gold-light/50 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              Watch Event Video
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ivory/20 pt-5 text-xs tracking-wide text-ivory/85 sm:text-sm">
            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-gold-light transition-colors hover:text-ivory"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.social.instagramHandle}</span>
            </a>
            <span aria-hidden="true" className="text-gold-light/70">·</span>
            <span>Lalpur, Ranchi, Jharkhand</span>
            <span aria-hidden="true" className="text-gold-light/70">·</span>
            <span>Bengali, Veg &amp; Non-Veg Specialists</span>
          </div>
        </div>
      </div>
    </section>
  );
}
