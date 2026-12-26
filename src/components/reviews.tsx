"use client";

import { useState } from "react";
import { reviews } from "@/data/farm";
import type { Lang } from "@/i18n";

export function Reviews({ title, choose, lang }: { title: string; choose: string; lang: Lang }) {
  const [active, setActive] = useState(0);
  const review = reviews[active];
  return (
    <div className="mx-auto flex max-w-[1040px] flex-col items-center gap-6 px-(--side) text-center">
      <h2 className="text-lg text-mute">{title}</h2>
      <figure className="flex flex-col gap-5" aria-live="polite">
        <blockquote
          lang="en"
          dir="ltr"
          className="font-[family-name:var(--font-figtree)] flex min-h-[3.1em] items-center justify-center text-[clamp(32px,4.4vw,62px)] leading-[1.03] font-[650] tracking-[-0.035em] text-balance md:min-h-[2.1em]"
        >
          “{review.quote}”
        </blockquote>
        <figcaption className="text-mute md:text-[19px]">{review.who[lang]}</figcaption>
      </figure>
      <div role="group" aria-label={choose} className="flex flex-wrap justify-center gap-2">
        {reviews.map((r, i) => (
          <button key={r.short} type="button" className="chip" aria-pressed={i === active} onClick={() => setActive(i)}>
            {r.short}
          </button>
        ))}
      </div>
    </div>
  );
}
