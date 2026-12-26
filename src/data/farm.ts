import type { Text } from "@/i18n";
import type { SeasonId } from "./catalogue";

/** Planting months, 0 = January. General guidance for Punjab; the farm should confirm it. */
export const seasons: { id: SeasonId | "olive" | "citrus"; name: Text; months: number[] }[] = [
  { id: "deciduous", name: { en: "Peach, plum, apple", ur: "آڑو، آلوچہ، سیب" }, months: [0, 1, 11] },
  { id: "fig", name: { en: "Fig, grape, mulberry", ur: "انجیر، انگور، شہتوت" }, months: [0, 1] },
  { id: "evergreen", name: { en: "Mango, chikoo, lychee", ur: "آم، چیکو، لیچی" }, months: [1, 2, 7, 8] },
  { id: "citrus", name: { en: "Citrus and guava", ur: "لیموں، کینو، امرود" }, months: [1, 2, 7, 8] },
  { id: "olive", name: { en: "Olive", ur: "زیتون" }, months: [1, 2, 7, 8] },
  { id: "papaya", name: { en: "Papaya", ur: "پپیتا" }, months: [2, 3, 8, 9] },
];

export const seasonMonths = (id: SeasonId) => seasons.find((s) => s.id === id)!.months;

/** Names on the farm's own board that the store does not list yet. They open a WhatsApp question. */
export const board: { en: string; ur: string; href?: string }[] = [
  { en: "Olive, 8 kinds", ur: "زیتون" },
  { en: "Avocado", ur: "ایوکیڈو", href: "/shop?fruit=avocado" },
  { en: "Grape", ur: "انگور" },
  { en: "Dragon fruit", ur: "ڈریگن فروٹ" },
  { en: "Pineapple", ur: "انناس", href: "/shop/variegated-pineapple" },
  { en: "Custard apple", ur: "شریفہ" },
  { en: "Jackfruit", ur: "جیک فروٹ" },
  { en: "Ber", ur: "بیری" },
  { en: "Bael", ur: "بیل گری" },
  { en: "Cardamom", ur: "الائچی" },
  { en: "Harar", ur: "ہریڑ" },
];

/** Public Google reviews, quoted as written. */
export const reviews: { quote: string; short: string; who: Text }[] = [
  {
    quote: "received them well packaged and without any damage",
    short: "Dr. Fareed",
    who: {
      en: "Dr. Fareed A. Faruqui, who ordered a lychee and a black guava to Karachi",
      ur: "ڈاکٹر فرید اے فاروقی، جنہوں نے کراچی کے لیے لیچی اور کالا امرود منگوایا",
    },
  },
  {
    quote: "Very reasonable rates and negotiation possible.",
    short: "Adeel A",
    who: { en: "Adeel A, Local Guide", ur: "عدیل اے، لوکل گائیڈ" },
  },
  {
    quote: "All fruits plants got from this place for my farm",
    short: "Mohsin Awais",
    who: { en: "Mohsin Awais, Local Guide", ur: "محسن اویس، لوکل گائیڈ" },
  },
];

/** Orchard planner. Spacing in feet: common starting values, to be confirmed by the farm. */
export const crops: { name: Text; urdu: string; rows: number; plants: number }[] = [
  { name: { en: "Mango", ur: "آم" }, urdu: "آم", rows: 30, plants: 30 },
  { name: { en: "Citrus", ur: "کینو، لیموں" }, urdu: "لیموں", rows: 20, plants: 20 },
  { name: { en: "Olive", ur: "زیتون" }, urdu: "زیتون", rows: 20, plants: 20 },
  { name: { en: "Guava", ur: "امرود" }, urdu: "امرود", rows: 18, plants: 18 },
  { name: { en: "Fig", ur: "انجیر" }, urdu: "انجیر", rows: 15, plants: 15 },
  { name: { en: "Avocado", ur: "ایوکیڈو" }, urdu: "ایوکیڈو", rows: 20, plants: 20 },
];
