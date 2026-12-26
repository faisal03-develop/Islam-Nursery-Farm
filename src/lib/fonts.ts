import localFont from "next/font/local";

export const figtree = localFont({
  src: "../assets/fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

/** 230 KB, so English pages load it without a preload. */
export const nastaliq = localFont({
  src: "../assets/fonts/noto-nastaliq-urdu.woff2",
  weight: "400 700",
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = `${figtree.variable} ${nastaliq.variable}`;
