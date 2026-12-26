import type { StaticImageData } from "next/image";
import type { Text } from "@/i18n";

import buddha from "@/assets/fruit/buddhas-hand.jpg";
import fig from "@/assets/fruit/fig.jpg";
import figYellow from "@/assets/fruit/fig-yellow.jpg";
import lime from "@/assets/fruit/lime.jpg";
import mango from "@/assets/fruit/mango.jpg";
import mulberry from "@/assets/fruit/mulberry.jpg";
import papaya from "@/assets/fruit/papaya.jpg";
import peach from "@/assets/fruit/peach.jpg";
import pear from "@/assets/fruit/pear.jpg";
import pineapple from "@/assets/fruit/pineapple.jpg";
import apple from "@/assets/farm/apple.jpg";
import avocado from "@/assets/farm/avocado.jpg";
import mangoBig from "@/assets/farm/mango-big.jpg";
import mangoShed from "@/assets/farm/mango-shed.jpg";
import mulberryTree from "@/assets/farm/mulberry-tree.jpg";
import papayaField from "@/assets/farm/papaya-field.jpg";
import papayaYoung from "@/assets/farm/papaya-young.jpg";
import rose from "@/assets/farm/rose.jpg";
import rosemary from "@/assets/farm/rosemary.jpg";
import strawberry from "@/assets/farm/strawberry.jpg";

export type CategoryId = "mango" | "citrus" | "fig" | "papaya" | "stone" | "avocado" | "small";
export type SeasonId = "deciduous" | "fig" | "evergreen" | "papaya";

export type Size = {
  ft: number;
  price: number;
  /** false: a sample figure. true: a price the farm posted on Facebook. */
  confirmed: boolean;
};

export type Product = {
  slug: string;
  name: Text;
  /** Short local name, shown in Urdu on both versions of the site. */
  urdu: string;
  /** Extra words people type: roman Urdu, other spellings. */
  search: string;
  category: CategoryId;
  /** The farm's own photo, uncut. Portrait photos fit the arch best. */
  image: StaticImageData;
  about: Text;
  sizes: Size[];
  /** The farm has said it does not send these. */
  pickupOnly?: boolean;
  grafted?: boolean;
  varieties?: Text[];
  season?: SeasonId;
  photos?: { image: StaticImageData; label: Text; alt: Text }[];
};

const sample = (ft: number, price: number): Size => ({ ft, price, confirmed: false });
const posted = (ft: number, price: number): Size => ({ ft, price, confirmed: true });

