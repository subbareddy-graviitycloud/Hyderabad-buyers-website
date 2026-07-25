/**
 * Programmatic SEO engine.
 *
 * Pages are generated for every valid combination of:
 *   INTENT  ×  PROPERTY TYPE  ×  LOCATION
 *
 * 5 intents × 17 types × 9 locations ≈ 700+ pages, split across three hubs:
 *   /plots/{intent}-{type}-in-{location}/   (plots & land)
 *   /flats/{intent}-{type}-in-{location}/   (apartments)
 *   /villas/{intent}-{type}-in-{location}/  (villas & houses)
 *
 * Add locations (content collection) or types (data file) and pages scale
 * automatically — no code changes needed.
 *
 * Every page gets a unique title, meta description, H1, opening copy,
 * FAQs and internal links, all derived deterministically from real
 * location + category data (so content is specific, not spun).
 */
import type { PropertyType } from '../data/propertyTypes';
import { hubFor } from '../data/propertyTypes';

export interface LocationData {
  slug: string;
  title: string;
  tagline: string;
  priceMin: number;
  priceMax: number;
  distanceOrrKm: number;
  distanceAirportKm: number;
  growthDrivers: string[];
  connectivity: string[];
  employers: string[];
  schools: string[];
  hospitals: string[];
  metro: string;
}

export interface Intent {
  slug: string; // used as slug prefix
  label: string; // used in H1: "{label} {Type} in {Location}"
  angle: string; // what this page emphasises
}

export const INTENTS: Intent[] = [
  { slug: 'buy', label: 'Buy', angle: 'availability' },
  { slug: 'investment', label: 'Investment', angle: 'appreciation' },
  { slug: 'affordable', label: 'Affordable', angle: 'budget' },
  { slug: 'best', label: 'Best', angle: 'shortlist' },
  { slug: 'premium', label: 'Premium', angle: 'premium' },
];

/** Skip combos that read awkwardly ("Premium Premium Plots", "Affordable Luxury Villas"…) */
function validCombo(intent: Intent, type: PropertyType): boolean {
  if (intent.slug === 'premium' && (type.slug === 'premium-plots' || type.slug === 'luxury-villas')) return false;
  if (intent.slug === 'investment' && (type.slug === 'investment-plots' || type.slug === 'ready-to-move-flats')) return false;
  if (intent.slug === 'affordable' && (type.slug === 'luxury-villas' || type.slug === 'premium-plots')) return false;
  return true;
}

export interface Combo {
  slug: string;
  intent: Intent;
  type: PropertyType;
  location: LocationData;
}

export function buildCombos(types: PropertyType[], locations: LocationData[]): Combo[] {
  const combos: Combo[] = [];
  for (const intent of INTENTS) {
    for (const type of types) {
      if (!validCombo(intent, type)) continue;
      for (const location of locations) {
        combos.push({
          slug: `${intent.slug}-${type.slug}-in-${location.slug}`,
          intent,
          type,
          location,
        });
      }
    }
  }
  return combos;
}

/** Full path of a combo page, e.g. /flats/buy-2-bhk-flats-in-adibatla/ */
export function pathFor(c: Combo): string {
  return `${hubFor(c.type.kind)}/${c.slug}/`;
}

const isLand = (t: PropertyType) => t.kind === 'plot' || t.kind === 'land';

/* ---------- deterministic variation ---------- */
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
function pick<T>(arr: T[], seed: string): T {
  return arr[hash(seed) % arr.length];
}

const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

/** Short price snippet used in titles/descriptions */
function priceShort(c: Combo): string {
  return isLand(c.type)
    ? `from ${fmt(c.location.priceMin)}/sq yd`
    : (c.type.priceBand ?? 'best corridor pricing').split(' for ')[0];
}

/** Full price band sentence fragment */
function priceBandText(c: Combo): string {
  return isLand(c.type)
    ? `${fmt(c.location.priceMin)}–${fmt(c.location.priceMax)} per sq. yd.`
    : (c.type.priceBand ?? 'project-dependent pricing');
}

/* ---------- H1 / title / description ---------- */
export function h1For(c: Combo): string {
  return `${c.intent.label} ${c.type.name} in ${c.location.title}`;
}

export function titleFor(c: Combo): string {
  const variants = [
    `${h1For(c)} | ${priceShort(c)} | Verified ${isLand(c.type) ? 'Layouts' : 'Projects'}`,
    `${h1For(c)} — Prices, ${isLand(c.type) ? 'Layouts' : 'Projects'} & Site Visits`,
    `${h1For(c)} | ${c.location.distanceOrrKm} km from ORR | ${priceShort(c)}`,
  ];
  return pick(variants, c.slug + ':t');
}

