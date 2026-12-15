import { formatDuration } from "@/lib/format";

export type ServiceCategory =
  | "packages"
  | "massage"
  | "specialty"
  | "body-facial"
  | "remedial";

export type ServiceVariant = {
  durationLabel: string;
  durationMin: number;
  priceAud: number;
};

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  variants: ServiceVariant[];
  options?: { name: string; breakdown: string }[];
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  image: string;
  featured?: boolean;
  healthFundEligible?: boolean;
  note?: string;
};

export const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  packages: "Packages",
  massage: "Thai & Oil Massage",
  specialty: "Hot Stone & Herbal",
  "body-facial": "Body & Facial",
  remedial: "Remedial & Cupping",
};

export const CATEGORY_ORDER: ServiceCategory[] = [
  "packages",
  "massage",
  "specialty",
  "body-facial",
  "remedial",
];

export const CATEGORY_DESCRIPTION: Record<ServiceCategory, string> = {
  packages: "Unhurried multi-treatment journeys and gift-ready combinations.",
  massage: "Traditional Thai, oil and focused massages for everyday tension.",
  specialty: "Warm candle, herbal compress and hot stone rituals.",
  "body-facial": "Skin-polishing scrubs and restorative facials.",
  remedial: "Tailored remedial therapy with Dean and cupping add-on.",
};

const IMG = {
  oil: "/images/facebook/788438723_1599292331794635_4325161768094017562_n.png",
  facial:
    "/images/facebook/925808184_28493948533611626_7116264990117244785_n.png",
  therapy:
    "/images/facebook/935794254_2161529394468568_3363692402008156551_n.png",
  massage: "/images/gallery/gallery-massage.jpg",
  stones: "/images/gallery/gallery-stones.jpg",
  bodyTreatment: "/images/gallery/gallery-treatment.jpg",
  oilDetail: "/images/gallery/gallery-oil.jpg",
  therapyDetail: "/images/gallery/gallery-therapy.jpg",
  facialDetail: "/images/gallery/gallery-facial.jpg",
  beds: "/images/gallery/gallery-beds.jpg",
  room: "/images/gallery/gallery-room.jpg",
  products: "/images/gallery/gallery-products.jpg",
  hero: "/images/Hero.webp",
};

function variant(
  durationMin: number,
  priceAud: number,
  durationLabel?: string,
): ServiceVariant {
  return {
    durationMin,
    priceAud,
    durationLabel: durationLabel ?? formatDuration(durationMin),
  };
}

const SIX = (prices: [number, number, number, number, number, number]) => [
  variant(30, prices[0]),
  variant(45, prices[1]),
  variant(60, prices[2]),
  variant(75, prices[3]),
  variant(90, prices[4]),
  variant(120, prices[5]),
];

