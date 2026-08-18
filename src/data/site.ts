/**
 * Central site configuration.
 * Edit these values once — every page, CTA, schema and form uses them.
 */
export const SITE = {
  name: 'Hyderabad Property Advisors',
  legalName: 'Hyderabad Property Advisors',
  tagline: 'Verified plots, flats \u0026 villas in Hyderabad\u2019s southern growth corridor',
  url: 'https://www.hyderabadpropertyadvisors.in', // keep in sync with astro.config.mjs
  // Phone in E.164 format. Used for tel: links and schema.
  phone: '+919640446974',
  phoneDisplay: '+91 96404 46974',
  // WhatsApp number: digits only, with country code.
  whatsapp: '919640446974',
  email: 'subbareddy@graviitycloud.com',
  address: {
    street: 'Plot 12, Srinivasa Colony, Adibatla',
    locality: 'Hyderabad',
    region: 'Telangana',
    postalCode: '501510',
    country: 'IN',
  },
  geo: { lat: 17.2016, lng: 78.5536 },
  openingHours: 'Mo-Su 09:00-19:00',
  /**
   * Lead form endpoint (Web3Forms — free, no backend needed).
   * 1. Get a free access key at https://web3forms.com
   * 2. Paste it below. Submissions arrive in your email inbox.
   * NOTE: the key below currently delivers leads to
   * neetwalazforneetcoaching@gmail.com (the inbox this key was created for).
   * To receive leads at subbareddy@graviitycloud.com instead, create a fresh
   * key at https://web3forms.com using that email and paste it here.
   * Either way, every form also opens WhatsApp to +91 96404 46974 as a
   * fallback, so no lead is ever lost.
   */
  web3formsKey: '602b4fd4-8f29-4632-9b74-923b5cb4cd76',
  social: {
    facebook: 'https://www.facebook.com/yourpage',
    instagram: 'https://www.instagram.com/yourpage',
    youtube: 'https://www.youtube.com/@yourchannel',
  },
} as const;

/**
 * Brand identity — the logo lockup shown in the header, footer, favicons and
 * social share cards. All assets live in `public/images/` and are generated
 * from the master logo artwork (`logo-full.png`).
 */
export const BRAND = {
  /** Company name as it appears in the logo artwork. */
  name: 'TRCR Infra Developers',
  strapline: 'Land Development Experts',
  /** Horizontal lockup (emblem + wordmark) — header. */
  logo: '/images/logo.png',
  /** Full artwork with badges — footer and structured data. */
  logoFull: '/images/logo-full.png',
  /** Square emblem — favicons and app icons. */
  logoMark: '/images/logo-mark.png',
} as const;

/** Pre-filled WhatsApp deep link */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
