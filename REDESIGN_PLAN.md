# Mission
Turn this open-source spa template into a redesign concept for **Sasinan Thai Massage & Spa** (Sherwood, Brisbane).
Current site: https://www.sasinanthaispa.com.au/

# Detailed Implementation Plan: Website Redesign for Sasinan Thai Massage & Spa (Sherwood, Brisbane)

> **Directive for the Implementing Model:**
> This plan is written for direct execution on the current repository (`bloom-spa` built with Next.js 16 + React 19 + Tailwind CSS v4).
> **Strict Rule:** Adhere literally to the documented sources of truth below. Do not invent any services, prices, hours, awards, statistics, reviewer names, or ratings that do not exist on their current website (`https://www.sasinanthaispa.com.au/`) or in `content/reviews.md`.

---

## 1. Non-Negotiable Goals & Boundaries

1. **Completely remove any trace of the `Bloom Spa` template:** No text, environment variables, logos, currency (`RWF`), city (`Kigali` / `Kibagabaga`), Unsplash/Pexels links, or internal booking forms may remain.
2. **Authentic Brand Identity of the Venue:** Dark mahogany/wood brown + warm Thai gold + warm silky ivory + the golden Bodhi/Money tree emblem (`public/images/moneytree.png`) + real project photography.
3. **One-Click Booking via Fresha:**
   - Approved link (extracted directly from `scripts/script.js` on their current website):
     `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`
   - The `Book Now` button must appear **immediately on the homepage above the fold** without scrolling and without delay, in the **sticky header** on every page, in a **fixed bottom bar on mobile**, and inside every service card/page.
   - **Do not build an internal booking system.**
4. **Effortless Mobile Scanning & Treatment Comparison:** Group the long menu (25 services and packages) into clear categories + search/filtering + quick comparison of durations and prices inside each card and within a structured pricing table.
5. **Fix All Bugs from the Current Website:** Fix broken and incorrect links, remove duplicate text, correct spelling and encoding errors, and standardize contradictory durations and prices.
6. **Remove Unsubstantiated Health Claims:** Sanitize the copy for `Remedial`, `Cupping`, `Head`, `Foot`, and `Ear Candling` from any claims of curing or treating medical conditions.
7. **Showcase Reputation via 4 Authentic Reviews from `content/reviews.md`:** Display the four reviews **word-for-word** without any editing or fabrication, along with a link to all reviews on Google Maps.
8. **Mandatory Notice:** Clearly retain the notice stating that no services of a sexual nature are provided:
   `"Sasinan Thai Spa does NOT provide any services of a sexual nature and asks all our valued clients to respect all our staff."`
9. **Strong Local SEO + Concept No-Index Protection:** Prepare complete local SEO elements (Sherwood, Brisbane) in the code and structured data, while keeping the site **unindexed (`noindex, nofollow` + `Disallow: /`)** and clearly marked with a badge indicating it is an **unofficial proposed redesign concept**.

---

## 2. Sources of Truth (Approved Data)

### A. Business & Contact Information (from `sasinanthaispa.com.au` and `content/reviews.md`)
- **Business Name:** `Sasinan Thai Massage & Spa` (also referred to simply as: `Sasinan Thai Spa`)
- **Address:** `Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075, Australia`
- **Phone:** `0413 766 355` (`tel:+61413766355`)
- **Email:** `sasinanthaispa@gmail.com` (`mailto:sasinanthaispa@gmail.com`)
- **Facebook:** `https://www.facebook.com/sasinanthaispa`
- **External Booking (Fresha):** `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`
- **Opening Hours:**
  - `Monday – Saturday`: `9:00 am – 6:00 pm` (`09:00-18:00`)
  - `Sunday`: `10:00 am – 6:00 pm` (`10:00-18:00`)
- **Currency:** `AUD` (`$` — Australian Dollar)
- **Coordinates & Google Maps:**
  - Latitude/Longitude: `-27.5319607`, `152.9786621`
  - Embed URL (`iframe` from current `contact.html`):
    `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3537.983855866297!2d152.97866207597102!3d-27.531960676283557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b9151e0787ec2ad%3A0x5f05c9b40cacd81b!2sSasinan%20Thai%20Spa!5e0!3m2!1sen!2sau!4v1751254759941!5m2!1sen!2sau`
  - Google Maps Place & Reviews URL (cleaned from `content/reviews.md`):
    `https://www.google.com/maps/place/Sasinan+Thai+Spa/@-27.5316631,152.9812627,17z/data=!3m1!4b1!4m6!3m5!1s0x6b9151e0787ec2ad:0x5f05c9b40cacd81b!8m2!3d-27.5316631!4d152.9812627!16s%2Fg%2F11cryd5qdx`
