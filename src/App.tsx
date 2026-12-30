import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarHeart,
  ClipboardList,
  Clock,
  ExternalLink,
  Flame,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  EXPERIENCE_STEPS,
  MEDIA_ASSETS,
  RANCHI_SERVICE_AREAS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
} from './data/siteData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VideoSliderSection } from './components/VideoSliderSection';
import { GallerySection } from './components/GallerySection';
import { EnquiryForm, EnquiryPrefill } from './components/EnquiryForm';
import { Footer } from './components/Footer';
import { SafeImage } from './components/SafeImage';

type ServiceFilter = 'all' | 'celebrations' | 'cuisine';

function renderWhyIcon(iconKey: (typeof WHY_CHOOSE_ITEMS)[number]['iconKey']) {
  const props = { className: 'h-5 w-5 text-gold-light', strokeWidth: 1.6 };
  switch (iconKey) {
    case 'users':
      return <Users {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'utensils':
      return <UtensilsCrossed {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'calendar':
      return <CalendarHeart {...props} />;
    case 'clipboard':
      return <ClipboardList {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'mapPin':
      return <MapPin {...props} />;
  }
}

export default function App() {
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const visibleServices =
    serviceFilter === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === serviceFilter);

  const scrollToEnquiry = (nextPrefill: { eventType?: string; location?: string }) => {
    setPrefill({ ...nextPrefill, timestamp: Date.now() });
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeStep = EXPERIENCE_STEPS[activeStepIdx];

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header />

      <main>
        {/* 1. Full-Viewport Hero Banner */}
        <HeroSection />

        {/* 1b. Dedicated Event Video & Showcase Slider Panel */}
        <VideoSliderSection />

        {/* 2. About Us – Women-Led Entrepreneurship */}
        <section id="about" className="bg-ivory py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            {/* Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative h-full overflow-hidden rounded-sm border border-gold-rule/60 bg-cream">
                <SafeImage
                  src={MEDIA_ASSETS.aboutBengaliChefs}
                  alt="Chumki Das and the women-led catering team garnishing a brass platter of traditional Bengali dishes in Lalpur, Ranchi"
                  fallbackTitle="Women-Led Kitchen Team"
                  className="aspect-[4/3] h-full w-full object-cover object-top lg:aspect-auto"
                />
              </div>
            </div>

            {/* Brand Narrative */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                About Us · {BUSINESS_INFO.locationShort}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-burgundy sm:text-4xl lg:text-[2.85rem]">
                A Woman&apos;s Passion. A Team&apos;s Dedication. Every
                Celebration&apos;s Perfect Taste.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Women Caterers &amp; Event Services believes that great food
                  brings people together. We specialise in creating memorable
                  culinary experiences for weddings, family gatherings,
                  celebrations and special occasions.
                </p>
                <p>
                  Led by a woman entrepreneur, our business is built around
                  passion, hospitality, quality food and attention to detail.
                </p>
                <p>
                  From authentic Bengali delicacies to delicious vegetarian and
                  non-vegetarian menus, we bring flavour and warmth to every
                  occasion.
                </p>
              </div>

              {/* Quiet Editorial Leadership Strip */}
              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-gold-rule/80 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    Proprietor
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-burgundy">
                    {BUSINESS_INFO.proprietor}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    Kitchen Base
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-burgundy">
                    Lalpur, Ranchi
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    Signature
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-burgundy">
                    Bengali &amp; Indian
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#enquiry"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-burgundy-soft"
                >
                  Speak With Our Team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 px-2 py-2 text-sm font-semibold text-burgundy underline decoration-gold underline-offset-4 transition-colors hover:text-burgundy-soft tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Heritage Ribbon */}
        <div
          aria-hidden="true"
          className="border-y border-gold-rule/70 bg-cream py-4 text-center text-xs font-medium tracking-[0.22em] text-burgundy/85 uppercase"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5">
            <span>Wedding Feasts</span>
            <span className="text-gold">·</span>
            <span>Bengali Specialities</span>
            <span className="text-gold">·</span>
            <span>Pure Vegetarian</span>
            <span className="text-gold">·</span>
            <span>Royal Non-Veg</span>
            <span className="text-gold">·</span>
            <span>Family &amp; Corporate Events</span>
          </div>
        </div>

        {/* 3. Our Catering & Event Services (01–09) */}
        <section id="services" className="bg-ivory py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-gold-rule/70 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  What We Cater
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-burgundy sm:text-4xl lg:text-5xl">
                  Our Catering &amp; Event Services
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Complete culinary solutions tailored for intimate family
                  gatherings, Bengali feasts and grand weddings across Ranchi.
                </p>
              </div>

              {/* Service Filter Segmented Controls */}
              <div
                role="tablist"
                aria-label="Filter catering services"
                className="flex items-center gap-1 rounded-sm border border-gold-rule bg-cream p-1 self-start"
              >
                {[
                  { id: 'all', label: 'All Services (9)' },
                  { id: 'celebrations', label: 'Celebrations' },
                  { id: 'cuisine', label: 'Cuisine Menus' },
                ].map((tab) => {
                  const active = serviceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setServiceFilter(tab.id as ServiceFilter)}
                      className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                        active
                          ? 'bg-burgundy text-ivory'
                          : 'text-ink-muted hover:text-burgundy'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Services Editorial Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleServices.map((service) => {
                const hasPhoto = Boolean(service.image);
                const isDarkCard =
                  !hasPhoto &&
                  (service.accentTone === 'forest' ||
                    service.accentTone === 'burgundy');

                if (hasPhoto && service.image) {
                  return (
                    <article
                      key={service.id}
                      className="group flex flex-col overflow-hidden rounded-sm border border-gold-rule/70 bg-ivory transition-shadow duration-200 hover:shadow-md md:col-span-2 lg:col-span-1"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          fallbackTitle={service.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs font-semibold tracking-[0.18em] text-gold tabular-nums">
                          {service.number}. {service.category === 'cuisine' ? 'Signature Menu' : 'Event Service'}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-burgundy">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {service.description}
                        </p>
                        <p className="mt-4 border-t border-gold-rule/50 pt-3 text-xs text-ink-muted">
                          {service.highlights}
                        </p>
                        <div className="mt-auto pt-5">
                          <button
                            type="button"
                            onClick={() =>
                              scrollToEnquiry({ eventType: service.title })
                            }
                            className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-burgundy transition-colors hover:text-terracotta"
                          >
                            Enquire Now
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                const surfaceClasses =
                  service.accentTone === 'forest'
                    ? 'bg-forest text-ivory border-forest'
                    : service.accentTone === 'terracotta'
                    ? 'bg-cream text-ink border-gold-rule'
                    : 'bg-cream/65 text-ink border-gold-rule';

                return (
                  <article
                    key={service.id}
                    className={`flex flex-col justify-between rounded-sm border p-7 transition-colors duration-200 ${surfaceClasses}`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold tracking-[0.18em] tabular-nums ${
                          isDarkCard ? 'text-gold-light' : 'text-gold'
                        }`}
                      >
                        {service.number}. Occasion Catering
                      </p>
                      <h3
                        className={`mt-3 font-display text-2xl font-semibold sm:text-[1.75rem] ${
                          isDarkCard ? 'text-ivory' : 'text-burgundy'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isDarkCard ? 'text-ivory/85' : 'text-ink-muted'
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div
                      className={`mt-8 border-t pt-4 ${
                        isDarkCard ? 'border-ivory/20' : 'border-gold-rule/60'
                      }`}
                    >
                      <p
                        className={`text-xs ${
                          isDarkCard ? 'text-ivory/75' : 'text-ink-muted'
                        }`}
                      >
                        {service.highlights}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          scrollToEnquiry({
                            eventType:
                              service.id === 'all-events'
                                ? 'Corporate / Social Event'
                                : service.title,
                          })
                        }
                        className={`mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isDarkCard
                            ? 'text-gold-light hover:text-ivory'
                            : 'text-burgundy hover:text-terracotta'
                        }`}
                      >
                        Enquire Now
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Food Gallery – Masonry + Lightbox */}
        <GallerySection
          onEnquireMenu={(menuType) => scrollToEnquiry({ eventType: menuType })}
        />

        {/* 5. Why Choose Us – Deep Forest Green Editorial Band */}
        <section id="why-us" className="bg-forest py-20 text-ivory sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Why Choose Us
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl lg:text-5xl">
                  More Than Catering. We Create Experiences.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
                Every event carries your family&apos;s pride. We treat every dish,
                counter and guest smile with the same dedication we would give our
                own celebration.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col border-b border-ivory/15 pb-7"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold-light/40 bg-forest-soft">
                    {renderWhyIcon(item.iconKey)}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/78">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Our Event Experience (01–06) */}
        <section id="experience" className="bg-ivory py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Our Event Experience
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-burgundy sm:text-4xl lg:text-5xl">
                From First Conversation to the Last Warm Serving
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Interactive 6-Step List */}
              <div className="flex flex-col divide-y divide-gold-rule/70 border-y border-gold-rule/70 lg:col-span-6">
                {EXPERIENCE_STEPS.map((step, index) => {
                  const isActive = index === activeStepIdx;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStepIdx(index)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-start gap-5 px-4 py-5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                        isActive ? 'bg-cream' : 'hover:bg-cream/55'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-display text-2xl font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-burgundy' : 'text-gold'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block font-display text-xl font-semibold sm:text-2xl ${
                            isActive ? 'text-burgundy' : 'text-ink'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="mt-1 block text-xs text-ink-muted">
                          {step.deliverable}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Step Editorial Spotlight */}
              <div className="flex flex-col overflow-hidden rounded-sm border border-gold-rule/70 bg-cream lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={
                      activeStepIdx % 2 === 0
                        ? MEDIA_ASSETS.indianWeddingBuffet
                        : MEDIA_ASSETS.bengaliFeastThali
                    }
                    alt={activeStep.title}
                    fallbackTitle={activeStep.title}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold tabular-nums">
                      Step {activeStep.number} of 06 · {activeStep.deliverable}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-burgundy sm:text-3xl">
                      {activeStep.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {activeStep.detail}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => scrollToEnquiry({})}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-wider text-burgundy underline decoration-gold underline-offset-4 transition-colors hover:text-terracotta"
                    >
                      Begin Planning Your Event
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Service Areas – Ranchi, Jharkhand */}
        <section id="areas" className="bg-cream py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Service Areas · Ranchi, Jharkhand
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-burgundy sm:text-4xl lg:text-5xl">
                  Bringing Great Taste to Celebrations Across Ranchi.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  From our base in Lalpur, our catering team travels smoothly
                  across Ranchi and surrounding areas of Jharkhand with fresh
                  food, timely buffet setups and full hospitality support. Tap any
                  area below to pre-fill your enquiry.
                </p>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  {RANCHI_SERVICE_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => scrollToEnquiry({ location: area })}
                      className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-gold-rule bg-ivory px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    >
                      <MapPin className="h-3.5 w-3.5 text-terracotta group-hover:text-ivory" aria-hidden="true" />
                      {area}
                    </button>
                  ))}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry({ location: 'Lalpur' })}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-burgundy px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-burgundy-soft"
                  >
                    Check Availability in Your Area
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Embedded Google Map for Lalpur, Ranchi */}
              <div className="flex flex-col overflow-hidden rounded-sm border border-gold-rule bg-ivory lg:col-span-6">
                <div className="min-h-[340px] flex-1 w-full">
                  <iframe
                    title="Women Caterers & Event Services location map — Lalpur, Ranchi, Jharkhand 834001"
                    src={BUSINESS_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[340px] w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-rule/60 px-5 py-4">
                  <p className="text-sm font-medium text-ink">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-burgundy transition-colors hover:text-terracotta"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Customer Enquiry & Booking Section */}
        <section id="enquiry" className="bg-ivory py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Book Your Date
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-burgundy sm:text-4xl lg:text-5xl">
                  Let&apos;s Make Your Next Celebration Delicious!
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  Share your event date, guest count and preferred cuisine. Our
                  team will review your requirements and connect with you directly
                  on WhatsApp with tailored menu options and transparent pricing.
                </p>

                <div className="mt-8 space-y-4 border-t border-gold-rule/80 pt-6 text-sm text-ink-muted">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                        Call Directly
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 block text-base font-semibold text-burgundy tabular-nums hover:underline"
                      >
                        +91 {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                        Booking WhatsApp
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Women Caterers & Event Services, I would like a catering quote for my event in Ranchi.',
                          BUSINESS_INFO.bookingWhatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-base font-semibold text-forest tabular-nums hover:underline"
                      >
                        +91 {BUSINESS_INFO.bookingWhatsappDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                        Office WhatsApp
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Women Caterers & Event Services, I would like to connect regarding catering in Ranchi.',
                          BUSINESS_INFO.whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-base font-semibold text-ink tabular-nums hover:underline"
                      >
                        +91 {BUSINESS_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm prefill={prefill} />
              </div>
            </div>
          </div>
        </section>

        {/* 9. Contact Section */}
        <section
          id="contact"
          className="border-t border-gold-rule/70 bg-cream py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Business &amp; Proprietor
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-burgundy">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Proprietor: {BUSINESS_INFO.proprietor}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Visit Our Kitchen
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-ink">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>{BUSINESS_INFO.address}</span>
                </p>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-burgundy underline underline-offset-4 hover:text-terracotta"
                >
                  View Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Phone &amp; WhatsApp
                </p>
                <div className="mt-2 flex flex-col gap-2 text-sm">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-burgundy tabular-nums hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    Call: {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Women Caterers & Event Services, I would like to book catering in Ranchi.',
                      BUSINESS_INFO.bookingWhatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-forest tabular-nums hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Booking: {BUSINESS_INFO.bookingWhatsappDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Women Caterers & Event Services, I would like to connect regarding catering.',
                      BUSINESS_INFO.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-ink tabular-nums hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-terracotta" />
                    WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Business Hours
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink">
                  {BUSINESS_INFO.hours.map((row) => (
                    <li key={row.day} className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                      <span>
                        <span className="font-medium">{row.day}:</span>{' '}
                        <span className="text-ink-muted">{row.time}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-ink-muted">
                  Hours can be confirmed prior to festive bookings.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Compact Floating WhatsApp Quick Action */}
      <a
        href={buildWhatsAppUrl(
          'Hello Women Caterers & Event Services, I would like to enquire about catering in Ranchi.',
          BUSINESS_INFO.bookingWhatsappNumber
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Women Caterers & Event Services"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory shadow-lg ring-1 ring-gold-light/40 transition-transform duration-150 hover:scale-105 hover:bg-forest-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
