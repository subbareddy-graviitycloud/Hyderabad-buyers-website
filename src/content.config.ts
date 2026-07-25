import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * LOCATIONS — one markdown file per micro-market.
 * Add a new file in src/content/locations/ and every programmatic
 * page, dropdown and internal link for it is generated automatically.
 */
const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    // Guide price band in ₹ per sq. yd. (plots/land)
    priceMin: z.number(),
    priceMax: z.number(),
    distanceOrrKm: z.number(),
    distanceAirportKm: z.number(),
    growthDrivers: z.array(z.string()),
    connectivity: z.array(z.string()),
    employers: z.array(z.string()),
    schools: z.array(z.string()),
    hospitals: z.array(z.string()),
    metro: z.string(),
    mapQuery: z.string(), // used for the embedded Google Map
    featured: z.boolean().default(false),
    order: z.number().default(99),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

/**
 * PROPERTIES — live inventory. One markdown file per project/venture.
 * Covers plots, flats, villas, houses and land parcels.
 */
const properties = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/properties' }),
  schema: z.object({
    title: z.string(),
    location: z.string(), // slug of a location entry
    type: z.string(), // slug of a property type (see src/data/propertyTypes.ts)
    /** plot | land | flat | villa | house — drives card layout & search filters */
    category: z.enum(['plot', 'land', 'flat', 'villa', 'house']).default('plot'),

    /* --- pricing: plots/land use per-sq-yd; flats/villas use total range --- */
    pricePerSqYd: z.number().optional(),
    priceTotalMin: z.number().optional(), // ₹ absolute, e.g. 4500000
    priceTotalMax: z.number().optional(),

    /* --- sizes --- */
    plotSizesSqYd: z.array(z.number()).default([]),
    bedrooms: z.array(z.number()).default([]), // e.g. [2, 3]
    areaSqFt: z.array(z.number()).default([]), // built-up range, e.g. [1100, 1850]

    approval: z.enum(['HMDA', 'DTCP', 'Panchayat', 'GHMC', 'RERA']),
    gated: z.boolean().default(false),
    readyToMove: z.boolean().default(false),
    facing: z.array(z.string()).default([]),
    features: z.array(z.string()),
    image: z.string().optional(),
    status: z.enum(['Available', 'Few Plots Left', 'Few Units Left', 'Sold Out']).default('Available'),

    /* --- merchandising toggles (buyer-psychology badges) --- */
    featured: z.boolean().default(false),
    newArrival: z.boolean().default(false),
    hotDeal: z.boolean().default(false),
    limitedOffer: z.boolean().default(false),
    priceReduced: z.boolean().default(false),
    recommended: z.boolean().default(false),
    /** e.g. 2 → shows "Only 2 units left" (manual toggle, use honestly) */
    unitsLeft: z.number().optional(),
  }),
});

/**
 * BLOG — buyer-education articles that rank and feed the funnel.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Hyderabad Property Advisors'),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
  }),
});

export const collections = { locations, properties, blog };