- **Additional Verified Facts (mention without exaggeration):**
  - The specialist therapist for Remedial Therapy is named **Dean**.
  - **Private Health Fund Rebates Available** (for eligible Remedial Therapy treatments).
  - Overall verified Google rating in `content/reviews.md`: **4.8 / 5** from **160 reviews** (`160 Google reviews`).

### B. Image & Asset Management in `public/images/`
Every existing file in `public/images/` has been audited and must be allocated precisely as follows:

1. **Logo & Primary Emblem:**
   - `public/images/moneytree.png` (1.98 MB — high resolution on a white background).
   - **Technical Task for Logo:** The background is currently white rather than transparent. Create a clean version with a transparent background (e.g., extracting the alpha channel / clean SVG of the golden tree with the title leaf, or programmatically removing the white background and saving `public/images/sasinan-tree.png` or SVG) so the golden logo renders crisply over both dark (`#2B140F`) and light (`#FAF6EE`) backgrounds. Also update `public/favicon.svg` to reflect the golden tree or a golden `S` with the leaf motif.
2. **Hero Image & Open Graph (OG):**
   - `public/images/Hero.webp` (warm linen towel + orchid flower + basalt stone + eucalyptus sprig, clean with no text) → Use in `src/components/sections/Hero.tsx` and as the default `ogImage`.
3. **Clean Photographs from `public/images/facebook/` (free of promotional poster text):**
   - `public/images/facebook/788438723_1599292331794635_4325161768094017562_n.png` (oil back massage with wooden candle and hot basalt stones) → For oil/hot stone massages, relaxation packages, and the Gallery.
   - `public/images/facebook/925808184_28493948533611626_7116264990117244785_n.png` (gentle facial care and massage) → For `Beautifying Facial`, skincare/ladies packages, and the Gallery.
   - `public/images/facebook/935794254_2161529394468568_3363692402008156551_n.png` (deep therapeutic pressure on neck, shoulders, and upper back) → For `Neck, Back and Shoulder Massage`, `Traditional Thai Massage`, `Remedial Therapy`, and the Gallery.
4. **Authentic Photos from Their Current Website (`sasinanthaispa.com.au/images/`) Recommended for Local Copying to `public/images/`:**
   - `https://www.sasinanthaispa.com.au/images/front.jpg` (337 KB — actual storefront at `4/675 Sherwood Rd` with signage) → For the `LocationCta` section / `contact` page.
   - `https://www.sasinanthaispa.com.au/images/welcome.jpg` (91 KB — therapists in their traditional purple Thai attire welcoming guests at the entrance) → For the `About` section or `about` page to immediately give the owners the feeling that the site reflects their real venue and team!
5. **Images NOT to Be Used as Raw Cards Inside `Gallery` or `ServiceCard`:**
   - The following files in `public/images/facebook/` are **promotional posters containing printed text or seasonal offers** (`Father's Day`, `Christmas`, text menus, and a `Red Light Therapy` icon that does not exist on the official website):
     - `776935856_1382408757151387_370991864914558918_n.png`
     - `777478480_1711942383247429_1644020761166728856_n.png`
     - `788953848_1840193213814675_6960822028679505782_n.png`
     - `865464746_1647441700492119_6398219395277251459_n.png`
     - `933391524_978089671755780_3377701922345683952_n.png`
     - `936321091_29421934994082256_244978187265968040_n.png`
   - **Usage Rule:** Do not display them as poster cards cluttered with distorted text. You may optionally crop text-free photographic areas (such as the reception and chandelier area on the right side of `777478480...`, or the twin treatment bed and herbal compress from `865464746...`) and save them as clean cropped images in `public/images/` for `Gallery` and `Thai Herbal Compress`, or simply stick to the clean photos (`Hero.webp` + the 3 clean photos + `front.jpg` + `welcome.jpg`).
6. **Prevent Placeholder Stock Images:** Remove `images.unsplash.com`, `images.pexels.com`, and `plus.unsplash.com` from `next.config.ts`.

---

## 3. Visual Identity & Design System (`src/app/globals.css`)

Replace the template colors (`forest` and `blush`) in `@theme` with a luxury palette derived directly from Sasinan Thai Spa's signage and dark-and-gold decor:

```css
@theme {
  --color-mahogany: #4a251d;       /* Replaces forest: luxury Thai brown inspired by signage and decor */
  --color-mahogany-dark: #26120d;  /* Replaces forest-dark: Hero, Footer, and dark card backgrounds */
  --color-teak: #5e3227;           /* Original brand shade, for mid-tone elements and borders */
  --color-teak-muted: #84594e;     /* Replaces sage-light */
  --color-gold: #d4af37;           /* Warm Thai gold */
  --color-gold-soft: #f5df9d;      /* Light creamy gold for high-contrast text on dark backgrounds (replaces blush) */
  --color-gold-dark: #9c7420;      /* Dark gold legible on light backgrounds */
  --color-plum: #4d2458;           /* Subtle secondary accent inspired by traditional Thai uniform (optional for badges) */
  --color-ivory: #faf6ee;          /* Warm silky cream background (replaces cream) */
  --color-ivory-warm: #f2ead9;     /* Warm secondary background (replaces cream-warm) */
  --color-ink: #241410;            /* High-contrast dark primary text */
  --color-ink-muted: #655049;      /* Clear secondary muted text */
}
```

