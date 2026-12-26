import type { Metadata, Viewport } from "next";
import { Shell } from "@/components/shell";
import { siteUrl } from "@/config/site";
import "@/app/globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#e6f2c2" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ur">{children}</Shell>;
}
