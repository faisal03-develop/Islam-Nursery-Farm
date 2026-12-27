export type Env = {
  DB: D1Database;
  ASSETS: Fetcher;
  /** A secret, set with `npx wrangler secret put ADMIN_PASSWORD`. */
  ADMIN_PASSWORD?: string;
  /** New-order emails. All three are missing until the domain is on Cloudflare. See README. */
  EMAIL?: SendEmail;
  ALERT_FROM?: string;
  ALERT_TO?: string;
};