- **Typography Update in `src/app/layout.tsx`:**
  - Keep `Cormorant Garamond` for luxury headings (very close to the `EB Garamond` feel on their old site, but with superior typographic polish) + `Inter` for body text, prices, and numbers (`tabular-nums`).
  - Remove heavy reliance on `Dancing Script` tied to Bloom's identity, replacing it with `italic` styles of `Cormorant Garamond` in gold, paired with thin gold hairline dividers (`luxe-divider`) and understated geometric Thai motifs.

---

## 4. Structural Conversion by File & Component

### A. Configuration, Environment & Cautious SEO (`noindex`)
1. **`next.config.ts`:**
   - Remove `remotePatterns` for Unsplash/Pexels.
   - Add `headers()` returning `X-Robots-Tag: noindex, nofollow, noarchive` on `/(.*)` to completely prevent search engines from indexing the proposal version.
2. **`src/app/robots.ts`:**
   - Update rule to `disallow: "/"` (and omit `sitemap` declaration while in concept proposal mode).
3. **`src/app/sitemap.ts`:**
   - Update routes and services to reflect Sasinan's real treatments (so the technical structure is ready upon official approval), while `robots.ts` and `noindex` keep it blocked from indexing for now.
4. **`src/lib/env.ts` and `.env.example`:**
   - Replace all Bloom Spa defaults with **Sasinan Thai Massage & Spa** values (name, Sherwood address, coordinates, phone `+61413766355`, email `sasinanthaispa@gmail.com`, Facebook link, hours `09:00-18:00` and `10:00-18:00`, currency `AUD`, booking link `freshaUrl`).
   - Remove unused `emailjs`, `whatsapp`, `instagram`, and `notify` variables, and clean up orphaned files: `src/lib/emailjs.ts`, `src/lib/whatsapp.ts`, `src/lib/booking.ts`, `src/lib/storage.ts`.
5. **`src/lib/format.ts`:**
   - Format prices in Australian Dollars `AUD` cleanly: `$65`, `$149`, `$349` (using `Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 })` or `$${amount}`).
   - `formatDuration(minutes)`: `30 min`, `45 min`, `60 min` / `1 hr`, `90 min` / `1.5 hrs`, `2h 15m`, `2h 30m`, `3 hrs`, `3h 30m` — consistently across the entire site.
6. **`src/app/layout.tsx`:**
   - Set `lang="en-AU"`.
   - Set `robots: { index: false, follow: false, nocache: true }` (with a code comment explaining how to switch to `index: true, follow: true` upon official launch).
   - Configure full **Local SEO** `metadata` (ready to go live at launch):
     - `title.default`: `Sasinan Thai Massage & Spa — Luxury Thai Spa in Sherwood, Brisbane`
     - `title.template`: `%s · Sasinan Thai Massage & Spa Sherwood`
     - `description`: `"Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075). Book online via Fresha."`
     - `keywords`: `["Thai massage Sherwood", "Thai spa Brisbane", "Remedial massage Brisbane", "Remedial massage Sherwood", "Hot stone massage Sherwood", "Thai foot massage Brisbane", "Sasinan Thai Spa"]`
     - `openGraph.locale`: `"en_AU"`, `images`: `[{ url: "/images/Hero.webp", ... }]`
7. **`src/components/seo/JsonLd.tsx`:**
   - Update `LocalBusinessJsonLd` with `@type: "HealthAndBeautyBusiness"` (or `["DaySpa", "HealthAndBeautyBusiness"]`):
     - Name, full address (`4/675 Sherwood Rd, Sherwood, QLD 4075, AU`), coordinates `-27.5319607, 152.9786621`, phone `+61413766355`, email, `priceRange: "$35–$349 AUD"`, exact hours (`Mon-Sat 09:00-18:00`, `Sun 10:00-18:00`), `sameAs: ["https://www.facebook.com/sasinanthaispa", "https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745"]`, `areaServed`: `Sherwood`, `Graceville`, `Corinda`, `Jindalee`, `Brisbane`.
     - **Note:** Do not inject artificial or self-serving `aggregateRating` inside JSON-LD that violates Google review snippet guidelines; display the rating and review count in the UI with a direct link to Google Maps instead.
   - Update `ServiceJsonLd` to read from Sasinan's new data (starting price or `AggregateOffer` price range in `AUD`, `areaServed: "Sherwood, Brisbane"`).

