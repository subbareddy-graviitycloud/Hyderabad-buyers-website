/**
 * Property categories. Each entry powers:
 *  - a card on the homepage
 *  - programmatic pages: {intent} {type} in {location}
 * Add a new object here and dozens of pages are generated on next build.
 *
 * `kind` decides the URL hub and the copy engine:
 *   plot/land   -> /plots/...  (prices quoted per sq. yd. from location data)
 *   flat        -> /flats/...  (prices quoted from `priceBand`)
 *   villa/house -> /villas/... (prices quoted from `priceBand`)
 */
export type PropertyKind = 'plot' | 'land' | 'flat' | 'villa' | 'house';

export interface PropertyType {
  slug: string;
  name: string; // plural, title case — used in H1s
  singular: string;
  kind: PropertyKind;
  blurb: string; // one-liner for cards
  detail: string; // paragraph used inside programmatic pages
  /** Human price band for non-plot kinds, e.g. "₹45–75 lakh for 2–3 BHK units" */
  priceBand?: string;
  buyerFaq: { q: string; a: string };
}

export const PROPERTY_TYPES: PropertyType[] = [
  /* ---------------- PLOTS & LAND (40% of the funnel) ---------------- */
  {
    slug: 'hmda-plots',
    name: 'HMDA Plots',
    singular: 'HMDA plot',
    kind: 'plot',
    blurb: 'Layouts approved by the Hyderabad Metropolitan Development Authority — the safest title you can buy.',
    detail:
      'HMDA-approved layouts go through scrutiny of land title, master-plan land use, road widths, open-space reservation and mortgage of plots in favour of the authority. That is why banks lend readily against them and why resale is faster than unapproved land.',
    buyerFaq: {
      q: 'How do I verify an HMDA approval is genuine?',
      a: 'Every genuine layout has an LP (Layout Permission) number. Check it on the official HMDA-DPMS portal, match the approved plan with the plot markings on the ground, and cross-check the survey number on Dharani before paying any advance. We share the LP number and approved plan copy for every project we list.',
    },
  },
  {
    slug: 'open-plots',
    name: 'Open Plots',
    singular: 'open plot',
    kind: 'plot',
    blurb: 'Clear-title open land in fast-appreciating survey numbers — build now or hold.',
    detail:
      'Open plots give you the most flexibility: hold them as land-bank, build when you are ready, or resell once infrastructure catches up. The value driver is location and title cleanliness, so we shortlist only plots with clear link documents and current EC.',
    buyerFaq: {
      q: 'What documents should I check before buying an open plot?',
      a: 'At minimum: mother deed and link documents for 30 years, latest Encumbrance Certificate, Dharani pattadar passbook of the seller, layout approval copy (LP number), and property tax / NALA conversion receipts where applicable. We provide a complete document set for legal vetting before you book.',
    },
  },
  {
    slug: 'dtcp-plots',
    name: 'DTCP Plots',
    singular: 'DTCP plot',
    kind: 'plot',
    blurb: 'DTCP-approved layouts — bank-loanable, budget-friendlier than the HMDA belts.',
    detail:
      'DTCP approvals apply to layouts outside the HMDA jurisdiction, checked by the Directorate of Town & Country Planning for land use, road widths and open space. In the outer growth ring — along the Srisailam Highway and beyond Maheshwaram — DTCP ventures are often the best-value approved inventory, and banks fund them just like HMDA layouts.',
    buyerFaq: {
      q: 'Is a DTCP plot as safe as an HMDA plot?',
      a: 'Both are statutory approvals; the difference is jurisdiction, not safety. What matters is that the LP number is genuine, the layout matches the approved plan and the title chain is clean. We verify all three for every DTCP venture we list, and banks lend against approved DTCP layouts on the same terms.',
    },
  },
  {
    slug: 'premium-plots',
    name: 'Premium Plots',
    singular: 'premium plot',
    kind: 'plot',
    blurb: 'Large-size, corner and park-facing plots in flagship ventures.',
    detail:
      'Premium plots — corner plots, park-facing plots, 60-ft-road-facing plots and large 300+ sq. yd. sizes — consistently appreciate faster than standard inventory and command a resale premium of 10–20% in the same layout.',
    buyerFaq: {
      q: 'Are corner and park-facing plots worth the premium?',
      a: 'Usually yes. In Hyderabad layouts, corner and park-facing plots are typically priced 5–10% higher at launch but resell 10–20% higher because supply is limited — only a handful exist per venture. For end-use they also give better ventilation and frontage.',
    },
  },
  {
    slug: 'investment-plots',
    name: 'Investment Plots',
    singular: 'investment plot',
    kind: 'plot',
    blurb: 'Entry-priced plots positioned ahead of announced infrastructure.',
    detail:
      'Investment plots are chosen for one thing: appreciation. We track announced infrastructure — Regional Ring Road alignment, Future City zoning, Metro Phase II corridors, industrial parks — and shortlist ventures priced before that infrastructure is delivered.',
    buyerFaq: {
      q: 'What returns can plots near Hyderabad realistically give?',
      a: 'Past performance in corridors like Adibatla and Maheshwaram has ranged widely, and no honest advisor guarantees returns. The pattern that repeats: plots bought before an infrastructure trigger (ORR earlier, now RRR and Future City) have historically outperformed city apartments over 5–10 year holds. Buy with a horizon of at least 3–5 years.',
    },
  },
  {
    slug: 'residential-plots',
    name: 'Residential Plots',
    singular: 'residential plot',
    kind: 'plot',
    blurb: 'Vastu-friendly plots in liveable layouts — build your home, not just wealth.',
    detail:
      'Residential plots are for buyers who intend to build. We weight our shortlist towards layouts with completed internal roads, drainage, electricity and water connections, and neighbourhoods where schools, hospitals and daily needs already exist within a 15-minute drive.',
    buyerFaq: {
      q: 'When can I start construction after buying?',
      a: 'In an approved layout you can apply for a building permission immediately after registration and mutation. Most of our residential layouts have ready internal roads and electricity, so construction can typically begin within 30–60 days of purchase.',
    },
  },
  {
    slug: 'gated-community-plots',
    name: 'Gated Community Plots',
    singular: 'gated community plot',
    kind: 'plot',
    blurb: 'Compound-walled, secure ventures with parks, clubhouse and maintained roads.',
    detail:
      'Gated community plots combine land appreciation with apartment-style living standards: compound wall, security, avenue plantation, parks, and in flagship projects a clubhouse. Maintenance is handled by the association, which protects the layout\u2019s look — and its resale value.',
    buyerFaq: {
      q: 'What are the maintenance charges in a gated plot community?',
      a: 'Typically ₹1–3 per sq. yd. per month depending on amenities, collected by the owners\u2019 association or developer. Some ventures collect 2–5 years of maintenance upfront at registration — we disclose this in the cost sheet before you book.',
    },
  },
  {
    slug: 'farm-lands',
    name: 'Farm Lands',
    singular: 'farm land',
    kind: 'land',
    blurb: 'Managed farm plots on the Srisailam Highway belt — weekend use plus land-bank.',
    detail:
      'Farm land near Hyderabad works as a lifestyle-plus-investment asset: quarter-acre to one-acre parcels, often in managed communities with fencing, bore wells, plantation and caretaking. Agricultural land also carries different registration costs and holding rules, so title diligence matters even more here.',
    buyerFaq: {
      q: 'Can anyone buy agricultural land in Telangana?',
      a: 'Telangana does not restrict farm land purchase to farmers, unlike some states. Registration happens through Dharani for agricultural parcels. Key checks: pattadar passbook of the seller, survey-number extent match, no assigned/ceiling land history, and clear access road. We verify all of this before listing a farm venture.',
    },
  },
  {
    slug: 'commercial-land',
    name: 'Commercial Land',
    singular: 'commercial plot',
    kind: 'land',
    blurb: 'Highway-facing, commercial-zoned parcels for showrooms, fuel stations, warehousing and rental yield.',
    detail:
      'Commercial land on the Srisailam Highway and around Future City serves businesses that follow the population: fuel stations, showrooms, convenience retail, warehousing and hospitality. Frontage width, road classification and land-use zoning drive value far more than raw extent.',
    buyerFaq: {
      q: 'What should I check before buying commercial land?',
      a: 'Confirm the master-plan land use (commercial/mixed), frontage and approach-road width, service-road access on highways, and any building-line setbacks from the highway authority. Commercial conversion (NALA) status and clear title complete the checklist — we compile all of this per parcel.',
    },
  },

  /* ---------------- FLATS & APARTMENTS (40% of the funnel) ---------------- */
  {
    slug: 'flats',
    name: 'Flats',
    singular: 'flat',
    kind: 'flat',
    blurb: 'RERA-registered apartments in the airport–Adibatla belt — compact 2 BHKs to spacious 3 BHKs.',
    priceBand: '₹45 lakh–₹1.1 crore for 2–3 BHK units',
    detail:
      'Apartment demand south of the ORR is driven by people who work here — TCS Adibatla, the aerospace SEZ, airport-linked businesses — and by investors chasing rental yield near employment. We list only RERA-registered projects and verify the builder\u2019s delivery record, approvals and carpet-area math before recommending any tower.',
    buyerFaq: {
      q: 'What should I verify before booking a flat?',
      a: 'Five things: the RERA registration number (check it on the TG RERA portal), the sanctioned building plan, the land title underneath the project, the carpet area in the agreement (not just saleable area), and the builder\u2019s past delivery record. We share this file for every project we list.',
    },
  },
  {
    slug: '2-bhk-flats',
    name: '2 BHK Flats',
    singular: '2 BHK flat',
    kind: 'flat',
    blurb: 'The most-searched home in Hyderabad — compact, loan-friendly, easy to rent out.',
    priceBand: '₹45–70 lakh for 1,050–1,300 sq. ft.',
    detail:
      '2 BHK flats are the workhorse of the Hyderabad market: the easiest ticket size for first-time buyers, the fastest to rent near employment hubs, and the most liquid on resale. In the southern corridor they price meaningfully below the west-Hyderabad market for comparable specifications.',
    buyerFaq: {
      q: 'What does a 2 BHK cost in the southern corridor versus west Hyderabad?',
      a: 'In the Adibatla–Tukkuguda–Maheshwaram belt, 2 BHK units in RERA projects typically range ₹45–70 lakh, versus ₹80 lakh–1.2 crore for comparable flats around Gachibowli. The trade-off is commute today for value and growth as jobs shift south — which is exactly the bet many buyers here are making.',
    },
  },
  {
    slug: '3-bhk-flats',
    name: '3 BHK Flats',
    singular: '3 BHK flat',
    kind: 'flat',
    blurb: 'Family-sized homes with the corridor\u2019s best value per square foot.',
    priceBand: '₹65 lakh–₹1.1 crore for 1,450–1,900 sq. ft.',
    detail:
      '3 BHK flats suit families planning to stay, not just invest: an extra bedroom for parents or work-from-home, larger balconies, and better long-term liveability. In the southern corridor the price gap between a 2 BHK and a 3 BHK is smaller than anywhere else in Hyderabad, which is why upgraders dominate this segment.',
    buyerFaq: {
      q: 'Is it better to buy a 3 BHK now or upgrade later?',
      a: 'If your budget stretches to it, buying the 3 BHK now usually wins: you pay one set of registration charges instead of two, avoid resale friction on the 2 BHK, and lock today\u2019s corridor pricing. The exception is if the larger EMI would strain you — a comfortable 2 BHK beats a stressful 3 BHK.',
    },
  },
  {
    slug: 'ready-to-move-flats',
    name: 'Ready to Move Flats',
    singular: 'ready-to-move flat',
    kind: 'flat',
    blurb: 'Completed, OC-received apartments — zero construction risk, no GST, move in this month.',
    priceBand: '₹50 lakh–₹1 crore for completed 2–3 BHK units',
    detail:
      'Ready-to-move flats remove the two biggest risks of buying under construction: delivery delay and specification changes. You inspect the actual unit, verify the Occupancy Certificate, save the 5% GST that applies to under-construction sales, and start living (or earning rent) immediately after registration.',
    buyerFaq: {
      q: 'Why is there no GST on ready-to-move flats?',
      a: 'GST applies to the sale of under-construction property as a supply of service. Once a project has its Occupancy/Completion Certificate, the sale is a transfer of immovable property and attracts only stamp duty and registration — saving you 5% of the agreement value compared to booking the same flat before completion.',
    },
  },

  /* ---------------- VILLAS & HOUSES (20% of the funnel) ---------------- */
  {
    slug: 'villas',
    name: 'Villas',
    singular: 'villa',
    kind: 'villa',
    blurb: 'Independent living in gated communities — private walls, your own terrace, corridor pricing.',
    priceBand: '₹1.3–2.5 crore for 3–4 BHK villas',
    detail:
      'Villas in the southern corridor deliver what west-Hyderabad buyers pay double for: an independent home with private parking, garden strip and terrace, inside a secure gated community. Land share is registered in your name, so you own appreciating land — not just built-up area.',
    buyerFaq: {
      q: 'What is the advantage of a villa over a flat at the same budget?',
      a: 'Land ownership. In a villa your registered land share is typically 130–300 sq. yd. — an appreciating asset independent of the building. Flats give convenience and lower maintenance; villas give privacy, expandability and land-driven appreciation. In this corridor, villa pricing is close enough to large-flat pricing that many buyers switch.',
    },
  },
  {
    slug: 'luxury-villas',
    name: 'Luxury Villas',
    singular: 'luxury villa',
    kind: 'villa',
    blurb: 'Flagship gated villas — 4 BHK+, clubhouse living, triple-height spaces, smart homes.',
    priceBand: '₹2.5–5 crore for 4–5 BHK villas',
    detail:
      'The luxury villa market south of the airport serves senior professionals, NRIs and business owners who want space that west Hyderabad can no longer offer at any reasonable price: 300–500 sq. yd. villa plots, private elevators, home theatres and full clubhouse ecosystems, twenty minutes from the airport.',
    buyerFaq: {
      q: 'Are luxury villas here a good NRI investment?',
      a: 'NRIs are a large share of buyers in this segment: the airport is 15–25 minutes away, gated communities handle maintenance and rentals while you are abroad, and the registered land share preserves value. Purchases route through NRE/NRO accounts with standard FEMA compliance — we coordinate the paperwork end to end.',
    },
  },
  {
    slug: 'gated-community-villas',
    name: 'Gated Community Villas',
    singular: 'gated community villa',
    kind: 'villa',
    blurb: 'Secure villa communities with parks, security and association-managed streets.',
    priceBand: '₹1.3–3 crore for 3–4 BHK villas',
    detail:
      'A gated villa community gives you the independence of your own house with the security and upkeep of an apartment complex: manned gates, CCTV, association-maintained roads and parks, and a like-minded neighbourhood. Resale in established gated communities consistently outperforms standalone houses in the same area.',
    buyerFaq: {
      q: 'What are typical maintenance charges in a villa community?',
      a: 'Expect ₹3–6 per sq. ft. of built-up area per month depending on amenities — covering security, common-area upkeep, parks and clubhouse. Some developers collect 1–2 years upfront at handover. We include the maintenance schedule in the cost sheet before you book.',
    },
  },
  {
    slug: 'independent-houses',
    name: 'Independent Houses',
    singular: 'independent house',
    kind: 'house',
    blurb: 'Standalone homes on your own registered plot — full freedom, no association rules.',
    priceBand: '₹80 lakh–₹2 crore depending on plot size and build',
    detail:
      'An independent house means the land and the building are entirely yours: extend a floor, rent a portion, redevelop later. In the southern corridor, buying a plot and building often costs less per square foot than buying a finished villa — and several of our listed layouts have construction-ready plots with builder tie-ups.',
    buyerFaq: {
      q: 'Is it cheaper to buy a house or build one on a plot?',
      a: 'Building usually wins on cost: an approved plot plus ₹2,000–2,600/sq. ft. construction typically undercuts a comparable finished house by 10–20%, and you control the specification. Buying finished wins on speed and certainty. We can show you both options in the same visit so you can compare real numbers.',
    },
  },
];

export function getType(slug: string): PropertyType | undefined {
  return PROPERTY_TYPES.find((t) => t.slug === slug);
}

/** URL hub for a type's programmatic pages: /plots, /flats or /villas */
export function hubFor(kind: PropertyKind): string {
  if (kind === 'flat') return '/flats';
  if (kind === 'villa' || kind === 'house') return '/villas';
  return '/plots';
}
