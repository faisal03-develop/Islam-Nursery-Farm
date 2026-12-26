import { en, type Dict } from "./en";
import { ur } from "./ur";

export type { Dict };
export type Lang = "en" | "ur";
export type Text = Record<Lang, string>;

export const langs: Lang[] = ["en", "ur"];

export const getDict = (lang: Lang): Dict => (lang === "ur" ? ur : en);

/** English lives at the root, Urdu under /ur. */
export const href = (lang: Lang, path: string) => (lang === "ur" ? (path === "/" ? "/ur" : `/ur${path}`) : path);

/** The same page in the other language. */
export function otherLang(pathname: string): string {
  if (pathname === "/ur") return "/";
  return pathname.startsWith("/ur/") ? pathname.slice(3) : href("ur", pathname);
}

/** fill("{n} plants", { n: 3 }) → "3 plants" */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
