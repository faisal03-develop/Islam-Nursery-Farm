"use client";

import { fill, type Dict } from "@/i18n";

export function Stepper({
  value,
  min,
  onChange,
  name,
  t,
  large,
  className = "bg-pale",
}: {
  value: number;
  min: number;
  onChange: (n: number) => void;
  name: string;
  t: Dict["common"];
  large?: boolean;
  className?: string;
}) {
  const button = `latin flex items-center justify-center rounded-full text-2xl hover:bg-lime disabled:opacity-35 ${large ? "h-[62px] w-14" : "size-[46px]"}`;
  return (
    <div dir="ltr" className={`inline-flex items-center rounded-full ${className}`}>
      <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={fill(t.oneFewer, { name })}>
        −
      </button>
      <strong className="latin min-w-7 text-center" aria-live="polite">
        {value}
      </strong>
      <button type="button" className={button} disabled={value >= 999} onClick={() => onChange(value + 1)} aria-label={fill(t.oneMore, { name })}>
        +
      </button>
    </div>
  );
}
