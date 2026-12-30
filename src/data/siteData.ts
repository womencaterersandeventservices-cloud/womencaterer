export const BUSINESS_INFO = {
  name: 'Women Caterers & Event Services',
  shortName: 'Women Caterers',
  proprietor: 'Chumki Das',
  locationShort: 'Lalpur, Ranchi, Jharkhand',
  address: 'Lalpur, Ranchi – 834001, Jharkhand',
  phoneDisplay: '8789066877',
  phoneHref: 'tel:+918789066877',
  bookingWhatsappDisplay: '9471133001',
  bookingWhatsappNumber: '919471133001',
  whatsappDisplay: '7549059672',
  whatsappNumber: '917549059672',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Lalpur,+Ranchi,+Jharkhand+834001&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lalpur,+Ranchi,+Jharkhand+834001',
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/womencaterersandeventservices',
    instagramHandle: '@womencaterersandeventservices',
  },
  hours: [
    { day: 'Monday – Saturday', time: '8:00 AM – 9:30 PM' },
    { day: 'Sunday & Festive Dates', time: 'Open for Pre-Booked Events' },
  ],
};

export const MEDIA_ASSETS = {
  logo: '/assets/aistudio/Woman_Caterers_Elegant_Logo_53462d9b.png',
  promoVideo: '/assets/aistudio/Untitled_design_-_2026-12-17T151548.726_21e8f630.mp4',
  promoVideo2: '/assets/aistudio/WC_1___3__4cd9293d.mp4',
  heroWomenCatering: '/src/assets/images/hero_women_catering_1798634895234.jpg',
  aboutBengaliChefs: '/src/assets/images/about_bengali_chefs_1798634896454.jpg',
  bengaliFeastThali: '/src/assets/images/bengali_feast_thali_1798634895209.jpg',
  indianWeddingBuffet: '/src/assets/images/indian_wedding_buffet_1798634896049.jpg',
  biryaniCurrySpread: '/src/assets/images/biryani_curry_spread_1798634896634.jpg',
  indianSweetsDesserts: '/src/assets/images/indian_sweets_desserts_1798634897706.jpg',
};

export interface CateringService {
  number: string;
  id: string;
  title: string;
  category: 'celebrations' | 'cuisine';
  description: string;
  highlights: string;
  image?: string;
  imageAlt?: string;
  accentTone: 'burgundy' | 'forest' | 'ivory' | 'terracotta';
}