### B. Global Layout, Navigation & Proposal Badge (`Header`, `Footer`, `ProposalBanner`, `MobileBookBar`)
1. **Create `src/components/layout/ProposalBanner.tsx`:**
   - A slim, refined top bar above the header (without causing layout shift):
     `"Concept Redesign Proposal — Unofficial preview prepared for Sasinan Thai Massage & Spa (Sherwood, Brisbane)"` with a quick link to open their current site or dismiss the bar locally while keeping the proposal badge in the footer.
2. **`src/components/layout/LogoMark.tsx`:**
   - Replace Bloom petals with the golden tree emblem (transparent `sasinan-tree.png` or SVG) alongside the text:
     `SASINAN` (in luxury `Cormorant Garamond`) and underneath `THAI MASSAGE & SPA · SHERWOOD`.
3. **`src/components/layout/Header.tsx`:**
   - Navigation links: `Home` (`/`), `Treatments` (`/services`), `Remedial` (`/services?category=remedial` or `/remedial` as a dedicated route or direct filter — keeping `/services` + supporting `?category=...` and a clear link to `Remedial & Cupping` + `About` (`/about`) + `Contact` (`/contact`) is recommended).
   - Prominent gold **`Book Now`** button (`variant="secondary"`) linking directly to Fresha in a new tab (`target="_blank" rel="noopener noreferrer"`).
   - In the mobile menu: add a **`Book Now on Fresha`** button at the top/bottom along with a direct click-to-call link `Call 0413 766 355`.
4. **Add `src/components/layout/MobileBookBar.tsx` (Mobile Only `md:hidden`):**
   - A sleek sticky bottom bar on mobile screens featuring:
     - Primary prominent button: **`Book Now`** (opens Fresha directly)
     - Secondary quick button: **`Call`** (`tel:+61413766355`) or **`Menu`** (`/services`).
   - Ensures booking and calling remain within thumb's reach on every page on mobile.
5. **`src/components/layout/Footer.tsx`:**
   - Logo + concise description of Sasinan Thai Spa in Sherwood.
   - Address (`Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075`), phone (`0413 766 355`), email, exact hours, Facebook link, Google Reviews link, and `Book via Fresha` link.
   - **Highlight the no-sexual-services notice** in a clear, respectful box/banner inside the footer:
     `"Sasinan Thai Spa does NOT provide any services of a sexual nature and asks all our valued clients to respect all our staff."`
   - Highlight the `Private Health Fund Rebates Available` badge (fixing the `"Funnd"` typo).
   - Footer note clarifying that this version is a **Concept Redesign Proposal (Not Indexed)**.

### C. Homepage (`src/app/page.tsx` & Sections)
1. **`src/components/sections/Hero.tsx`:**
   - Background: `public/images/Hero.webp` with a warm dark gradient (`from-mahogany-dark/75 via-mahogany-dark/45 to-mahogany-dark/95`) to ensure crisp legibility for white and gold text.
   - **Remove/reduce animation delays (`delay: 1.4` – `2.4` seconds in the original template is far too slow on mobile!):** Make text and buttons appear immediately or with a fast transition (`0.15s–0.4s`) so neither the owners nor customers wait two seconds to see the content and booking button!
   - Above-the-fold content (no scrolling required):
     - Location badge: `Authentic Thai Spa · Sherwood, Brisbane`
     - Strong, local-SEO-focused `<h1>`: `Traditional Thai Massage & Luxury Spa in Sherwood.`
     - Short warm paragraph (preserving the Thai hospitality spirit: `"Sawasdee kha — certified Thai therapists, signature spa rituals, and HICAPS-eligible remedial therapy at 4/675 Sherwood Rd."`)
     - Immediate CTAs:
       - Primary: **`Book Now`** (opens Fresha link directly)
       - Secondary: **`Explore Treatments`** (`/services`)
     - Compact trust bar below the CTAs above the fold: `★ 4.8 (160 Google Reviews)` · `Health Fund Rebates` · `Open 7 Days`
2. **`src/components/sections/SignatureServices.tsx`:**
   - Showcase **6 signature treatments and packages** (including the 4 featured on the old homepage, now with 100% working links: `Sasinan Premium Package`, `Traditional Thai Massage`, `Aromatherapy Oil Massage`, `Hot Stone Treatment`, plus `Remedial Therapy` and `Flower Promotion Package`).
   - Each card displays duration/price range clearly, links to the proper detail page `/services/[slug]`, or allows instant booking.
