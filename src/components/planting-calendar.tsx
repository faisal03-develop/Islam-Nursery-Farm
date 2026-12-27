"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import peach from "@/assets/fruit/peach.jpg";
import { seasons } from "@/data/farm";
import type { Dict, Lang } from "@/i18n";
import { monthInPakistan } from "@/lib/format";

const never = () => () => {};

/** [0, 1, 11] → [[0, 2], [11, 1]]: start and length of each unbroken run. */
function runs(months: number[]) {
  const out: [number, number][] = [];
  for (const m of months) {
    const last = out[out.length - 1];
    if (last && last[0] + last[1] === m) last[1]++;
    else out.push([m, 1]);
  }
  return out;
}

const share = (n: number) => `${(n / 12) * 100}%`;

type Words = Pick<Dict["home"], "alt" | "monthTitles" | "season" | "calendar" | "months" | "monthsShort">;

/** Pages are files built once, so the visitor's browser moves the calendar on to the current month. */
export function PlantingCalendar({ lang, t, builtIn }: { lang: Lang; t: Words; builtIn: number }) {
  const now = useSyncExternalStore(never, monthInPakistan, () => builtIn);
  const grid = "grid items-center gap-x-4 gap-y-1 md:grid-cols-[190px_minmax(0,1fr)]";

  return (
    <section className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="flex flex-col items-start gap-4">
          <Image src={peach} alt={t.alt.peach} sizes="280px" className="arch mb-2 h-auto w-[clamp(190px,20vw,280px)]" />
          <h2 className="title">{t.monthTitles[now]}</h2>
          <p className="max-w-[27em] text-mute md:text-[19px]">{t.season}</p>
        </div>
        <div role="group" aria-label={t.calendar} className="flex min-w-0 flex-col gap-3.5">
          <div className={grid} aria-hidden="true">
            <span className="max-md:hidden" />
            <div className="grid grid-cols-12 text-center text-base text-mute">
              {t.months.map((m, i) => (
                <span key={m} className={i === now ? "rounded-full bg-mango font-[650] text-ink" : ""}>
                  <span className="md:hidden rtl:xl:hidden rtl:md:inline">{t.monthsShort[i]}</span>
                  <span className="max-md:hidden rtl:text-[13px] rtl:max-xl:hidden">{m}</span>
                </span>
              ))}
            </div>
          </div>
          {seasons.map((s) => (
            <div key={s.id} className={grid}>
              <strong className="leading-tight font-semibold rtl:leading-[1.9]">{s.name[lang]}</strong>
              <div className="relative h-[34px]">
                <span className="sr-only">{s.months.map((m) => t.months[m]).join(", ")}</span>
                <span className="absolute inset-x-0 top-4 h-0.5 rounded-full bg-[#dce7cb]" />
                {runs(s.months).map(([start, length]) => (
                  <span
                    key={start}
                    className="absolute top-[3px] h-7 rounded-full bg-[#6faf3c]"
                    style={{ insetInlineStart: share(start), width: share(length) }}
                  />
                ))}
                {s.months.includes(now) && (
                  <span
                    className="absolute top-[3px] h-7 rounded-full bg-mango"
                    style={{ insetInlineStart: share(now), width: share(1) }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
