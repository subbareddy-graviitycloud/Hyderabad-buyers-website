# Hyderabad Property Advisors — Buyer Lead Generation Website

A production-ready **Astro + TypeScript + Tailwind CSS** static site built for one goal: converting property buyers in Hyderabad's southern corridor into enquiries — via calls, WhatsApp messages, and site-visit bookings. Inventory is weighted to buyer demand: **~40% plots & land, ~40% flats, ~20% villas**.

**759 pages generated today** from 9 locations × 17 property types × 5 buyer intents across three SEO hubs (`/plots/`, `/flats/`, `/villas/`), plus location guides, property pages, a smart-search page, buyer guides and curated intent pages. Scales to 10,000+ pages by adding content files — no code changes.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
```

## ⚠️ Before going live — 4 required edits

1. **Your domain** — in `astro.config.mjs` (`site:`), `src/data/site.ts` (`url:`) and `public/robots.txt` (sitemap line). Canonicals, OG URLs and the sitemap all derive from this.
2. **Your contact details** — `src/data/site.ts`: phone, WhatsApp number, email, address, social links. Every CTA on the site reads from this one file.
3. **Lead form delivery** — get a free access key at [web3forms.com](https://web3forms.com) and paste it into `web3formsKey` in `src/data/site.ts`. Submissions then arrive in your email inbox. **Until you do this, forms fall back to opening WhatsApp with the enquiry pre-filled** — leads are never lost, but email delivery is better for record-keeping.
4. **Verify sample content** — location facts, prices, employer/school/hospital names and property data are realistic *samples*. Verify and update every figure against current ground reality before publishing; you are responsible for the accuracy of claims on your site.

---

## Project structure

```
src/
├── content/                  ← EDIT CONTENT HERE (no code needed)
│   ├── locations/            9 area guides (markdown + frontmatter)
│   ├── properties/           16 sample ventures (plots, flats, villas, farm & commercial)
│   └── blog/                 10 buyer guides
├── data/
│   ├── site.ts               contact info, brand, form key (single source of truth)
│   ├── propertyTypes.ts      17 property categories: plots, land, flats, villas, houses (drives pSEO)
│   ├── testimonials.ts
│   └── homeFaqs.ts
├── lib/
│   ├── pseo.ts               programmatic SEO engine (titles, copy, FAQs, links)
│   └── schema.ts             JSON-LD helpers (FAQ, Article, Product, WebPage)
├── components/               Navbar, Footer, LeadForm, PropertyCard, LocationCard,
│                             FAQ, Testimonials, CTABanner, Breadcrumbs,
│                             FloatingCTAs (WhatsApp/call + sticky mobile bar),
│                             InvestmentCalculator
├── layouts/Layout.astro      SEO head, OG/Twitter, canonical, Org schema
└── pages/
    ├── index.astro                       homepage funnel
    ├── locations/[slug].astro            7 area guide pages
    ├── properties/[slug].astro           property detail pages
    ├── plots/[slug].astro                ★ ~200 programmatic intent pages
    ├── blog/[slug].astro                 buyer guides
    ├── plots-near-orr-hyderabad.astro    curated intent page (copy to add more)
    ├── best-investment-plots-near-hyderabad.astro
    ├── contact.astro · thank-you.astro · 404.astro
```

---

## Adding content (no code changes)

### New location → ~30 new pages automatically
Create `src/content/locations/shadnagar.md` following any existing file's frontmatter. On next build you get: a location guide page, ~28 programmatic pages (`/plots/buy-hmda-plots-in-shadnagar/` etc.), footer links, form dropdown option, and sitemap entries.

### New property
Create a file in `src/content/properties/`. Set `location:` to a location slug and `type:` to a property-type slug. `featured: true` surfaces it on the homepage.

### New blog post
Create a file in `src/content/blog/` with `title`, `description`, `pubDate`.

### New property type → ~35 new pages
Add an object to `src/data/propertyTypes.ts` (include the `buyerFaq` — it feeds page FAQs and FAQ schema).

### New buyer intent → ~40 new pages
Add to `INTENTS` in `src/lib/pseo.ts` and give it copy in `introFor()`/`faqsFor()`.

### Scaling to 10,000+ pages
Current math: intents × types × locations. 10 intents × 8 types × 130 locations ≈ 10,000 pages. Astro builds this site at ~40 pages/second, so 10k pages ≈ a few minutes. Recommendations at that scale:
- Keep enriching per-location data — unique facts are what make generated pages rank, not volume.
- Consider `sitemap` integration's default 45k-URL splitting (already handled).
- Prune combinations with no search demand rather than generating everything.

---


---

## Categories, badges & smart search

**Three SEO hubs.** Every `{intent} {type} in {location}` page lives under the hub matching its `kind` in `src/data/propertyTypes.ts`: plots & land → `/plots/…`, flats → `/flats/…`, villas & houses → `/villas/…`. The hub index pages (`/plots/`, `/flats/`, `/villas/`) double as "Plots/Flats/Villas in Hyderabad" landing pages.

**Property frontmatter now supports both pricing models:**

```yaml
# plots & land
category: "plot"          # or "land"
pricePerSqYd: 24000
plotSizesSqYd: [167, 200]