3. **`src/components/sections/About.tsx`:**
   - Completely replace Bloom's copy and Kigali story with **Sasinan Thai Massage & Spa (Sherwood, Brisbane)** content based on their homepage and `remedial.html`:
     - Thai welcome (`Sawasdee kha`), focus on product quality and certified Thai therapists, philosophy of energy flow and relaxation, and the Remedial Therapy department led by **Dean** with `Private Health Fund Rebates Available`.
   - **Important (No Fabrication):** Replace the fake `STATS` array (`24+`, `8`, `5000+`, `4.9/5`) with verified facts only:
     - `4.8 / 5` (`160 Google Reviews` from `content/reviews.md`)
     - `25` (`Treatments & Packages` matching the actual menu)
     - `7` (`Days a Week` from opening hours)
     - `HICAPS` (`Health Fund Rebates` for Remedial Therapy)
     Or remove numeric counters that might imply unverified statistics and rely on solid facts.
   - Image: `welcome.jpg` (therapists at the entrance) or a clean venue photograph.
4. **`src/components/sections/Gallery.tsx`:**
   - Display clean real photography (`Hero.webp`, the 3 clean photos from `public/images/facebook/`, `front.jpg` / `welcome.jpg` / text-free crops if used). Zero Unsplash images and zero text-heavy posters.
5. **`src/components/sections/Testimonials.tsx` — Display 4 Authentic Reviews from `content/reviews.md`:**
   - **Quote the texts word-for-word from `content/reviews.md` (4 reviews required):**
     1. `"First time trying the premium package with my sisters, had the best massage,body scrub and facial ever!!! The ladies were so sweet with wonderful hands 🙌🏼 Highly recommend!!"` — `5/5 · November 2026 · Google Review`
     2. `"Been coming here for years Authentic Thai Great staff and service Thank you Natty and Dean."` — `5/5 · October 2026 · Google Review`
     3. `"Bella did an incredible massage to loosen the knots and tight spots and I always walk away feeling so much better than walking in. Highly recommend Sasinan."` — `5/5 · December 2024 · Google Review` *(Note: in `content/reviews.md` this appears under the "Top 4 Google Maps Reviews" section dated `2024-12-08` without an explicit star line; do not invent text or reviewer names—display the date and source accurately as documented).*
     4. `"I just love Sasinan Thai Spa - I have been coming for years now and always leave feeling like I’m walking on a cloud!"` — `February 2024 · Google Review`
   - **Critical Warning for Implementer:** `content/reviews.md` does not contain reviewer names (only dates/descriptive labels like "Premium Package Experience (November 2026)"). **Never invent reviewer names.** Display the English quote verbatim with a realistic source and date label (e.g., `Google Review · November 2026`), place a `4.8 ★ from 160 Google Reviews` badge at the top of the section, and include a prominent link at the bottom: **`Read all 160 reviews on Google`** pointing to the Google Maps URL in Section 2.
   - **Mobile Layout:** Instead of a slider that hides 3 reviews behind arrows, display **all four cards** in a clear grid (`grid-cols-1 md:grid-cols-2`) or smooth horizontal scroll with clear indicators on mobile, so the owners immediately see all 4 authentic reviews when scrolling.
6. **`src/components/sections/Faq.tsx`:**
   - Practical, accurate FAQs for Sherwood / Brisbane clients:
     1. *Where are you located and is parking available?* (`4/675 Sherwood Rd, Sherwood QLD 4075`)
     2. *How do I book an appointment?* (One-click via Fresha or by calling `0413 766 355`)
     3. *Are Private Health Fund rebates available?* (Yes, for eligible Remedial Therapy treatments with Dean — HICAPS/Health Fund rebates)
     4. *What is the difference between Traditional Thai Massage and Oil Massage?* (Accurate description without medical claims)
     5. *When is Maternity Massage suitable?* (Available from 14 weeks of pregnancy; please advise how many weeks along you are when booking — from `treatment.html`)
     6. *Respect & Spa Etiquette* (Explicitly includes the official notice regarding no sexual services and respecting all staff).
7. **`src/components/sections/LocationCta.tsx`:**
   - Location details/map for `4/675 Sherwood Rd, Sherwood QLD 4075`, opening hours (`Mon–Sat 9:00 am – 6:00 pm`, `Sun 10:00 am – 6:00 pm`), phone (`0413 766 355`), `Book Now` button (Fresha), and `Directions on Google Maps` button.

---

## 5. Complete Treatment & Pricing Catalog (`src/data/services.ts`) & Mobile UX

### A. Proposed Data Structure
Instead of creating a separate card for every single duration (which would result in 80+ repetitive cards), update the `Service` type in `src/data/services.ts` to:

```ts
export type ServiceCategory =
  | "packages"
  | "massage"
  | "specialty"
  | "body-facial"
  | "remedial";

export type ServiceVariant = {
  durationLabel: string; // e.g., "60 min" or "3 hrs 30 min" or "+15 min add-on"
  durationMin: number;
  priceAud: number;
};

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  variants: ServiceVariant[];
  options?: { name: string; breakdown: string }[]; // For package options like Rose/Lilly/Gardenia/Orchid
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  image: string;
  featured?: boolean;
  healthFundEligible?: boolean;
  note?: string; // e.g., "Available from 14 weeks of pregnancy"
};
```