export const products: Product[] = [
  {
    slug: "grafted-mango",
    name: { en: "Grafted mango", ur: "قلمی آم" },
    urdu: "آم",
    search: "aam",
    category: "mango",
    image: mango,
    about: { en: "Grafted, so it fruits true to its variety.", ur: "قلمی پودا، اس لیے پھل اپنی اصل قسم کا آتا ہے۔" },
    sizes: [
      sample(2, 700),
      sample(3, 1200),
      sample(4, 1900),
      sample(5, 2800),
      sample(6, 4400),
      sample(7, 6500),
      sample(8, 9800),
      sample(9, 14000),
      sample(10, 19000),
    ],
    grafted: true,
    varieties: [
      { en: "Chaunsa", ur: "چونسہ" },
      { en: "Sindhri", ur: "سندھڑی" },
      { en: "Anwar Ratol", ur: "انور رٹول" },
      { en: "Dusehri", ur: "دسہری" },
      { en: "Langra", ur: "لنگڑا" },
    ],
    season: "evergreen",
    photos: [
      {
        image: mangoBig,
        label: { en: "Ready to load", ur: "لوڈنگ کے لیے تیار" },
        alt: { en: "Mango trees with wrapped root balls", ur: "آم کے پودے جن کی جڑیں لپٹی ہوئی ہیں" },
      },
      {
        image: mangoShed,
        label: { en: "Under the net", ur: "جالی کے نیچے" },
        alt: { en: "Tall mango trees under the shade net", ur: "سبز جالی کے نیچے آم کے اونچے پودے" },
      },
    ],
  },
  {
    slug: "fig",
    name: { en: "Fig", ur: "انجیر" },
    urdu: "انجیر",
    search: "anjeer injeer",
    category: "fig",
    image: fig,
    about: { en: "Dark skin and sweet red flesh. Grows in the ground or in a large pot.", ur: "گہرا چھلکا اور میٹھا سرخ گودا۔ زمین میں بھی لگتا ہے اور بڑے گملے میں بھی۔" },
    sizes: [sample(3, 900)],
    season: "fig",
  },
  {
    slug: "seedless-persian-lime",
    name: { en: "Seedless Persian lime", ur: "بغیر بیج لیموں" },
    urdu: "لیموں",
    search: "nimbu leemu lemon citrus",
    category: "citrus",
    image: lime,
    about: { en: "Large, juicy and seedless. Pick it while it is still green.", ur: "بڑا، رس دار اور بغیر بیج۔ سبز رنگ میں ہی توڑ لیں۔" },
    sizes: [sample(2, 850)],
    season: "evergreen",
  },
  {
    slug: "red-lady-papaya",
    name: { en: "Red Lady papaya", ur: "ریڈ لیڈی پپیتا" },
    urdu: "پپیتا",
    search: "papita",
    category: "papaya",
    image: papayaField,
    about: { en: "Red, sweet flesh on a short plant. Comes in a 12 inch grow bag.", ur: "چھوٹے قد کا پودا، سرخ اور میٹھا گودا۔ بارہ انچ کے گرو بیگ میں۔" },
    sizes: [posted(2, 300)],
    pickupOnly: true,
    season: "papaya",
    photos: [
      {
        image: papayaYoung,
        label: { en: "In grow bags", ur: "گرو بیگ میں" },
        alt: { en: "Young papaya plants in grow bags", ur: "گرو بیگ میں پپیتے کے چھوٹے پودے" },
      },
    ],
  },
  {
    slug: "mulberry",
    name: { en: "Mulberry", ur: "شہتوت" },
    urdu: "شہتوت",
    search: "shahtoot toot",
    category: "fig",
    image: mulberry,
    about: { en: "Dark, sweet fruit in spring and quick shade in summer.", ur: "بہار میں گہرا میٹھا پھل اور گرمیوں میں جلد گھنا سایہ۔" },
    sizes: [sample(4, 700)],
    season: "fig",
    photos: [
      {
        image: mulberryTree,
        label: { en: "On the branch", ur: "شاخ پر" },
        alt: { en: "Ripe mulberries on the branch", ur: "شاخ پر پکے ہوئے شہتوت" },
      },
    ],
  },
  {
    slug: "buddhas-hand-citron",
    name: { en: "Buddha's hand citron", ur: "بدھا ہینڈ سٹرون" },
    urdu: "بدھا ہینڈ",
    search: "budha hand citrus",
    category: "citrus",
    image: buddha,
    about: { en: "A citron that grows in fingers. All peel and perfume, with almost no juice.", ur: "انگلیوں جیسی شکل کا ترنج۔ سارا مزہ چھلکے اور خوشبو کا ہے، رس تقریباً نہیں ہوتا۔" },
    sizes: [sample(3, 2200)],
    season: "evergreen",
  },
  {
    slug: "yellow-king-papaya",
    name: { en: "Yellow King papaya", ur: "یلو کنگ پپیتا" },
    urdu: "پپیتا",
    search: "papita",
    category: "papaya",
    image: papaya,
    about: { en: "Yellow fruit. The plant is seven months old, in a 12 inch grow bag.", ur: "زرد پھل۔ پودا سات ماہ کا ہے اور بارہ انچ کے گرو بیگ میں ہے۔" },
    sizes: [posted(3, 500)],
    pickupOnly: true,
    season: "papaya",
  },
  {
    slug: "doughnut-peach",
    name: { en: "Doughnut peach", ur: "چپٹا آڑو" },
    urdu: "آڑو",
    search: "aroo aaru donut",
    category: "stone",
    image: peach,
    about: { en: "Pink blossom first, then flat, sweet fruit.", ur: "پہلے گلابی پھول، پھر چپٹا اور میٹھا پھل۔" },
    sizes: [sample(4, 950)],
    season: "deciduous",
  },
  {
    slug: "desert-king-fig",
    name: { en: "Desert King fig", ur: "ڈیزرٹ کنگ انجیر" },
    urdu: "انجیر",
    search: "anjeer injeer",
    category: "fig",
    image: figYellow,
    about: { en: "Pale green to yellow skin over pink flesh.", ur: "ہلکا سبز سے زرد چھلکا، اندر گلابی گودا۔" },
    sizes: [sample(3, 1200)],
    season: "fig",
  },
  {
    slug: "pear",
    name: { en: "Pear", ur: "ناشپاتی" },
    urdu: "ناشپاتی",
    search: "nashpati",
    category: "stone",
    image: pear,
    about: { en: "Drops its leaves in winter, which is the time to plant it.", ur: "سردیوں میں پتے گراتا ہے اور یہی اسے لگانے کا وقت ہے۔" },
    sizes: [sample(4, 1000)],
    season: "deciduous",
  },
  {
    slug: "grafted-hass-avocado",
    name: { en: "Grafted Hass avocado", ur: "قلمی ہاس ایوکیڈو" },
    urdu: "ایوکیڈو",
    search: "avocado",
    category: "avocado",
    image: avocado,
    about: { en: "Grafted Hass. Shield it from frost and hot wind for the first few years.", ur: "قلمی ہاس۔ پہلے چند سال کورے اور لُو سے بچائیں۔" },
    sizes: [sample(3, 3200)],
    grafted: true,
    season: "evergreen",
  },
  {
    slug: "anna-apple",
    name: { en: "Anna apple", ur: "اینا سیب" },
    urdu: "سیب",
    search: "saib seb",
    category: "stone",
    image: apple,
    about: { en: "An apple that fruits without a hard winter, so it suits the plains.", ur: "ایسا سیب جسے سخت سردی درکار نہیں، اس لیے میدانی علاقوں کے لیے موزوں ہے۔" },
    sizes: [sample(4, 1100)],
    season: "deciduous",
  },
  {
    slug: "variegated-pineapple",
    name: { en: "Variegated pineapple", ur: "ویریگیٹڈ انناس" },
    urdu: "انناس",
    search: "ananas",
    category: "small",
    image: pineapple,
    about: { en: "Green leaves with cream stripes. Happy in a pot in bright light.", ur: "سبز پتوں پر کریم رنگ کی دھاریاں۔ روشن جگہ پر گملے میں خوب چلتا ہے۔" },
    sizes: [sample(2, 1500)],
  },
  {
    slug: "rose",
    name: { en: "Rose", ur: "گلاب" },
    urdu: "گلاب",
    search: "gulab",
    category: "small",
    image: rose,
    about: { en: "For a sunny bed or a deep pot.", ur: "دھوپ والی کیاری یا گہرے گملے کے لیے۔" },
    sizes: [sample(2, 450)],
  },
  {
    slug: "strawberry-wholesale",
    name: { en: "Strawberry, wholesale", ur: "اسٹرابیری، ہول سیل" },
    urdu: "اسٹرابیری",
    search: "strawberry",
    category: "small",
    image: strawberry,
    about: { en: "Small plants for rows, beds or pots, at the farm's wholesale price.", ur: "قطاروں، کیاریوں یا گملوں کے لیے چھوٹے پودے، فارم کے ہول سیل ریٹ پر۔" },
    sizes: [posted(1, 30)],
    pickupOnly: true,
  },
  {
    slug: "rosemary",
    name: { en: "Rosemary", ur: "روزمیری" },
    urdu: "روزمیری",
    search: "herb",
    category: "small",
    image: rosemary,
    about: { en: "An evergreen herb for the kitchen. Give it sun and let the soil dry between waterings.", ur: "باورچی خانے کی سدا بہار جڑی بوٹی۔ دھوپ دیں اور پانی تب دیں جب مٹی خشک ہو جائے۔" },
    sizes: [posted(2, 300)],
  },
];

export const categories: { id: CategoryId; name: Text; product: string }[] = [
  { id: "mango", name: { en: "Mango", ur: "آم" }, product: "grafted-mango" },
  { id: "citrus", name: { en: "Citrus", ur: "لیموں، ترنج" }, product: "seedless-persian-lime" },
  { id: "fig", name: { en: "Fig, mulberry", ur: "انجیر، شہتوت" }, product: "fig" },
  { id: "papaya", name: { en: "Papaya", ur: "پپیتا" }, product: "yellow-king-papaya" },
  { id: "stone", name: { en: "Peach and pear", ur: "آڑو، ناشپاتی" }, product: "doughnut-peach" },
  { id: "avocado", name: { en: "Avocado", ur: "ایوکیڈو" }, product: "grafted-hass-avocado" },
  { id: "small", name: { en: "Small plants", ur: "چھوٹے پودے" }, product: "variegated-pineapple" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** The size a card or a first visit shows. */
export const defaultSize = (p: Product) => p.sizes.find((s) => s.ft === 7) ?? p.sizes[0];