export const SERVICES: CateringService[] = [
  {
    number: '01',
    id: 'wedding-catering',
    title: 'Wedding Catering',
    category: 'celebrations',
    description:
      'Beautiful wedding food arrangements, traditional Indian menus, buffet setups and customised catering for memorable wedding celebrations.',
    highlights: 'Live counters · Multi-course buffets · Dedicated hospitality team',
    image: MEDIA_ASSETS.indianWeddingBuffet,
    imageAlt:
      'Grand Indian wedding catering buffet counter arranged with brass handis and burgundy drapery in Ranchi',
    accentTone: 'burgundy',
  },
  {
    number: '02',
    id: 'birthday-catering',
    title: 'Birthday Party Catering',
    category: 'celebrations',
    description:
      "Delicious food and attractive catering arrangements for children's birthdays, milestone birthdays and family celebrations.",
    highlights: 'Crowd-pleasing starters · Kids-friendly plates · Fresh desserts',
    accentTone: 'ivory',
  },
  {
    number: '03',
    id: 'anniversary-celebrations',
    title: 'Anniversary Celebrations',
    category: 'celebrations',
    description:
      'Special catering experiences thoughtfully plated for wedding anniversaries and intimate family milestones.',
    highlights: 'Curated dinner spreads · Warm table presentation · Personal service',
    accentTone: 'forest',
  },
  {
    number: '04',
    id: 'home-events',
    title: 'Home Events & Family Gatherings',
    category: 'celebrations',
    description:
      'Freshly prepared food and personalised catering for house parties, puja feasts, family functions and cherished occasions.',
    highlights: 'Homestyle warmth · Timely setup · Hassle-free cleanup',
    accentTone: 'terracotta',
  },
  {
    number: '05',
    id: 'kitty-parties',
    title: 'Kitty Parties',
    category: 'celebrations',
    description:
      'Delicious menus and elegant food presentations crafted for lively kitty parties and afternoon social gatherings.',
    highlights: 'Artisanal chaats & snacks · Refreshing drinks · Graceful plating',
    accentTone: 'ivory',
  },
  {
    number: '06',
    id: 'vegetarian-catering',
    title: 'Vegetarian Catering',
    category: 'cuisine',
    description:
      'A wide variety of Indian vegetarian dishes, traditional delicacies, crisp starters and complete festive meal arrangements.',
    highlights: 'Pure veg preparation · Seasonal sabzis · Paneer & dal classics',
    image: MEDIA_ASSETS.indianSweetsDesserts,
    imageAlt:
      'Traditional Indian vegetarian sweets including rasgulla, saffron rasmalai, gulab jamun, sandesh and mishti doi',
    accentTone: 'forest',
  },
  {
    number: '07',
    id: 'non-vegetarian-catering',
    title: 'Non-Vegetarian Catering',
    category: 'cuisine',
    description:
      'Flavourful Indian non-vegetarian specialities slow-cooked with freshly ground spices for celebrations of every scale.',
    highlights: 'Kolkata dum biryani · Rich gravies · Tandoori starters',
    image: MEDIA_ASSETS.biryaniCurrySpread,
    imageAlt:
      'Steaming Kolkata dum biryani in a copper handi served with rich curry, boondi raita and pickled onions',
    accentTone: 'burgundy',
  },
  {
    number: '08',
    id: 'bengali-specialities',
    title: 'Bengali Food Specialities',
    category: 'cuisine',
    description:
      'Authentic Bengali flavours and cherished traditional dishes that bring the timeless taste of Bengali cuisine to your celebrations.',
    highlights: 'Shorshe ilish · Kosha mangsho · Basanti pulao & mishti doi',
    image: MEDIA_ASSETS.bengaliFeastThali,
    imageAlt:
      'Authentic traditional Bengali festive thali with saffron pulao, shorshe ilish, kosha mangsho, beguni, luchi and mishti doi',
    accentTone: 'terracotta',
  },
  {
    number: '09',
    id: 'all-events',
    title: 'All Types of Events',
    category: 'celebrations',
    description:
      'Customised catering solutions for corporate gatherings, social functions, community celebrations and private events across Ranchi.',
    highlights: 'Flexible guest counts · Custom themes · Reliable execution',
    accentTone: 'ivory',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bengali Classics' | 'Wedding Buffets' | 'Biryani & Mains' | 'Sweets & Desserts' | 'Women in Action';
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-buffet',
    title: 'Grand Wedding Buffet Counter',
    category: 'Wedding Buffets',
    caption:
      'Hammered brass handis draped in deep burgundy and marigold garlands, welcoming wedding guests with aromatic Indian spreads.',
    image: MEDIA_ASSETS.indianWeddingBuffet,
    alt: 'Grand Indian wedding catering buffet counter with copper vessels, floral arrangements and paneer curries in Ranchi',
    featured: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-biryani',
    title: 'Royal Dum Biryani & Gravies',
    category: 'Biryani & Mains',
    caption:
      'Long-grain saffron basmati sealed over slow flame with tender spiced meat, golden potato, egg, cooling boondi raita and rich gravy.',
    image: MEDIA_ASSETS.biryaniCurrySpread,
    alt: 'Authentic Kolkata dum biryani in copper handi beside rich Indian gravy and raita',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-bengali-thali',
    title: 'Traditional Bengali Festive Thali',
    category: 'Bengali Classics',
    caption:
      'Basanti pulao, shorshe ilish, slow-braised kosha mangsho, crisp beguni, puffed luchi, cholar dal and earthen-pot mishti doi.',
    image: MEDIA_ASSETS.bengaliFeastThali,
    alt: 'Traditional Bengali festive thali on brass platter with shorshe ilish, kosha mangsho, luchi and mishti doi',
    featured: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-sweets',
    title: 'Festive Sweets & Mishti Counter',
    category: 'Sweets & Desserts',
    caption:
      'Handcrafted rasgulla, saffron rasmalai with pistachios, warm gulab jamun, delicate sandesh and chilled terracotta mishti doi.',
    image: MEDIA_ASSETS.indianSweetsDesserts,
    alt: 'Bengali and Indian festive sweets featuring rasmalai, rasgulla, gulab jamun, sandesh and mishti doi',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-kitchen-team',
    title: 'Hand-Garnished by Our Kitchen Team',
    category: 'Women in Action',
    caption:
      'Every platter receives personal care from our women-led kitchen team in Lalpur before reaching your guests.',
    image: MEDIA_ASSETS.aboutBengaliChefs,
    alt: 'Indian woman chef entrepreneur garnishing a festive brass platter with saffron alongside her women catering team',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-hero-service',
    title: 'Evening Celebration Service',
    category: 'Women in Action',
    caption:
      'Poised, attentive hospitality led by women professionals ensuring warm plates and smiling guests throughout the evening.',
    image: MEDIA_ASSETS.heroWomenCatering,
    alt: 'Women-led Indian catering team presenting a beautifully decorated wedding buffet counter in the evening',
    aspectClass: 'aspect-[16/9]',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Women-Led Entrepreneurship',
    description:
      'Founded and personally guided by Chumki Das, bringing grace, discipline and warm pride to every event.',
    iconKey: 'users',
  },
  {
    title: 'Authentic Indian Flavours',
    description:
      'Freshly ground masalas, slow-cooked gravies and time-honoured regional recipes prepared without shortcuts.',
    iconKey: 'flame',
  },
  {
    title: 'Special Bengali Food Expertise',
    description:
      'Signature Bengali wedding and festive feasts including shorshe ilish, kosha mangsho, basanti pulao and mishti doi.',
    iconKey: 'utensils',
  },
  {
    title: 'Vegetarian & Non-Vegetarian Options',
    description:
      'Separate, hygienic preparation standards delivering rich choices across pure veg, non-veg and mixed celebrations.',
    iconKey: 'leaf',
  },
  {
    title: 'Catering for All Occasions',
    description:
      'From intimate 25-guest family pujas and kitty parties to grand multi-day weddings and corporate banquets.',
    iconKey: 'calendar',
  },
  {
    title: 'Personalised Event Menus',
    description:
      'Every menu is tailored around your family traditions, guest preferences, seasonal ingredients and budget.',
    iconKey: 'clipboard',
  },
  {
    title: 'Passion for Food & Hospitality',
    description:
      'Thoughtful presentation, punctual buffet setup and courteous uniformed service that puts hosts completely at ease.',
    iconKey: 'heart',
  },
  {
    title: 'Serving Ranchi & Surrounding Areas',
    description:
      'Rooted in Lalpur with reliable kitchen logistics covering every neighbourhood across Ranchi and nearby Jharkhand towns.',
    iconKey: 'mapPin',
  },
] as const;