### B. Mobile Browsing & Quick Comparison Experience (`/services`, `CategoryTabs`, `PriceList`)
- **On `/services`:**
  1. Instant search bar (by name, duration, or package option) + the 5 category tabs (`All`, `Packages`, `Thai & Oil Massage`, `Hot Stone & Herbal`, `Body & Facial`, `Remedial & Cupping`) supporting `?category=` query parameters.
  2. Mobile-first card layout in `ServiceCard.tsx`:
     - Treatment name + category + price badge (`From $65` or `$149`).
     - **Inline duration/price comparison pills right inside the card** (e.g., `30m $65 · 60m $99 · 90m $145 · 120m $189`) so users can compare prices without opening 10 separate pages!
     - Quick buttons: `Details` (`/services/[slug]`) + direct `Book` (Fresha).
  3. In `PriceList.tsx`: An at-a-glance pricing table (`Quick Price & Duration Guide`) grouped by category with clean mobile rows.
- **On `/services/[slug]`:**
  - `ServiceHero.tsx`: Displays treatment title, duration and price range, and a `Health Fund Rebates` badge if eligible.
  - Content: Refined description, package options (if applicable), interactive duration selector showing the exact price, and a sticky `Book on Fresha` CTA in `BookCard.tsx` alongside the staff respect notice.

### C. Complete Approved List of 25 Services + Mandatory Fixes (Single Source of Truth)

> **Note for Implementer:** This list is extracted completely from `treatment.html` and `remedial.html` after fixing typos, contradictory durations, and removing unsubstantiated medical claims:

#### 1) Packages (`packages` — 8 packages)
1. **Flower Promotion Package** — `90 min · $149` *(fixed missing `$` sign on the old website)*
   - 4 Options:
     - `Rose`: 60 min Body Massage + 30 min Beautifying Facial
     - `Lilly`: 60 min Body Massage + 30 min Body Scrub
     - `Gardenia`: 60 min Body Massage + 30 min Heavenly Head Massage
     - `Orchid`: 60 min Body Massage + 30 min Foot Massage
2. **Exclusive Gentleman's Treatments Package** — `120 min · $199`
   - 3 Options:
     - `Ferrari`: 90 min Body Massage + 30 min Foot Massage
     - `Mercedes`: 60 min Body Massage + 30 min Facial Treatment + 30 min Heavenly Head Massage
     - `Lamborghini`: 60 min Body Massage + 30 min Heavenly Head Massage + 30 min Foot Massage
3. **Luxury Ladies Treatments Package** — `120 min · $199` *(Fixed contradiction: old text stated 90 Minute in the description and 120 minutes in the title/price — correct duration is **120 minutes** to match all 4 options)*
   - 4 Options:
     - `Gold`: 90 min Body Massage + 30 min Beautifying Facial
     - `Diamond`: 60 min Body Massage + 60 min Body Scrub
     - `Emerald`: 60 min Body Massage + 30 min Beautifying Facial + 30 min Body Scrub
     - `Sapphire`: 60 min Body Massage + 30 min Beautifying Facial + 30 min Foot Massage
4. **Sasinan Premium Package** — `3 hrs 30 min (210 min) · $349` *(Fixed duplicated text and standardized total duration to match all 4 inclusions)*
   - Inclusions: 60 min Body Massage (Royal Thai Oil) + 60 min Citrus Body Scrub + 60 min Facial Treatment + 30 min Foot Massage.
5. **Sasinan Touch of Paradise Package** — `3 hrs (180 min) · $299`
   - Inclusions: 90 min Hot Stone Aromatherapy Massage + 60 min Beautifying Facial Treatment + 30 min Foot Massage.
6. **Sasinan Aging Radiance Package** — `3 hrs (180 min) · $299` *(Fixed `jojo ba Scrub` -> `jojoba scrub` and punctuation encoding)*
   - Inclusions: 60 min Warm Coconut Oil Body Massage + 60 min Green Tea & Jojoba Body Scrub (or Ultra Healing Body Butter) + 45 min Beautifying Facial + 15 min Heavenly Head Massage with coconut oil.
7. **Dermal Delight Package** — `2 hrs 15 min (135 min) · $229` *(Fixed confusing `2.15 Hrs` notation to `2 hrs 15 min`)*
   - Inclusions: 45 min Organic Sugar Body Scrub & Coconut Cream Mask + 75 min Warm Virgin Coconut Oil Body Massage + 15 min Heavenly Head Massage. *(Recommended for dry skin).*
