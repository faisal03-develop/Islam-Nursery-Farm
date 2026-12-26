import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Islam Nursery Farm" };

/** Serves both languages, so it speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-lime p-6 text-center">
          <h1 className="display">Nothing grows here</h1>
          <p className="text-xl">This page does not exist, or it has moved.</p>
          <p lang="ur" dir="rtl" className="urdu text-xl leading-[2]">
            یہ صفحہ موجود نہیں ہے۔
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {/* Plain links: this page sits outside both root layouts */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="btn btn-leaf">
              Go to the home page
            </a>
            {}
            <a href="/ur" lang="ur" dir="rtl" className="btn btn-white urdu pb-2 leading-[1.9]!">
              ہوم پر جائیں
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
