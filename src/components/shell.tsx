import { Suspense, type ReactNode } from "react";
import { site, siteUrl } from "@/config/site";
import { getDict, href, type Lang } from "@/i18n";
import { fontVariables } from "@/lib/fonts";
import { whatsapp } from "@/lib/whatsapp";
import { Footer } from "./footer";
import { Header } from "./header";
import { Gate, Home, Rows, Sprout, WhatsApp } from "./icons";
import { TabBar } from "./nav";

const business = {
  "@context": "https://schema.org",
  "@type": "GardenStore",
  name: site.name,
  alternateName: site.nameUr,
  url: siteUrl,
  telephone: `+${site.phoneIntl}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lahore-Multan Road",
    addressLocality: "Pattoki",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHours: "Mo-Su 00:00-23:59",
  hasMap: site.maps,
  sameAs: [site.facebook],
};

/** The whole document, shared by the English and the Urdu root layout. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const dict = getDict(lang);
  const t = dict.common;
  return (
    <html lang={lang} dir={lang === "ur" ? "rtl" : "ltr"} className={fontVariables}>
      <body>
        <a href="#main" className="btn btn-mango fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">
          {t.skip}
        </a>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <Suspense>
          <TabBar
            label={t.mainNav}
            tabs={[
              { href: href(lang, "/"), text: t.home, icon: <Home /> },
              { href: href(lang, "/shop"), text: t.shop, icon: <Sprout /> },
              { href: href(lang, "/orchards"), text: t.orchards, icon: <Rows /> },
              { href: href(lang, "/our-farm"), text: t.farm, icon: <Gate /> },
              { href: whatsapp(), text: t.ask, icon: <WhatsApp />, external: true },
            ]}
          />
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