8. **Sasinan Touch of Heaven Package** — `2 hrs 30 min (150 min) · $259`
   - Inclusions: 90 min Warmed Melted Candle Oil Body Massage + 60 min Beautifying Facial & Heavenly Head Massage combination.

#### 2) Traditional Thai & Oil Massages (`massage` — 9 treatments)
9. **Neck, Back and Shoulder Massage**
   - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
10. **Royal Thai Oil Massage**
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
11. **Aromatherapy Oil Massage**
    - `30 min: $70` | `45 min: $95` | `60 min: $105` | `75 min: $135` | `90 min: $155` | `120 min: $195`
12. **Traditional Thai Massage** *(oil-free, passive stretching & acupressure)*
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
13. **Top to Toe Massage**
    - `30 min: $70` | `45 min: $95` | `60 min: $105` | `75 min: $135` | `90 min: $155` | `120 min: $195`
14. **Relaxation Massage**
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
15. **Heavenly Head Massage** *(Revised copy to remove medical claims of curing headaches and strengthening hair roots; described as a soothing Thai head, scalp, neck, and shoulder massage to ease tension and promote deep relaxation)*
    - `15 min: $35` | `30 min: $69`
16. **Traditional Thai Foot Massage** *(Revised copy to remove medical claims of detoxifying the body and stimulating internal organs; described as a soothing foot soak and scrub followed by foot and lower-leg massage focusing on pressure points, finished with a neck and shoulder massage)*
    - `15 min: $35` | `30 min: $65` | `45 min: $85` | `60 min: $99` | `75 min: $125` | `90 min: $145`
17. **Maternity Massage** *(Available from 14 weeks of pregnancy — fixed broken `<br` tag and broken link)*
    - `30 min: $79` | `45 min: $99` | `60 min: $109`

#### 3) Hot Stone, Herbal & Candle Rituals (`specialty` — 4 treatments)
18. **Sasinan Luxury Candle Signature Treatments** *(Fixed grammatical error in description)*
    - `60 min: $109` | `75 min: $139` | `90 min: $159` | `120 min: $209`
19. **Thai Herbal Compress Ball** *(Fixed phrasing and punctuation)*
    - `75 min: $139` | `90 min: $159` | `120 min: $199`
20. **Hot Stone Treatment**
    - `60 min: $109` | `75 min: $139` | `90 min: $159` | `120 min: $209`
21. **Ear Candling & Head Massage** *(Mandatory sanitization: removed medical recommendations for ear congestion and sinus conditions; described strictly as a calming traditional relaxation session paired with a soothing head massage)*
    - `20 min: $75` | `30 min: $95`

#### 4) Body & Facial Care (`body-facial` — 2 treatments)
22. **Body Scrub** *(Fixed `this body mark` -> `body mask` and broken comma)*
    - `60 min: $109` | `75 min: $139` | `90 min: $159`
23. **Beautifying Facial** *(Fixed run-on sentences and `sooth` -> `soothe`)*
    - `30 min: $70` | `45 min: $89` | `60 min: $99`

#### 5) Remedial Therapy & Cupping (`remedial` — 2 treatments)
24. **Remedial Therapy** *(With therapist **Dean** — Private Health Fund Rebates Available)*
    - `30 min: $75` | `45 min: $95` | `60 min: $115` | `75 min: $140` | `90 min: $160`
    - **Sanitize Medical Claims (Critical):** Remove the list of medical conditions (Arthritis/ankylosing spondylitis/bursitis, Fibromyalgia, Dysmenorrhea, Carpal tunnel, Sciatica, car accident injuries, "body do its own healing"). Replace with an accurate, compliant professional description: tailored hands-on therapy with **Dean** to assess muscular tension and areas of discomfort, applying deep tissue techniques, trigger point therapy, and assisted stretching (`PNF` & `MET`) to ease muscular tightness and support comfort and mobility, with `Private Health Fund Rebates Available`.
25. **Cupping Therapy (Add-on with Remedial Therapy)**
    - `+$15 per 15 min` (added to a Remedial Therapy session)
    - **Sanitize Medical Claims (Critical):** Remove claims of treating colds, respiratory illnesses, digestive disorders, neuropathy, high blood pressure, migraines, rheumatism, cellulite, and "100mm penetration". Keep the straightforward explanation of `static cups` and `walking/dynamic cupping` with oil to relieve muscular tension, clarifying that temporary circular marks are superficial skin discoloration rather than bruises.

---

## 6. Handling Remaining Pages (`/book`, `/about`, `/contact`)

1. **`src/app/book/page.tsx` and `src/components/booking/`:**
   - Delete the entire internal booking form (`BookingForm.tsx`, `BookingHero.tsx`, `DatePicker.tsx`, `TimeGrid.tsx`, `ServicePreview.tsx`) so there is no secondary booking system in the codebase.
   - In `src/app/book/page.tsx`: Perform a `redirect("https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745")` or render a quick redirect page with `<meta refresh>` + direct Fresha button + option to call `0413 766 355` (to prevent 404 errors if someone visits `/book` directly).