export const EXPERIENCE_STEPS = [
  {
    number: '01',
    title: 'Understanding Your Occasion',
    detail:
      'We begin with a warm conversation about your celebration—whether it is a Bengali wedding, milestone birthday, home puja or corporate gathering—along with date, venue and guest count.',
    deliverable: 'Event brief & timeline alignment',
  },
  {
    number: '02',
    title: 'Discussing Your Food Preferences',
    detail:
      'Together we explore vegetarian, non-vegetarian, regional Bengali and North Indian favourites, dietary needs and spice levels so every generation feels welcomed at the table.',
    deliverable: 'Shortlisted dishes & tasting notes',
  },
  {
    number: '03',
    title: 'Customising Your Menu',
    detail:
      'Our team crafts a balanced, transparent menu with welcome drinks, live starters, mains, breads, accompaniments and festive desserts matched to your celebration scale.',
    deliverable: 'Tailored menu & clear quotation',
  },
  {
    number: '04',
    title: 'Planning Catering Arrangements',
    detail:
      'We coordinate brass and copper serving ware, burgundy-and-gold linen styling, buffet layout, chafing heating and staffing so your venue looks composed and inviting.',
    deliverable: 'Buffet plan & hospitality schedule',
  },
  {
    number: '05',
    title: 'Preparing Delicious Food',
    detail:
      'Using fresh market produce and whole spices, our women-led kitchen team cooks every batch with hygiene, consistency and care timed right to your event hour.',
    deliverable: 'Freshly prepared celebration feast',
  },
  {
    number: '06',
    title: 'Serving Your Guests',
    detail:
      'From the first starter tray to the final warm gulab jamun, our team replenishes dishes smoothly and hosts your guests with genuine warmth so you enjoy every moment.',
    deliverable: 'Graceful end-to-end event hosting',
  },
];

export const RANCHI_SERVICE_AREAS = [
  'Lalpur',
  'Main Road',
  'Doranda',
  'Harmu',
  'Kanke',
  'Morabadi',
  'Bariatu',
  'Hinoo',
  'Dhurwa',
  'Ashok Nagar',
  'Surrounding Areas across Ranchi',
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding Catering',
  'Birthday Party Catering',
  'Anniversary Celebrations',
  'Home Events & Family Gatherings',
  'Kitty Parties',
  'Vegetarian Catering',
  'Non-Vegetarian Catering',
  'Bengali Food Specialities',
  'Corporate / Social Event',
  'Other Celebration',
];

export function buildWhatsAppUrl(
  message: string,
  number: string = BUSINESS_INFO.bookingWhatsappNumber
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
