import { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ReelSlide {
  id: string;
  type: 'video' | 'image';
  src: string;
  alt: string;
  label: string;
  title: string;
  caption: string;
}

const REEL_SLIDES: ReelSlide[] = [
  {
    id: 'event-video-1',
    type: 'video',
    src: MEDIA_ASSETS.promoVideo,
    alt: 'Women Caterers & Event Services catering video showing hygienic boxed meal preparation in Lalpur, Ranchi',
    label: 'Video Reel 01',
    title: 'Fresh, Hygienic Meal Boxes Prepared On-Site',
    caption:
      'Gloved, attentive service packing steaming rice, rich curries, crisp salad, accompaniments and our signature warmth for events across Ranchi.',
  },
  {
    id: 'event-video-2',
    type: 'video',
    src: MEDIA_ASSETS.promoVideo2,
    alt: 'Women Caterers & Event Services celebration showcase video featuring live kitchen cooking, buffet counters and layered biryani',
    label: 'Video Reel 02',
    title: 'Made With Care. Served With Love.',
    caption:
      'A glimpse into our live event kitchen, brass buffet spreads, aromatic layered biryani and heartfelt hospitality for every Ranchi celebration.',
  },
  {
    id: 'wedding-counter',
    type: 'image',
    src: MEDIA_ASSETS.indianWeddingBuffet,
    alt: 'Grand Indian wedding buffet counter styled with brass vessels and burgundy linen',
    label: 'Wedding Setup',
    title: 'Grand Brass-Handi Wedding Buffets',
    caption:
      'Deep burgundy drapes, fresh marigolds and glowing copper serving pots crafted to welcome your wedding guests gracefully.',
  },
  {
    id: 'bengali-thali',
    type: 'image',
    src: MEDIA_ASSETS.bengaliFeastThali,
    alt: 'Authentic Bengali festive thali with saffron pulao, shorshe ilish, kosha mangsho, luchi and mishti doi',
    label: 'Signature Cuisine',
    title: 'Authentic Bengali Festive Thalis',
    caption:
      'Heritage flavours from basanti pulao and shorshe ilish to kosha mangsho and terracotta mishti doi.',
  },
];

export function VideoSliderSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = REEL_SLIDES[activeIndex];
  const hasVideoError = Boolean(videoErrors[activeSlide.id]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (activeSlide.type === 'video' && isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [activeSlide.id, activeSlide.type, isPlaying]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + REEL_SLIDES.length) % REEL_SLIDES.length);

  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % REEL_SLIDES.length);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  const togglePlay = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    if (videoRef.current) {
      if (nextPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section
      id="reel"
      aria-label="Event Video Showcase Slider"
      className="relative overflow-hidden bg-burgundy-deep py-16 text-ivory sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(182,130,57,0.14),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(28,56,41,0.45),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical Video Slider Stage */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[360px] sm:max-w-[390px] lg:mx-0">
              <div className="relative overflow-hidden rounded-sm border border-gold-light/40 bg-[#160305] shadow-2xl">
                <div className="relative aspect-[9/16] max-h-[580px] w-full overflow-hidden bg-[#120204]">
                  {activeSlide.type === 'video' ? (
                    hasVideoError ? (
                      <SafeImage
                        src={MEDIA_ASSETS.heroWomenCatering}
                        alt={activeSlide.alt}
                        fallbackTitle={BUSINESS_INFO.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <video
                        key={activeSlide.id}
                        ref={videoRef}
                        src={activeSlide.src}
                        poster={
                          activeSlide.id === 'event-video-2'
                            ? MEDIA_ASSETS.indianWeddingBuffet
                            : MEDIA_ASSETS.heroWomenCatering
                        }
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        preload="metadata"
                        onError={() =>
                          setVideoErrors((prev) => ({
                            ...prev,
                            [activeSlide.id]: true,
                          }))
                        }
                        aria-label={activeSlide.alt}
                        className="h-full w-full object-cover object-center"
                      />
                    )
                  ) : (
                    <SafeImage
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      fallbackTitle={activeSlide.title}
                      className="h-full w-full object-cover object-center"
                    />
                  )}

                  {/* Top Slide Index & Video Controls */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-sm bg-[#160305]/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(REEL_SLIDES.length).padStart(2, '0')} · {activeSlide.label}
                    </span>

                    {activeSlide.type === 'video' && !hasVideoError && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? 'Pause video' : 'Play video'}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#160305]/80 text-ivory backdrop-blur-sm transition-colors hover:bg-burgundy"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5" />
                          ) : (
                            <Play className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#160305]/80 text-ivory backdrop-blur-sm transition-colors hover:bg-burgundy"
                        >
                          {isMuted ? (
                            <VolumeX className="h-3.5 w-3.5" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Prev / Next Navigation Arrows */}
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#160305]/75 text-ivory backdrop-blur-sm transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#160305]/75 text-ivory backdrop-blur-sm transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Clean Bottom Indicator Strip */}
                <div className="flex items-center justify-between border-t border-ivory/15 bg-[#2A0507] px-4 py-3">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Video showcase slides">
                    {REEL_SLIDES.map((slide, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`View slide ${idx + 1}: ${slide.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light ${
                            active
                              ? 'w-7 bg-gold-light'
                              : 'w-2 bg-ivory/35 hover:bg-ivory/65'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-ivory/75">
                    {activeSlide.type === 'video' ? 'Playing Reel' : 'Photo Highlight'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Storytelling & Direct Actions */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Inside Our Catering · Lalpur, Ranchi
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-4xl lg:text-5xl">
              {activeSlide.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              {activeSlide.caption}
            </p>

            {/* Quick Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-y border-ivory/15 py-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                  Hygiene First
                </p>
                <p className="mt-1 text-sm text-ivory/85">
                  Gloved plating &amp; neatly sealed meal boxes
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                  Live Events
                </p>
                <p className="mt-1 text-sm text-ivory/85">
                  Weddings, pujas, birthdays &amp; corporate spreads
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                  Custom Menus
                </p>
                <p className="mt-1 text-sm text-ivory/85">
                  Bengali specialities, Veg &amp; Non-Veg choices
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Hello Women Caterers & Event Services, I just saw your event video and would like to book catering in Ranchi.',
                  BUSINESS_INFO.bookingWhatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-burgundy-deep transition-colors hover:bg-gold-light whitespace-nowrap tabular-nums"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book on WhatsApp · {BUSINESS_INFO.bookingWhatsappDisplay}
              </a>

              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-ivory/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:border-gold-light hover:text-gold-light whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                More Reels on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