2. **`src/app/about/page.tsx`:**
   - Rewrite the story completely for **Sasinan Thai Massage & Spa** in **Sherwood, Brisbane**: Thai hospitality (`Sawasdee kha`), certified Thai therapists, quality spa products, the Remedial Therapy department led by Dean with Health Fund Rebates, and commitment to professional respect with zero sexual services.
3. **`src/app/contact/page.tsx`:**
   - Use the exact Google Maps `iframe` URL from their current website (`contact.html`).
   - Display address, hours (Mon–Sat 9 am – 6 pm, Sun 10 am – 6 pm), phone `0413 766 355`, email `sasinanthaispa@gmail.com`, Facebook link, and direct Fresha booking button alongside the explicit professional conduct notice.
4. **`src/app/not-found.tsx`:**
   - Ensure zero Bloom text or colors remain, and provide clear buttons back to Home, Treatments, or Fresha Booking.

---

## 7. Post-Implementation Verification & Testing Checklist

The implementing model must verify every item below before delivery:

1. **Code & Build Checks:**
   - `npm run typecheck` passes with zero errors.
   - `npm run lint` passes with zero errors.
   - `npm run build` succeeds completely (Static Generation for all pages and all 25 services).
2. **Original Template Removal Audit (Grep Audit):**
   - Search inside `src/` for: `bloom`, `kigali`, `kibagabaga`, `rwanda`, `rwf`, `unsplash`, `pexels`, `emailjs`, `bloomspa` → Must return **0 matches**.
3. **Link & Content Verification:**
   - All `Book Now` buttons point specifically to: `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`.
   - All homepage cards navigate to the correct treatments at `/services/[slug]`.
   - All 4 reviews in `Testimonials.tsx` match **word-for-word** the English text in `content/reviews.md` with a link to Google Reviews.
   - The no-sexual-services notice is present in the footer and contact/FAQ sections.
   - Zero unsubstantiated medical claims remain in `Remedial`, `Cupping`, `Ear Candling`, `Head`, or `Foot` descriptions.
4. **Search Engine Protection Check:**
   - Verify `<meta name="robots" content="noindex, nofollow, nocache">`, `robots.txt` containing `Disallow: /`, `X-Robots-Tag: noindex, nofollow, noarchive` header, and the `Concept Redesign Proposal` badge.
5. **Visual Inspection on Mobile (`390x844`) & Desktop (`1280x800`):**
   - Verify the `Book Now` button is visible in the header and Hero **above the fold without scrolling**.
   - Verify contrast, legibility of the golden logo on both dark and light backgrounds, and effortless mobile browsing/comparison of treatments and prices.

---

## 8. "Before / After" Summary Ready to Present to the Owners

| Aspect | Before (Current Website) | After (Proposed Concept) |
| :--- | :--- | :--- |
| **Brand Identity & Atmosphere** | Dated Bootstrap 3 layout with low-resolution images and hard-to-read orange text that doesn't reflect the venue's luxury | Luxury design matching your true brand identity (mahogany brown, Thai gold, golden tree emblem, and real venue photography), fully mobile-responsive |
| **Instant Fresha Booking** | No booking button in the header or hero; a floating button only appears after a 3-second delay and obscures the screen | Clear **Book Now** button immediately visible at the top of the homepage without scrolling, plus in the header and mobile bottom bar across every page, linked directly to Fresha |
| **Treatments & Packages Menu** | 23 treatments and packages crammed into a long accordion that is hard to compare on mobile, with Remedial separated on another page | Clear categories (Packages, Thai Massage, Hot Stone & Herbal, Body & Facial, Remedial) with instant search and inline duration/price pills for quick mobile comparison |
| **Bug Fixes & Content Quality** | "More Info" links open wrong treatments or fail (`#collapseOne`), duplicated paragraphs, typos (`Health Funnd`), and conflicting durations (`90` vs `120` min) | All links fixed, durations and prices accurately standardized, typos and encoding cleaned up, non-compliant health claims removed, and staff respect/no-sexual-services notice preserved |
| **Reputation & Google Reviews** | Zero customer reviews or ratings displayed on the website | Showcases 4 of your best authentic Google reviews (out of 160 reviews with a 4.8★ rating) right on the homepage with a direct link to all reviews |
| **Local SEO Readiness** | Pages lack search descriptions, `H1` headings, and structured data for your location and services | Technical foundation ready to help Google understand your Sherwood / Brisbane services (e.g., *"Thai massage Sherwood"*, *"Remedial massage Brisbane"*), while keeping this preview unindexed as an unofficial proposal |