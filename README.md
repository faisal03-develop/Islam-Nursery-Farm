# Islam Nursery Farm

Website and store for Islam Nursery Farm, Pattoki. English at `/`, Urdu at `/ur`.

Next.js 16, React 19, Tailwind CSS 4, TypeScript, MongoDB. The basket lives in the visitor's browser. An order is
checked on the server, saved with a number, and shown at `/admin`. If the database is missing or down, the buyer is
asked to send the same order on WhatsApp instead, so no sale is lost.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

### Orders page

1. Copy `.env.example` to `.env.local`.
2. Set `MONGODB_URI` and `ADMIN_PASSWORD`. Never commit `.env.local`; git already ignores it.
3. Restart, then open `/admin`. New orders appear by themselves every 30 seconds.

On the host, add the same two settings as environment variables.

`npm run build && npm start` runs the production version. `npm run lint` checks the code.

## Where things are

| To change | Open |
| --- | --- |
| Phone, links, delivery charges, sample price switch | `src/config/site.ts` |
| Plants, prices, heights, varieties | `src/data/catalogue.ts` |
| Planting months, reviews, orchard spacing | `src/data/farm.ts` |
| Any text, English or Urdu | `src/i18n/en.ts`, `src/i18n/ur.ts` |
| Saving orders, sign-in, the orders page | `src/server`, `src/app/admin` |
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