export function descriptionFor(c: Combo): string {
  const l = c.location;
  const noun = c.type.name.toLowerCase();
  const variants = [
    `${c.intent.label} ${noun} in ${l.title}, Hyderabad at ${priceBandText(c)} ${l.growthDrivers[0]}. Clear titles, bank loans, free site visits. Call or WhatsApp for the current price list.`,
    `Verified ${noun} in ${l.title} — ${l.distanceOrrKm} km from ORR, ${l.distanceAirportKm} km from RGIA. Prices: ${priceBandText(c)} Book a free site visit today.`,
    `Looking to ${c.intent.slug === 'buy' ? 'buy' : 'find'} ${noun} in ${l.title}? Compare live ${isLand(c.type) ? 'ventures' : 'projects'}, ${priceBandText(c).toLowerCase()} ${l.growthDrivers[0].toLowerCase()}. Talk to a local expert now.`,
  ];
  return pick(variants, c.slug + ':d');
}

/* ---------- body copy ---------- */
export function introFor(c: Combo): string[] {
  const l = c.location;
  const t = c.type;
  const noun = t.name.toLowerCase();
  const band = priceBandText(c);
  const unit = isLand(t) ? 'plot' : t.kind === 'flat' ? 'home' : 'villa';

  const openerByAngle: Record<string, string> = {
    availability: isLand(t)
      ? `${l.title} is one of the most searched land markets in south Hyderabad right now, and for good reason: ${l.tagline.toLowerCase()} Current ${noun} here are trading at ${band}, with registrations happening every week.`
      : `${l.title} has quietly become one of south Hyderabad's busiest ${t.kind === 'flat' ? 'apartment' : 'villa'} markets: ${l.tagline.toLowerCase()} Active ${noun} in the belt are currently priced at ${band}, and the best units move within weeks of launch.`,
    appreciation: isLand(t)
      ? `If you are buying land purely for returns, ${l.title} deserves a place on your shortlist. ${l.growthDrivers[0]}, and today's entry price of ${band} still reflects a pre-development market.`
      : `For rental yield plus capital growth, ${noun} in ${l.title} sit in a sweet spot: ${l.growthDrivers[0].toLowerCase()}, tenants already work in the catchment, and current pricing of ${band} remains well below comparable west-Hyderabad projects.`,
    budget: isLand(t)
      ? `You do not need a ₹50-lakh budget to own land near Hyderabad. In ${l.title}, genuine approved ${noun} start from about ${fmt(l.priceMin)} per sq. yd. — which puts a 150–200 sq. yd. plot within reach of most salaried buyers.`
      : `Owning a ${unit} near Hyderabad does not require a west-city budget. In ${l.title}, ${noun} in verified projects start at the lower end of ${band} — often 30–40% below an equivalent home around Gachibowli or Kokapet.`,
    shortlist: `We visit, verify and rank every active ${isLand(t) ? 'venture' : 'project'} in ${l.title} before recommending it. This page is our current shortlist of the best ${noun} in the area — filtered for title clarity, approval status, developer track record and realistic pricing (${band}).`,
    premium: isLand(t)
      ? `For buyers who want the best inventory in ${l.title} — corner plots, wide-road frontage, park-facing positions and larger sizes — this page covers the premium end of the ${noun} market, currently priced at ${band} and above for select positions.`
      : `For buyers who want the best of ${l.title} — corner units, higher floors, park-facing views and larger layouts — this page covers the premium end of the ${noun} market, currently priced at ${band} and above for select inventory.`,
  };

  const second = `${t.detail}`;

  const third = pick(
    [
      `Connectivity is the backbone of this market: ${l.connectivity[0].toLowerCase()}, and the area sits ${l.distanceOrrKm} km from the Outer Ring Road and ${l.distanceAirportKm} km from Rajiv Gandhi International Airport. Employers such as ${l.employers.slice(0, 2).join(' and ')} anchor daily demand for ${isLand(t) ? 'land' : 'homes'} here.`,
      `What makes ${l.title} different from other suburbs is the employment story. ${l.employers.slice(0, 2).join(' and ')} are already in the catchment, ${l.growthDrivers[1] ? l.growthDrivers[1].toLowerCase() + ',' : ''} and the ORR is just ${l.distanceOrrKm} km away — so demand here is backed by jobs, not only speculation.`,
      `On the ground, buyers pick ${l.title} for three reasons: proximity (ORR ${l.distanceOrrKm} km, airport ${l.distanceAirportKm} km), a clear growth trigger (${l.growthDrivers[0].toLowerCase()}), and social infrastructure that already exists — ${l.schools[0]} and ${l.hospitals[0]} are both within a short drive.`,
    ],
    c.slug + ':p3'
  );

  return [openerByAngle[c.intent.angle], second, third];
}

