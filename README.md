# Islam Nursery Farm

Website and store for Islam Nursery Farm, Pattoki. English at `/`, Urdu at `/ur`.

Next.js 16, React 19, Tailwind CSS 4, TypeScript, on Cloudflare's free plan. Pages and photos are plain files, which
Cloudflare serves for free. One small Worker (`/worker`) saves orders in a D1 database and serves the orders page at
`/admin`. If the database is down, the buyer is asked to send the same order on WhatsApp instead, so no sale is lost.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, pages only: a test order goes to the WhatsApp screen
```

To try saved orders and `/admin` on your computer, copy `.env.example` to `.env.local`, set `ADMIN_PASSWORD`, then:

```bash
npm run build && npm start      # http://localhost:3000, with its own local database
```

`npm run check` checks the code.

## Put it online

The first time:

```bash
npx wrangler login
npm run deploy
npx wrangler secret put ADMIN_PASSWORD      # asks for the live /admin password, 12 letters or more
```

After any change, `npm run deploy` is enough. It builds, updates the database tables, and publishes.

### Launch on the real domain

The domain is already added to Cloudflare, with "Always Use HTTPS" on.

1. In Lovable (Workspace settings, Workspace domains, Configure, Nameservers) replace the nameservers with
   `lola.ns.cloudflare.com` and `patrick.ns.cloudflare.com`. The old site can go offline from that moment.
2. When Cloudflare says the domain is active, open DNS, Records and delete the four A and AAAA records of the old site.
   Then uncomment `routes` in `wrangler.jsonc`.
3. Set `NEXT_PUBLIC_SITE_URL=https://islamnurseryfarm.shop` in `.env.local`, then `npm run deploy`. Cloudflare makes the
   HTTPS certificate by itself. This also opens the site to search engines.
4. For an email on every new order: in Cloudflare open Email Service, set up the domain and verify the farm's inbox. Then
   uncomment `send_email` and `vars` in `wrangler.jsonc`, put the address in `ALERT_TO`, and deploy again.

### Undo a mistake in the database

`npx wrangler d1 time-travel restore DB --timestamp=2026-12-26T10:00:00Z` takes it back to any minute of the last 7 days.

## Where things are

| To change | Open |
| --- | --- |
| Phone, links, delivery charges, sample price switch | `src/config/site.ts` |
| Plants, prices, heights, varieties | `src/data/catalogue.ts` |
| Planting months, reviews, orchard spacing | `src/data/farm.ts` |
| Any text, English or Urdu | `src/i18n/en.ts`, `src/i18n/ur.ts` |
| Photos of each plant | `src/data/photos.ts` |
| Saving orders, sign-in, order email | `worker`, `migrations` |
| The orders page | `src/components/admin` |
| Security headers | `public/_headers` |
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
