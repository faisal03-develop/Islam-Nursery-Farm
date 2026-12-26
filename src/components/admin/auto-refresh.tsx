"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Fetches new orders every 30 seconds while the page is in view, and shows how many wait in the tab title. */
export function AutoRefresh({ waiting }: { waiting: number }) {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, 30_000);
    return () => clearInterval(timer);
  }, [router]);
  useEffect(() => {
    document.title = `${waiting ? `(${waiting}) ` : ""}Orders | Islam Nursery Farm`;
  });
  return null;
}