/* ---------- FAQs ---------- */
export function faqsFor(c: Combo): { q: string; a: string }[] {
  const l = c.location;
  const t = c.type;
  const noun = t.name.toLowerCase();
  const faqs: { q: string; a: string }[] = [];

  faqs.push({
    q: `What is the current price of ${noun} in ${l.title}?`,
    a: isLand(t)
      ? `As of this quarter, ${noun} in ${l.title} are trading between ${fmt(l.priceMin)} and ${fmt(l.priceMax)} per sq. yd. depending on layout, plot position and road width. WhatsApp us for the live price list of active ventures.`
      : `In the ${l.title} belt, ${noun} in verified projects are currently priced around ${t.priceBand}. Exact pricing varies by project, floor, facing and stage of construction — WhatsApp us for the live price sheet of active projects.`,
  });

  faqs.push(t.buyerFaq);

  faqs.push({
    q: `How far is ${l.title} from the ORR and the airport?`,
    a: `${l.title} is about ${l.distanceOrrKm} km from the nearest Outer Ring Road exit and roughly ${l.distanceAirportKm} km from Rajiv Gandhi International Airport, Shamshabad. ${l.connectivity[0]}.`,
  });

  const intentFaq: Record<string, { q: string; a: string }> = {
    availability: {
      q: `Are ${noun} readily available in ${l.title} right now?`,
      a: `Yes. We currently track multiple active ${isLand(t) ? 'ventures with plots of 150–500 sq. yd.' : 'projects with units at different stages — from launch pricing to ready-to-move'} in and around ${l.title}. Book a free site visit and we will show you every shortlisted option in one trip.`,
    },
    appreciation: {
      q: `Is ${l.title} good for a 5-year investment horizon?`,
      a: `${l.growthDrivers[0]}. Historically, corridors with this kind of committed infrastructure have appreciated strongly over 5+ year holds — though real estate is a long-term asset and past trends are not a guarantee. We recommend a minimum 3–5 year horizon.`,
    },
    budget: {
      q: `What is the minimum budget for ${noun} in ${l.title}?`,
      a: isLand(t)
        ? `A 150 sq. yd. plot at the entry price of ${fmt(l.priceMin)}/sq yd works out to roughly ${fmt(l.priceMin * 150)} plus registration charges (about 7.5% in Telangana). Bank plot loans can fund up to 70–75% for approved layouts.`
        : `Entry pricing for ${noun} in this belt starts at the lower end of ${t.priceBand}, plus about 7.5% stamp duty and registration${t.slug === 'ready-to-move-flats' ? ' (no GST, since these are completed units)' : ' and applicable GST for under-construction units'}. Home loans typically cover 80–90% of the agreement value.`,
    },
    shortlist: {
      q: `How do you decide which ${isLand(t) ? 'ventures' : 'projects'} make your "best" list for ${l.title}?`,
      a: `Four filters: (1) approval and title verified against official records${isLand(t) ? '' : ', including RERA registration'}, (2) developer delivery track record, (3) pricing within the realistic market band of ${priceBandText(c)}, and (4) our own site inspection of ${isLand(t) ? 'roads, drainage and development quality' : 'construction quality, amenities and handover standards'}.`,
    },
    premium: {
      q: `How much extra do premium ${isLand(t) ? 'positions' : 'units'} cost in ${l.title}?`,
      a: isLand(t)
        ? `Corner, park-facing and 60-ft-road-facing plots typically carry a 5–15% premium over the base rate of ${fmt(l.priceMin)}–${fmt(l.priceMax)}/sq yd. Because only a few exist per layout, they also resell fastest.`
        : `Corner units, higher floors and park/club-facing positions typically carry a 5–12% premium over base pricing (${t.priceBand}). Supply of these units is limited per project, which is also why they resell and rent the fastest.`,
    },
  };
  faqs.push(intentFaq[c.intent.angle]);

  faqs.push({
    q: `Can I get a bank loan for ${noun} in ${l.title}?`,
    a: isLand(t)
      ? `${t.slug === 'hmda-plots' || t.slug === 'dtcp-plots' || t.slug === 'gated-community-plots' ? 'Yes — leading banks and HFCs fund HMDA/DTCP-approved layouts, usually up to 70–75% of the agreement value.' : 'For approved layouts, yes — banks typically fund up to 70–75%. For unapproved land, institutional loans are generally not available, which is why we recommend approved inventory.'} We assist with the loan file at no extra cost.`
      : `Yes. RERA-registered ${t.kind === 'flat' ? 'apartment' : 'villa'} projects qualify for standard home loans of 80–90% of the agreement value from all major banks and HFCs, at home-loan (not plot-loan) interest rates. We assist with the loan file at no extra cost.`,
  });

  return faqs;
}

/* ---------- internal links ---------- */
export interface RelatedLink {
  href: string;
  label: string;
}

export function relatedLinks(c: Combo, allCombos: Combo[]): RelatedLink[] {
  const links: RelatedLink[] = [];
  // Same type, other locations
  allCombos
    .filter((x) => x.type.slug === c.type.slug && x.intent.slug === c.intent.slug && x.location.slug !== c.location.slug)
    .slice(0, 3)
    .forEach((x) => links.push({ href: pathFor(x), label: h1For(x) }));
  // Same location, other types (mix categories for cross-sell: plot ↔ flat ↔ villa)
  allCombos
    .filter((x) => x.location.slug === c.location.slug && x.intent.slug === 'buy' && x.type.slug !== c.type.slug)
    .slice(0, 4)
    .forEach((x) => links.push({ href: pathFor(x), label: h1For(x) }));
  // Location hub page
  links.push({ href: `/locations/${c.location.slug}/`, label: `${c.location.title} area guide` });
  return links;
}