# flats, villas, houses
category: "flat"          # or "villa" / "house"
priceTotalMin: 4800000    # ₹ absolute
priceTotalMax: 6400000
bedrooms: [2, 3]
areaSqFt: [1080, 1710]
readyToMove: true
approval: "RERA"          # HMDA | DTCP | Panchayat | GHMC | RERA
```

**Merchandising toggles** (buyer-psychology badges, rendered on cards, "Today's Best Offers" and "New Arrivals" homepage sections, and the search page's "Deals only" filter):

```yaml
featured: true      newArrival: true     hotDeal: true
limitedOffer: true  priceReduced: true   recommended: true
unitsLeft: 2        # renders "Only 2 units left" — use honestly
```

**Smart search** (`/search/`) filters live inventory by category, location, budget, bedrooms, gated, ready-to-move and deals — rendered server-side for SEO, filtered instantly client-side with ~2 KB of JS.

---

## Upgrade path: admin dashboard, database & AI generation

This site deliberately ships **without a database or login** — Astro Content Collections are the "database", edited as markdown and deployed by `git push`. That is the fastest, cheapest, most reliable setup for a lead-gen site run by one team, and nothing about the URL structure changes if you upgrade later. When property volume or non-technical editors demand it:

1. **CMS first (recommended next step, ~1 day):** point a git-based CMS (Decap CMS, TinaCMS, or PagesCMS) at `src/content/` — you get an admin UI with add/edit/delete, draft/publish, image upload and the existing toggles, with zero code changes to the site.
2. **Database (Supabase + Drizzle):** create `properties`, `locations`, `leads` tables mirroring the frontmatter schema; swap the `glob()` loaders in `src/content.config.ts` for Astro's `experimental` live loaders or a build-time fetch from Supabase; keep the same Zod schemas so every page keeps working. Add Supabase Auth for admin login and point the lead forms at a Supabase Edge Function instead of Web3Forms to store leads with source-page attribution.
3. **AI content generation:** at upload time, call an LLM API from your admin/Edge Function to draft the SEO title, meta description, description, buyer highlights, FAQs, WhatsApp text and social caption into editable fields (never auto-publish — review first). The deterministic pSEO engine in `src/lib/pseo.ts` stays as the fallback so pages are never blank.
4. **Rendering at 100k+ pages:** switch `astro.config.mjs` to `output: 'hybrid'` on Vercel/Cloudflare, prerender the highest-traffic combos and serve the long tail on-demand with caching.

The folder structure, URL scheme and components already assume this trajectory — nothing gets thrown away.

## SEO implementation (all included)

- Unique meta title, description and H1 per page (deterministic variation in `lib/pseo.ts`)
- Canonical URLs, Open Graph, Twitter cards on every page
- XML sitemap (`/sitemap-index.xml`) + `robots.txt`
- JSON-LD: RealEstateAgent/Organization (site-wide), FAQPage, BreadcrumbList, Article (blog), Product with price (properties), WebPage
- Breadcrumbs (visible + schema), deep internal linking (footer hubs, related-search blocks, type chips on location pages)
- Semantic HTML, lazy-loaded images and map iframes, `display=swap` fonts

## Performance
Static HTML with near-zero JS: only the lead-form enhancement and the investment calculator ship scripts (a few KB, inlined). No frameworks on the client. Images are lightweight SVGs (replace with real photos as `.webp`, keep `loading="lazy"` and width/height attributes). This architecture routinely scores 95+ on Lighthouse; re-test after adding real photography and any analytics scripts.

## Deployment

**Cloudflare Pages:** connect the repo → framework preset *Astro* → build command `npm run build` → output `dist`.

**Vercel:** import the repo; Astro is auto-detected. Zero config.

Both are free-tier friendly for this traffic profile.

## Replacing placeholder images
Drop real photos into `public/images/` and reference them from property frontmatter (`image: "/images/my-venture.webp"`). Recommended: 1200×675 WebP, under 150 KB. The default social share card is `public/images/og-default.png` (1200×630, generated from the logo artwork); per-page images override it via the `ogImage` prop.

## Compliance notes
- Prices shown are labelled indicative; keep them current.
- If you operate as an agent, check RERA (TG RERA) registration requirements for advertising and add your registration number to the footer.
- The thank-you page is `noindex` and disallowed in robots.txt.
