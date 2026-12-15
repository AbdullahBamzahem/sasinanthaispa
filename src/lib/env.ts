function read(key: string, fallback?: string): string {
  const value = process.env[key];
  if (value === undefined || value === "") {
    if (fallback !== undefined) return fallback;
    if (typeof window === "undefined") {
      throw new Error(`Missing required env var: ${key}`);
    }
    return "";
  }
  return value;
}

function readNumber(key: string, fallback: number): number {
  const v = process.env[key];
  if (!v) return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export const env = {
  siteUrl: read("NEXT_PUBLIC_SITE_URL", "https://www.sasinanthaispa.com.au"),
  business: {
    name: read("NEXT_PUBLIC_BUSINESS_NAME", "Sasinan Thai Massage & Spa"),
    shortName: "Sasinan Thai Spa",
    address: read(
      "NEXT_PUBLIC_BUSINESS_ADDRESS",
      "Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075, Australia",
    ),
    streetAddress: "Unit 4 / 675 Sherwood Rd",
    locality: "Sherwood",
    region: "QLD",
    postcode: "4075",
    country: "AU",
    lat: readNumber("NEXT_PUBLIC_BUSINESS_LAT", -27.5319607),
    lng: readNumber("NEXT_PUBLIC_BUSINESS_LNG", 152.9786621),
    phone: read("NEXT_PUBLIC_BUSINESS_PHONE", "+61413766355"),
    phoneDisplay: "0413 766 355",
    email: read(
      "NEXT_PUBLIC_BUSINESS_EMAIL",
      "sasinanthaispa@gmail.com",
    ),
    facebook: read(
      "NEXT_PUBLIC_FACEBOOK_URL",
      "https://www.facebook.com/sasinanthaispa",
    ),
    googleMapsUrl:
      "https://www.google.com/maps/place/Sasinan+Thai+Spa/@-27.5316631,152.9812627,17z/data=!3m1!4b1!4m6!3m5!1s0x6b9151e0787ec2ad:0x5f05c9b40cacd81b!8m2!3d-27.5316631!4d152.9812627!16s%2Fg%2F11cryd5qdx",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3537.983855866297!2d152.97866207597102!3d-27.531960676283557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b9151e0787ec2ad%3A0x5f05c9b40cacd81b!2sSasinan%20Thai%20Spa!5e0!3m2!1sen!2sau!4v1751254759941!5m2!1sen!2sau",
  },
  hours: {
    mondayToSaturday: read("NEXT_PUBLIC_HOURS_MON_SAT", "09:00-18:00"),
    sunday: read("NEXT_PUBLIC_HOURS_SUN", "10:00-18:00"),
  },
  currency: "AUD",
  freshaUrl: read(
    "NEXT_PUBLIC_FRESHA_URL",
    "https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745",
  ),
};

export const RESPECT_NOTICE =
  "Sasinan Thai Spa does NOT provide any services of a sexual nature and asks all our valued clients to respect all our staff.";

export const GOOGLE_REVIEWS_URL = env.business.googleMapsUrl;

export type Env = typeof env;
