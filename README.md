# Islam Nursery Farm

Website and store for Islam Nursery Farm, Pattoki. English at `/`, Urdu at `/ur`.

Next.js 16, React 19, Tailwind CSS 4, TypeScript. There is no database yet: the basket lives in the
visitor's browser, and an order is sent to the farm as a WhatsApp message.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

`npm run build && npm start` runs the production version. `npm run lint` checks the code.

## Where things are

| To change | Open |
| --- | --- |
| Phone, links, delivery charges, sample price switch | `src/config/site.ts` |
| Plants, prices, heights, varieties | `src/data/catalogue.ts` |
| Planting months, reviews, orchard spacing | `src/data/farm.ts` |
| Any text, English or Urdu | `src/i18n/en.ts`, `src/i18n/ur.ts` |
| How height decides delivery | `src/lib/delivery.ts` |
| The WhatsApp order message | `src/lib/order.ts` |
| Colours, type and shapes | `src/app/globals.css` |

Pages in `src/app/(en)` and `src/app/ur` are thin. The real pages are in `src/views` and serve both languages.

## Before launch

The farm must confirm these. Until then they are samples or assumptions.

- [ ] Prices with `sample(...)` in the catalogue. Change each to `posted(...)` when it is real, or set
      `showSamplePrices` to `false` to show "Ask for price" instead.
- [ ] Heights in stock, mango varieties, and that pear and rose are for sale
- [ ] Delivery charges per city, then set `feesConfirmed` to `true`
- [ ] Which heights go by courier, cargo and truck
- [ ] Cash on delivery, JazzCash or Easypaisa, and bank transfer
- [ ] The promise to send a photo of each plant before dispatch
- [ ] Planting months and orchard spacing
- [ ] That the tissue culture lab photo is the farm's own lab
- [ ] Permission for the photos, and the original files (these came from the farm's Facebook page)
- [ ] The official number: 0343 6504722 is used, 0324 4770707 also appears online
- [ ] A native Urdu reader's check of `src/i18n/ur.ts`
- [ ] `NEXT_PUBLIC_SITE_URL`, which also opens the site to search engines
