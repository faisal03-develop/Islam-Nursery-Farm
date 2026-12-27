/** Everything about the farm that may change lives here. */
export const site = {
  name: "Islam Nursery Farm",
  nameUr: "اسلام نرسری فارم",
  phoneDisplay: "0343 6504722",
  phoneIntl: "923436504722",
  facebook: "https://www.facebook.com/Islamnurserypattoki/",
  maps: "https://maps.app.goo.gl/9exvgogaqwT2ZKNV7",
  plusCode: "XRX8+6V Pattoki",
  google: { rating: "4.6", reviews: "137" },
  facebookFollowers: "41K",
} as const;

/** Set NEXT_PUBLIC_SITE_URL to the real domain at launch. Until then search engines are told to stay out. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://islam-nursery-farm.altaffaisal532.workers.dev";
export const isLive = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

/**
 * Most prices in the catalogue are samples (`confirmed: false`).
 * true:  show them with a star and a "sample price" note.
 * false: show "Ask for price" instead, so the store can go live before the price list arrives.
 */
export const showSamplePrices = true;

/** Delivery charge per order, in rupees. Samples: the farm has not confirmed any of them. */
export const cities = [
  { id: "lahore", en: "Lahore", ur: "لاہور", fee: 350 },
  { id: "islamabad", en: "Islamabad", ur: "اسلام آباد", fee: 550 },
  { id: "karachi", en: "Karachi", ur: "کراچی", fee: 750 },
  { id: "multan", en: "Multan", ur: "ملتان", fee: 450 },
  { id: "peshawar", en: "Peshawar", ur: "پشاور", fee: 650 },
  { id: "other", en: "Another city", ur: "کوئی اور شہر", fee: null },
] as const;
export const feesConfirmed = false;

export type CityId = (typeof cities)[number]["id"];
