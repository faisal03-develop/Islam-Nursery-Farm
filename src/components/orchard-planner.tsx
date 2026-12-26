"use client";

import { useState } from "react";
import { crops } from "@/data/farm";
import { fill, type Dict, type Lang } from "@/i18n";
import { feet, number } from "@/lib/format";
import { whatsapp } from "@/lib/whatsapp";
import { WhatsApp } from "./icons";

const ACRE_SIDE_FT = Math.sqrt(43560);
const HEIGHTS = [2, 4, 7];
const FIELD = 392;

function Slider({ label, text, value, min, max, onChange }: {
  label: string;
  text: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 md:text-[19px]">
      <span className="flex items-baseline justify-between gap-3">
        {label}
        <strong className="text-[26px] leading-tight font-[650] tracking-[-0.03em] rtl:leading-[1.8] rtl:tracking-normal">{text}</strong>
      </span>
      <input
        type="range"
        className="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function OrchardPlanner({ t, common, lang }: { t: Dict["orchards"]; common: Dict["common"]; lang: Lang }) {
  const [cropIndex, setCrop] = useState(0);
  const [acres, setAcres] = useState(5);
  const [rowGap, setRowGap] = useState(crops[0].rows);
  const [plantGap, setPlantGap] = useState(crops[0].plants);
  const [ft, setFt] = useState(4);

  const crop = crops[cropIndex];
  const rows = Math.max(1, Math.round(ACRE_SIDE_FT / rowGap));
  const cols = Math.max(1, Math.round(ACRE_SIDE_FT / plantGap));
  const perAcre = rows * cols;
  const total = perAcre * acres;

  const cellW = FIELD / cols;
  const cellH = FIELD / rows;
  const scale = Math.min(1.9, Math.min(cellW, cellH) / 25);

  const name = crop.name[lang].toLowerCase();
  const acresText = acres === 1 ? t.acre : fill(t.acres, { n: acres });
  const plot = fill(t.plot, { rows, cols, n: perAcre });
  const message = fill(t.message, {
    n: number(total),
    crop: name,
    ft: feet(common, ft),
    acres: acresText,
    rows: rowGap,
    gap: plantGap,
  });

  return (
    <div className="flex flex-col gap-7 md:gap-11">
      <h2 className="title">{t.what}</h2>
      <div role="group" aria-label={t.fruit} className="flex flex-wrap gap-2.5 [--chip:var(--color-pale)]">
        {crops.map((c, i) => (
          <button
            key={c.name.en}
            type="button"
            className="chip md:min-h-16! md:px-6.5! md:text-xl!"
            aria-pressed={i === cropIndex}
            onClick={() => {
              setCrop(i);
              setRowGap(c.rows);
              setPlantGap(c.plants);
            }}
          >
            {c.name[lang]}
            {lang === "en" && (
              <span lang="ur" className="urdu leading-[1.7]">
                {c.urdu}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-9 md:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-14">
        <div className="flex flex-col gap-5">
          <Slider label={t.land} text={acresText} value={acres} min={1} max={50} onChange={setAcres} />
          <Slider label={t.rows} text={feet(common, rowGap)} value={rowGap} min={10} max={40} onChange={setRowGap} />
          <Slider label={t.plantsGap} text={feet(common, plantGap)} value={plantGap} min={8} max={40} onChange={setPlantGap} />
          <div className="flex flex-col gap-2.5">
            <span id="plant-height" className="md:text-[19px]">
              {t.height}
            </span>
            <div role="group" aria-labelledby="plant-height" className="flex rounded-full bg-pale p-1.5 [--chip:transparent]">
              {HEIGHTS.map((h) => (
                <button key={h} type="button" className="chip flex-1!" aria-pressed={h === ft} onClick={() => setFt(h)}>
                  {feet(common, h)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <figure className="flex flex-col items-center gap-3.5">
          <svg viewBox="0 0 440 440" aria-hidden="true" className="h-auto w-full max-w-[460px]">
            <path
              d="M58 24C150 2 300 8 384 30 428 44 436 130 434 222S424 392 380 414C300 436 140 440 58 416 14 398 6 312 6 220S14 40 58 24z"
              fill="#bfdd8e"
            />
            {Array.from({ length: perAcre }, (_, i) => {
              const x = 24 + ((i % cols) + 0.5) * cellW;
              const y = 24 + (Math.floor(i / cols) + 0.5) * cellH;
              return (
                <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(2)})`}>
                  <ellipse cx="2.5" cy="4" rx="10" ry="9.5" fill="#8db65a" />
                  <circle r="9.5" fill="#2f7a3f" />
                  <circle cx="-2.5" cy="-3" r="5.5" fill="#4f9c4b" />
                </g>
              );
            })}
          </svg>
          <figcaption className="text-center text-mute">{plot}</figcaption>
        </figure>

        <div className="flex flex-col gap-6 md:max-lg:col-span-2">
          <p aria-live="polite">
            <span className="block text-mute md:text-xl">{t.need}</span>
            <span className="latin block text-[clamp(76px,9vw,136px)] leading-[0.95]! font-[650] tracking-[-0.06em] text-leaf">
              {number(total)}
            </span>
            <span className="block pt-1 text-xl font-[550] md:text-[22px]">{fill(t.result, { crop: name, acres: acresText })}</span>
          </p>
          <p className="rounded-[28px] rounded-ee-lg bg-[#ddf5d0] px-6 py-4 leading-[1.42] rtl:leading-[2.1]">{message}</p>
          <a href={whatsapp(message)} target="_blank" rel="noopener" className="btn btn-leaf">
            <WhatsApp /> {t.send}
          </a>
        </div>
      </div>
      <p className="text-base text-mute">{t.spacing}</p>
    </div>
  );
}
