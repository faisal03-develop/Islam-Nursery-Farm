"use client";

import Link from "next/link";
import { useState } from "react";
import { getProduct } from "@/data/catalogue";
import { fill, type Dict } from "@/i18n";
import { deliveryFor, deliveryText } from "@/lib/delivery";
import { feet, rupees, visiblePrice } from "@/lib/format";
import { Arrow } from "./icons";
import { SizeScene } from "./size-scene";

const mango = getProduct("grafted-mango")!;

export function HeightDemo({
  t,
  common,
  delivery,
  sizeAlt,
  sample,
  link,
}: {
  t: Pick<Dict["home"], "tall" | "tallText" | "tallLabel" | "seeMango">;
  common: Dict["common"];
  delivery: Dict["delivery"];
  sizeAlt: string;
  sample: string;
  link: string;
}) {
  const [ft, setFt] = useState(7);
  const size = mango.sizes.find((s) => s.ft === ft)!;
  const price = visiblePrice(size);
  const how = deliveryText(delivery, deliveryFor(mango, ft));

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className="flex flex-col gap-6">
        <h2 className="title">{t.tall}</h2>
        <p className="max-w-[27em] text-[#d6e8cf] md:text-[19px]">{t.tallText}</p>
        <label className="block [--track:#3d6a4b]">
          <span className="flex flex-wrap items-baseline gap-x-4">
            <strong className="text-[clamp(60px,7vw,100px)] leading-none font-[650] tracking-[-0.05em] text-sprout rtl:text-[clamp(48px,5vw,76px)] rtl:leading-[1.7] rtl:tracking-normal">
              {feet(common, ft)}
            </strong>
            <span className="md:text-xl">
              {price === null ? common.askPrice : rupees(common, price)}
              {price !== null && !size.confirmed && <span className="text-base text-[#d6e8cf]"> {sample}</span>}
            </span>
          </span>
          <input
            type="range"
            className="range mt-3"
            min={mango.sizes[0].ft}
            max={mango.sizes[mango.sizes.length - 1].ft}
            value={ft}
            onChange={(e) => setFt(Number(e.target.value))}
            aria-label={t.tallLabel}
            aria-valuetext={feet(common, ft)}
          />
        </label>
        <p className="min-h-[3em] md:text-[19px]" aria-live="polite">
          <strong>{how.how}</strong> {how.note}
        </p>
        <Link href={link} className="btn btn-mango self-start">
          {t.seeMango} <Arrow />
        </Link>
      </div>
      <div className="relative mx-auto h-[clamp(400px,44vw,620px)] w-full max-w-[600px]">
        <div className="arch absolute inset-x-0 inset-y-0 overflow-hidden bg-[#1f5236]">
          <div className="absolute inset-x-0 bottom-0 h-[13%] bg-[#2a6644]" />
        </div>
        <div className="absolute inset-x-[6%] top-[6%] bottom-[7%]">
          <SizeScene ft={ft} mango alt={fill(sizeAlt, { n: ft })} personClass="text-[#d6e8cf]" />
        </div>
      </div>
    </div>
  );
}