export const SERVICES: Service[] = [
  // ─── PACKAGES ─────────────────────────────────────────────────────────────
  {
    slug: "flower-promotion-package",
    name: "Flower Promotion Package",
    category: "packages",
    variants: [variant(90, 149)],
    options: [
      {
        name: "Rose",
        breakdown: "60 min Body Massage + 30 min Beautifying Facial",
      },
      {
        name: "Lilly",
        breakdown: "60 min Body Massage + 30 min Body Scrub",
      },
      {
        name: "Gardenia",
        breakdown: "60 min Body Massage + 30 min Heavenly Head Massage",
      },
      {
        name: "Orchid",
        breakdown: "60 min Body Massage + 30 min Foot Massage",
      },
    ],
    shortDescription:
      "A floral-inspired 90-minute escape with a choice of four body massage pairings.",
    longDescription:
      "Choose your favourite flower ritual — each option begins with a 60-minute body massage and finishes with a 30-minute treatment of your choice. A lovely introduction to the Sasinan menu and a thoughtful gift.",
    highlights: [
      "Choice of Rose, Lilly, Gardenia or Orchid",
      "60 min body massage plus a 30 min treatment",
      "Total treatment time: 1.5 hrs",
    ],
    image: IMG.bodyTreatment,
    featured: true,
  },
  {
    slug: "exclusive-gentlemans-treatments-package",
    name: "Exclusive Gentleman's Treatments Package",
    category: "packages",
    variants: [variant(120, 199)],
    options: [
      {
        name: "Ferrari",
        breakdown: "90 min Body Massage + 30 min Foot Massage",
      },
      {
        name: "Mercedes",
        breakdown:
          "60 min Body Massage + 30 min Facial Treatment + 30 min Heavenly Head Massage",
      },
      {
        name: "Lamborghini",
        breakdown:
          "60 min Body Massage + 30 min Heavenly Head Massage + 30 min Foot Massage",
      },
    ],
    shortDescription:
      "A two-hour tailored package for men, with three signature options to choose from.",
    longDescription:
      "Select Ferrari, Mercedes or Lamborghini — each a two-hour combination of body massage and finishing treatments designed for a complete reset.",
    highlights: [
      "Choice of Ferrari, Mercedes or Lamborghini",
      "2 hrs of combined treatments",
      "Thoughtful gift for him",
    ],
    image: IMG.oil,
  },
  {
    slug: "luxury-ladies-treatments-package",
    name: "Luxury Ladies Treatments Package",
    category: "packages",
    variants: [variant(120, 199)],
    options: [
      {
        name: "Gold",
        breakdown: "90 min Body Massage + 30 min Beautifying Facial",
      },
      {
        name: "Diamond",
        breakdown: "60 min Body Massage + 60 min Body Scrub",
      },
      {
        name: "Emerald",
        breakdown:
          "60 min Body Massage + 30 min Beautifying Facial + 30 min Body Scrub",
      },
      {
        name: "Sapphire",
        breakdown:
          "60 min Body Massage + 30 min Beautifying Facial + 30 min Foot Massage",
      },
    ],
    shortDescription:
      "A two-hour pampering package with four options blending massage, facial, scrub and foot care.",
    longDescription:
      "Choose Gold, Diamond, Emerald or Sapphire — each a carefully balanced two-hour ritual for skin and body. Every option totals 2 hrs of treatment time.",
    highlights: [
      "Choice of Gold, Diamond, Emerald or Sapphire",
      "2 hrs of combined treatments",
      "Blends body massage with facial, scrub or foot care",
    ],
    image: IMG.facial,
  },
  {
    slug: "sasinan-premium-package",
    name: "Sasinan Premium Package",
    category: "packages",
    variants: [variant(210, 349)],
    shortDescription:
      "Our signature three-and-a-half-hour journey: oil massage, citrus scrub, facial and foot massage.",
    longDescription:
      "The full Sasinan experience in one unhurried visit. Begin with a 60-minute Royal Thai Oil body massage, follow with a 60-minute Citrus Body Scrub, then a 60-minute Facial Treatment and finish with a 30-minute Foot Massage — 3h 30m of total treatment time.",
    highlights: [
      "60 min Body Massage (Royal Thai Oil)",
      "60 min Citrus Body Scrub",
      "60 min Facial Treatment",
      "30 min Foot Massage",
    ],
    image: IMG.oil,
    featured: true,
  },
  {
    slug: "sasinan-touch-of-paradise-package",
    name: "Sasinan Touch of Paradise Package",
    category: "packages",
    variants: [variant(180, 299)],
    shortDescription:
      "Hot stone aromatherapy, a beautifying facial and a foot massage in one three-hour ritual.",
    longDescription:
      "A three-hour escape beginning with a 90-minute Hot Stone Aromatherapy Massage, followed by a 60-minute Beautifying Facial Treatment and a 30-minute Foot Massage.",
    highlights: [
      "90 min Hot Stone Aromatherapy Massage",
      "60 min Beautifying Facial Treatment",
      "30 min Foot Massage",
    ],
    image: IMG.stones,
  },
  {
    slug: "sasinan-aging-radiance-package",
    name: "Sasinan Aging Radiance Package",
    category: "packages",
    variants: [variant(180, 299)],
    shortDescription:
      "A warming three-hour package with coconut oil massage, green tea and jojoba scrub, facial and head massage.",
    longDescription:
      "Nourish skin and unwind with a 60-minute Warm Coconut Oil Body Massage, a 60-minute Green Tea & Jojoba Body Scrub (or Ultra Healing Body Butter), a 45-minute Beautifying Facial and a 15-minute Heavenly Head Massage with coconut oil.",
    highlights: [
      "60 min Warm Coconut Oil Body Massage",
      "60 min Green Tea & Jojoba Body Scrub (or Ultra Healing Body Butter)",
      "45 min Beautifying Facial",
      "15 min Heavenly Head Massage with coconut oil",
    ],
    image: IMG.products,
  },
  {
    slug: "dermal-delight-package",
    name: "Dermal Delight Package",
    category: "packages",
    variants: [variant(135, 229)],
    shortDescription:
      "A 2h 15m treatment with organic sugar scrub, coconut cream mask, warm coconut oil massage and head massage.",
    longDescription:
      "Begin with a 45-minute Organic Sugar Body Scrub & Coconut Cream Mask, followed by a 75-minute Warm Virgin Coconut Oil Body Massage and a 15-minute Heavenly Head Massage. Recommended for dry skin.",
    highlights: [
      "45 min Organic Sugar Body Scrub & Coconut Cream Mask",
      "75 min Warm Virgin Coconut Oil Body Massage",
      "15 min Heavenly Head Massage",
      "Recommended for dry skin",
    ],
    image: IMG.facialDetail,
  },
  {
    slug: "sasinan-touch-of-heaven-package",
    name: "Sasinan Touch of Heaven Package",
    category: "packages",
    variants: [variant(150, 259)],
    shortDescription:
      "Warmed melted candle oil massage paired with a beautifying facial and heavenly head massage.",
    longDescription:
      "A 2h 30m ritual combining a 90-minute Warmed Melted Candle Oil Body Massage with a 60-minute Beautifying Facial & Heavenly Head Massage combination.",
    highlights: [
      "90 min Warmed Melted Candle Oil Body Massage",
      "60 min Beautifying Facial & Heavenly Head Massage combination",
    ],
    image: IMG.room,
  },

  // ─── TRADITIONAL THAI & OIL MASSAGES ──────────────────────────────────────
  {
    slug: "neck-back-shoulder-massage",
    name: "Neck, Back and Shoulder Massage",
    category: "massage",
    variants: SIX([65, 89, 99, 125, 145, 189]),
    shortDescription:
      "Focused pressure on the neck, shoulders and upper back to ease everyday tension.",
    longDescription:
      "A targeted treatment for the areas where tension gathers most. Your therapist works through the neck, shoulders and upper back with firm, rhythmic strokes, leaving you feeling looser and lighter.",
    highlights: [
      "Focused neck, shoulder and upper-back work",
      "Pressure tailored to your comfort",
      "Available from 30 min to 2 hrs",
    ],
    image: IMG.therapy,
  },
  {
    slug: "royal-thai-oil-massage",
    name: "Royal Thai Oil Massage",
    category: "massage",
    variants: SIX([65, 89, 99, 125, 145, 189]),
    shortDescription:
      "A flowing full-body oil massage with warm, rhythmic strokes.",
    longDescription:
      "Our Royal Thai Oil Massage uses smooth, continuous strokes and gentle kneading to relax the body and calm the mind. Choose your preferred length and let your therapist tailor the pressure.",
    highlights: [
      "Smooth, flowing full-body oil massage",
      "Pressure adjusted to your preference",
      "Available from 30 min to 2 hrs",
    ],
    image: IMG.oilDetail,
  },
  {
    slug: "aromatherapy-oil-massage",
    name: "Aromatherapy Oil Massage",
    category: "massage",
    variants: SIX([70, 95, 105, 135, 155, 195]),
    shortDescription:
      "Essential-oil infused full-body massage for a soothing, sensory escape.",
    longDescription:
      "Warm aromatic oils create a calming, spa-like atmosphere while your therapist works through the body with relaxing strokes. A restorative ritual for the senses.",
    highlights: [
      "Aromatic essential oils",
      "Relaxing full-body strokes",
      "Available from 30 min to 2 hrs",
    ],
    image: IMG.massage,
    featured: true,
  },
  {
    slug: "traditional-thai-massage",
    name: "Traditional Thai Massage",
    category: "massage",
    variants: SIX([65, 89, 99, 125, 145, 189]),
    shortDescription:
      "Oil-free Thai massage combining passive stretching, acupressure and rhythmic compression.",
    longDescription:
      "Performed fully clothed on a comfortable mat, Traditional Thai Massage gently moves the body through assisted stretches and pressure-point work. It is an energising, grounding experience often described as passive yoga.",
    highlights: [
      "Oil-free, performed fully clothed",
      "Assisted stretching and acupressure",
      "Energising and grounding",
    ],
    image: IMG.therapy,
    featured: true,
  },
  {
    slug: "top-to-toe-massage",
    name: "Top to Toe Massage",
    category: "massage",
    variants: SIX([70, 95, 105, 135, 155, 195]),
    shortDescription:
      "A head-to-toe massage ritual for complete relaxation.",
    longDescription:
      "From head and shoulders to legs and feet, this full-body oil massage gives every area attention in one flowing session. Perfect when you want an all-over reset.",
    highlights: [
      "Full-body oil massage from head to toe",
      "Even attention to every area",
      "Available from 30 min to 2 hrs",
    ],
    image: IMG.massage,
  },
  {
    slug: "relaxation-massage",
    name: "Relaxation Massage",
    category: "massage",
    variants: SIX([65, 89, 99, 125, 145, 189]),
    shortDescription:
      "Gentle, unhurried strokes designed to calm the body and quiet the mind.",
    longDescription:
      "A soothing full-body oil massage with light-to-medium pressure. Let your therapist ease everyday tension as you settle into a calm, restful rhythm.",
    highlights: [
      "Gentle, unhurried full-body massage",
      "Light-to-medium pressure",
      "Available from 30 min to 2 hrs",
    ],
    image: IMG.beds,
  },
  {
    slug: "heavenly-head-massage",
    name: "Heavenly Head Massage",
    category: "massage",
    variants: [variant(15, 35), variant(30, 69)],
    shortDescription:
      "A soothing Thai head, scalp, neck and shoulder massage to ease tension and promote deep relaxation.",
    longDescription:
      "A calming seated treatment focusing on the head, scalp, neck and shoulders. Slow, rhythmic pressure and gentle stretching help to release everyday tension and leave the mind feeling clear and relaxed.",
    highlights: [
      "Head, scalp, neck and shoulder focus",
      "Soothing, rhythmic pressure",
      "Lovely add-on to any massage",
    ],
    image: IMG.facialDetail,
  },
  {
    slug: "traditional-thai-foot-massage",
    name: "Traditional Thai Foot Massage",
    category: "massage",
    variants: [
      variant(15, 35),
      variant(30, 65),
      variant(45, 85),
      variant(60, 99),
      variant(75, 125),
      variant(90, 145),
    ],
    shortDescription:
      "A soothing foot soak and scrub followed by foot and lower-leg massage, finished with neck and shoulder work.",
    longDescription:
      "Begin with a warm foot soak and gentle scrub, then enjoy a focused massage of the feet and lower legs using traditional pressure-point techniques. The session finishes with a relaxing neck and shoulder massage.",
    highlights: [
      "Warm foot soak and gentle scrub",
      "Foot and lower-leg pressure-point massage",
      "Finished with neck and shoulder massage",
    ],
    image: IMG.therapy,
  },
  {
    slug: "maternity-massage",
    name: "Maternity Massage",
    category: "massage",
    variants: [variant(30, 79), variant(45, 99), variant(60, 109)],
    shortDescription:
      "Gentle, supportive massage for expecting mothers from 14 weeks of pregnancy.",
    longDescription:
      "A comforting treatment designed with the changing needs of pregnancy in mind. Please let us know how many weeks along you are when booking so we can prepare the best positioning and pressure for you.",
    highlights: [
      "Available from 14 weeks of pregnancy",
      "Gentle, supportive pressure",
      "Please share your stage when booking",
    ],
    image: IMG.hero,
    note: "Available from 14 weeks of pregnancy — please advise how many weeks along you are when booking.",
  },

  // ─── HOT STONE, HERBAL & CANDLE RITUALS ───────────────────────────────────
  {
    slug: "luxury-candle-signature-treatment",
    name: "Sasinan Luxury Candle Signature Treatments",
    category: "specialty",
    variants: [
      variant(60, 109),
      variant(75, 139),
      variant(90, 159),
      variant(120, 209),
    ],
    shortDescription:
      "A warm, candle-lit body massage using skin-safe melted candle oil.",
    longDescription:
      "Melted over a low flame, our signature massage candle turns into warm, scented oil that is poured onto the skin and worked through the body with long, relaxing strokes. A deeply sensory treatment for special occasions or pure indulgence.",
    highlights: [
      "Warm melted candle oil",
      "Long, relaxing full-body strokes",
      "Signature Sasinan ritual",
    ],
    image: IMG.products,
  },
  {
    slug: "thai-herbal-compress-ball",
    name: "Thai Herbal Compress Ball",
    category: "specialty",
    variants: [variant(75, 139), variant(90, 159), variant(120, 199)],
    shortDescription:
      "A warm herbal compress of aromatic Thai herbs paired with body massage.",
    longDescription:
      "Warm, steamed herbal compresses filled with traditional Thai herbs are pressed and rolled over the body after a relaxing massage. The gentle heat and aromatic scent help to ease muscular tension and create a deeply calming experience.",
    highlights: [
      "Heated traditional Thai herbal compress",
      "Combines massage with warm herbal comfort",
      "Available for 75 min, 1.5 hrs or 2 hrs",
    ],
    image: IMG.bodyTreatment,
  },
  {
    slug: "hot-stone-treatment",
    name: "Hot Stone Treatment",
    category: "specialty",
    variants: [
      variant(60, 109),
      variant(75, 139),
      variant(90, 159),
      variant(120, 209),
    ],
    shortDescription:
      "Smooth heated basalt stones glide over the body for deep, radiating warmth.",
    longDescription:
      "Warmed basalt stones are placed on key points and used as an extension of the therapist's hands. The steady heat helps to relax tight muscles and melt away stress, while warm oil nourishes the skin.",
    highlights: [
      "Heated basalt stones",
      "Deep, radiating warmth",
      "Available for 1 hr, 75 min, 1.5 hrs or 2 hrs",
    ],
    image: IMG.stones,
    featured: true,
  },
  {
    slug: "ear-candling-head-massage",
    name: "Ear Candling & Head Massage",
    category: "specialty",
    variants: [variant(20, 75), variant(30, 95)],
    shortDescription:
      "A calm traditional relaxation session paired with a soothing head massage.",
    longDescription:
      "A quiet, restorative head massage accompanied by a traditional ear candling session in a relaxing setting. Offered as a calming relaxation ritual rather than a medical treatment.",
    highlights: [
      "Traditional ear candling session",
      "Soothing head massage",
      "20 min or 30 min",
    ],
    image: IMG.room,
  },

  // ─── BODY & FACIAL CARE ───────────────────────────────────────────────────
  {
    slug: "body-scrub",
    name: "Body Scrub",
    category: "body-facial",
    variants: [variant(60, 109), variant(75, 139), variant(90, 159)],
    shortDescription:
      "Full-body exfoliation to leave skin feeling soft, smooth and refreshed.",
    longDescription:
      "A gentle full-body exfoliation followed by a nourishing body mask. Choose your preferred length for a polished, hydrated finish from shoulders to toes.",
    highlights: [
      "Full-body exfoliation",
      "Finished with a nourishing body mask",
      "1 hr, 75 min or 1.5 hrs",
    ],
    image: IMG.products,
  },
  {
    slug: "beautifying-facial",
    name: "Beautifying Facial",
    category: "body-facial",
    variants: [variant(30, 70), variant(45, 89), variant(60, 99)],
    shortDescription:
      "A restorative facial cleansing, exfoliating and nourishing the skin.",
    longDescription:
      "A relaxing facial ritual that cleanses, gently exfoliates and hydrates your skin. Your therapist tailors the treatment to leave your complexion looking refreshed and glowing, with a soothing facial massage.",
    highlights: [
      "Cleansing, exfoliation and hydration",
      "Relaxing facial massage",
      "30 min, 45 min or 1 hr",
    ],
    image: IMG.facial,
  },

  // ─── REMEDIAL THERAPY & CUPPING ───────────────────────────────────────────
  {
    slug: "remedial-therapy",
    name: "Remedial Therapy",
    category: "remedial",
    variants: [
      variant(30, 75),
      variant(45, 95),
      variant(60, 115),
      variant(75, 140),
      variant(90, 160),
    ],
    shortDescription:
      "Tailored hands-on therapy with Dean to ease muscular tightness and support comfortable movement.",
    longDescription:
      "A tailored hands-on session with our remedial therapist Dean. Your treatment begins with an assessment of muscular tension and areas of discomfort, followed by deep tissue techniques, trigger point therapy and assisted stretching (PNF & MET) to ease muscular tightness and support comfort and mobility. Private Health Fund Rebates are available for eligible treatments.",
    highlights: [
      "With therapist Dean",
      "Deep tissue, trigger point therapy and assisted stretching (PNF & MET)",
      "Private Health Fund Rebates Available",
    ],
    image: IMG.therapyDetail,
    featured: true,
    healthFundEligible: true,
    note: "Private Health Fund Rebates Available (HICAPS) for eligible Remedial Therapy treatments.",
  },
  {
    slug: "cupping-therapy",
    name: "Cupping Therapy (Add-on with Remedial Therapy)",
    category: "remedial",
    variants: [variant(15, 15, "+15 min add-on")],
    shortDescription:
      "A remedial add-on using static or walking cupping to help ease muscular tension.",
    longDescription:
      "Available as an add-on to a Remedial Therapy session, cupping uses static cups or walking (dynamic) cupping with oil to help relieve muscular tension and support relaxation. Temporary circular marks are superficial skin discolouration rather than bruises.",
    highlights: [
      "Add-on to Remedial Therapy",
      "Static cups or walking (dynamic) cupping with oil",
      "+$15 per 15 min",
    ],
    image: IMG.oil,
    note: "Add-on to a Remedial Therapy session. Temporary circular marks are superficial skin discolouration rather than bruises.",
  },
];

const FEATURED_ORDER = [
  "sasinan-premium-package",
  "traditional-thai-massage",
  "aromatherapy-oil-massage",
  "hot-stone-treatment",
  "remedial-therapy",
  "flower-promotion-package",
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return FEATURED_ORDER.map((slug) => getServiceBySlug(slug)).filter(
    (s): s is Service => Boolean(s),
  );
}

export function getRelatedServices(slug: string, limit = 3): Service[] {
  const target = getServiceBySlug(slug);
  if (!target) return [];
  return SERVICES.filter(
    (s) => s.category === target.category && s.slug !== slug,
  ).slice(0, limit);
}

export function isAddOnService(service: Service): boolean {
  return service.variants.every((v) => v.durationLabel.startsWith("+"));
}

export function getLowestPrice(service: Service): number {
  return Math.min(...service.variants.map((v) => v.priceAud));
}

export function getHighestPrice(service: Service): number {
  return Math.max(...service.variants.map((v) => v.priceAud));
}
