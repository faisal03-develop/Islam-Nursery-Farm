"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import mulberry from "@/assets/fruit/mulberry.jpg";
import peach from "@/assets/fruit/peach.jpg";
import { cities, showSamplePrices, type CityId } from "@/config/site";
import { fill, href, type Dict, type Lang } from "@/i18n";
import { emptyBasket, setQuantity, useBasket } from "@/lib/basket";
import { feet, plantCount, priceLabel, rupees, visiblePrice } from "@/lib/format";
import type { FullLine } from "@/lib/lines";
import { lineName, orderMessage, parseMobile, paymentsFor, summarise } from "@/lib/order";
import { whatsapp } from "@/lib/whatsapp";
import { placeOrder, type OrderResult } from "@/server/place-order";
import { Arrow, WhatsApp } from "./icons";
import { PlantDot } from "./plant-art";
import { Stepper } from "./stepper";

type Fields = { name: string; phone: string; address: string };
type Errors = Partial<Record<keyof Fields, string>>;
/**
 * saved: the farm has the order. sent: saving failed, so WhatsApp carries it. done: the buyer says they pressed send.
 * Next.js keeps this page alive after the buyer leaves it, so these steps end once the basket changes.
 */
type Step =
  | { at: "form" }
  | { at: "saved"; number: number; url: string }
  | { at: "sent"; url: string; basket: FullLine[] }
  | { at: "done" };

/** Marks one order across retries, so a lost reply never makes two. Works without https, unlike randomUUID. */
const newOrderId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

const PATIENCE = 12_000;

const heading = "text-[26px] leading-tight font-[650] tracking-[-0.03em] md:text-3xl rtl:text-2xl rtl:leading-[2] rtl:tracking-normal";

export function CheckoutForm({ lang, dict }: { lang: Lang; dict: Dict }) {
  const t = dict.checkout;
  const c = dict.common;
  const { lines, count, ready } = useBasket();
  const [fields, setFields] = useState<Fields>({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [cityId, setCity] = useState<CityId>("lahore");
  const [pay, setPay] = useState(0);
  const [step, setStep] = useState<Step>({ at: "form" });
  const [placing, setPlacing] = useState(false);
  const [problem, setProblem] = useState("");
  const orderId = useRef("");

  const go = (next: Step) => {
    setStep(next);
    window.scrollTo({ top: 0 });
  };

  if (step.at === "saved" && count === 0) {
    return (
      <Panel title={fill(t.savedTitle, { n: step.number })} text={t.savedText}>
        <Link href={href(lang, "/shop")} className="btn btn-leaf">
          {t.keep}
        </Link>
        <a href={step.url} target="_blank" rel="noopener" className="btn btn-white">
          <WhatsApp /> {t.savedMessage}
        </a>
      </Panel>
    );
  }
  if (step.at === "done" && count === 0) {
    return (
      <Panel title={t.doneTitle} text={t.doneText}>
        <Link href={href(lang, "/shop")} className="btn btn-leaf">
          {t.keep}
        </Link>
      </Panel>
    );
  }
  if (step.at === "sent" && step.basket === lines) {
    return (
      <Panel title={t.sentTitle} text={t.sentText}>
        <a href={step.url} target="_blank" rel="noopener" className="btn btn-leaf">
          <WhatsApp /> {t.openWhatsApp}
        </a>
        <button
          type="button"
          className="btn btn-mango"
          onClick={() => {
            orderId.current = "";
            emptyBasket();
            go({ at: "done" });
          }}
        >
          {t.didSend}
        </button>
        <button type="button" className="btn btn-white" onClick={() => go({ at: "form" })}>
          {t.change}
        </button>
      </Panel>
    );
  }

  const s = summarise(lines, cityId);
  const travels = s.coming.length + s.truck.length > 0;
  const payments = paymentsFor(t, travels);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (placing) return;
    const phone = parseMobile(fields.phone);
    const next: Errors = {};
    if (!fields.name.trim()) next.name = t.errorName;
    if (!phone) next.phone = t.errorPhone;
    if (travels && !fields.address.trim()) next.address = t.errorAddress;
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first || !phone) {
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const customer = { name: fields.name.trim(), phone, address: fields.address.trim(), payment: payments[pay][0] };
    const message = (number?: number) => whatsapp(orderMessage(lines, cityId, customer, dict, lang, number));

    setProblem("");
    setPlacing(true);
    orderId.current ||= newOrderId();
    const offline: OrderResult = { saved: false, reason: "offline" };
    const result = await Promise.race([
      placeOrder({
        id: orderId.current,
        lang,
        lines: lines.map(({ slug, ft, variety, qty }) => ({ slug, ft, variety, qty })),
        city: cityId,
        name: customer.name,
        phone,
        address: customer.address,
        payment: pay,
      }).catch(() => offline),
      new Promise<OrderResult>((resolve) => setTimeout(resolve, PATIENCE, offline)),
    ]);
    setPlacing(false);

    if (result.saved) {
      orderId.current = "";
      emptyBasket();
      go({ at: "saved", number: result.number, url: message(result.number) });
    } else if (result.reason === "invalid") {
      setProblem(t.errorInvalid);
    } else {
      go({ at: "sent", url: message(), basket: lines });
    }
  }

  const field = (key: keyof Fields, label: string, placeholder: string, props: { type?: string; autoComplete: string; dir?: string }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={key} className="ps-6 font-semibold">
        {label}
      </label>
      <input
        id={key}
        name={key}
        value={fields[key]}
        placeholder={placeholder}
        maxLength={key === "address" ? 200 : 60}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        onChange={(e) => {
          setFields({ ...fields, [key]: e.target.value });
          setErrors({ ...errors, [key]: undefined });
        }}
        className="field"
        {...props}
      />
      {errors[key] && (
        <p id={`${key}-error`} className="ps-6 text-base text-[#b3261e]">
          {errors[key]}
        </p>
      )}
    </div>
  );

  const list = (items: FullLine[], stepper?: string) => (
    <ul className="flex flex-col gap-5">
      {items.map((l) => (
        <BasketLine key={l.key} line={l} lang={lang} dict={dict} stepper={stepper} />
      ))}
    </ul>
  );

  const total = s.total === null ? null : rupees(c, s.total);
  const extra = [s.coming.length > 0 && s.fee === null && t.plusDelivery, s.truck.length > 0 && t.plusTruck].filter(Boolean);

  return (
    <section className="wrap flex min-h-[60vh] flex-col gap-7 pt-4 pb-14 md:gap-9 md:pt-8 md:pb-24">
      <h1 className="display max-md:text-[44px]! rtl:max-md:text-[34px]!">{t.title}</h1>

      <noscript>
        <p className="text-xl">
          {t.noScript}{" "}
          <a href={whatsapp()} className="font-semibold text-leaf underline underline-offset-4">
            {c.askWhatsApp}
          </a>
        </p>
      </noscript>

      {ready && count === 0 && (
        <div className="flex flex-col items-start gap-5">
          <p className="text-xl">{t.empty}</p>
          <Link href={href(lang, "/shop")} className="btn btn-leaf">
            {t.emptyLink} <Arrow />
          </Link>
        </div>
      )}

      {ready && count > 0 && (
        <form noValidate onSubmit={submit} className="grid items-start gap-11 lg:grid-cols-[1.6fr_1fr] lg:gap-[clamp(32px,5vw,80px)]">
          <div className="flex min-w-0 flex-col gap-9 md:gap-11">
            {s.coming.length > 0 && (
              <div className="flex flex-col gap-5">
                <h2 className={heading}>{t.coming}</h2>
                {list(s.coming)}
              </div>
            )}
            {s.truck.length > 0 && (
              <div className="flex flex-col gap-5">
                <div>
                  <h2 className={heading}>{t.byTruck}</h2>
                  <p className="pt-1.5 text-mute">{t.byTruckText}</p>
                </div>
                {list(s.truck)}
              </div>
            )}
            {s.pickup.length > 0 && (
              <div className="flex flex-col gap-5 rounded-[36px] bg-butter p-5 [--color-mute:#4c4524] md:rounded-[44px] md:p-9">
                <div>
                  <h2 className={heading}>{t.waiting}</h2>
                  <p className="pt-1.5 text-mute">{t.waitingText}</p>
                </div>
                {list(s.pickup, "bg-white")}
              </div>
            )}

            <div className="flex flex-col gap-5">
              <h2 className={heading}>{travels ? t.where : t.who}</h2>
              <div className="grid gap-4.5 sm:grid-cols-2">
                {field("name", t.name, t.namePlaceholder, { autoComplete: "name" })}
                {field("phone", t.phone, "0300 1234567", { type: "tel", autoComplete: "tel", dir: "ltr" })}
                {travels && (
                  <>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="city" className="ps-6 font-semibold">
                        {t.city}
                      </label>
                      <select id="city" value={cityId} onChange={(e) => setCity(e.target.value as CityId)} className="field">
                        {cities.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    {field("address", t.addressLabel, t.addressPlaceholder, { autoComplete: "street-address" })}
                  </>
                )}
              </div>
            </div>

            <fieldset className="flex min-w-0 flex-col gap-2.5">
              <legend className={`${heading} pb-4.5`}>{t.pay}</legend>
              {payments.map(([title, text], i) => (
                <label
                  key={title}
                  className={`flex min-h-[70px] cursor-pointer items-center gap-4 rounded-[38px] px-6 py-2 has-focus-visible:outline-3 has-focus-visible:outline-ink ${i === pay ? "bg-lime" : "bg-pale"}`}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={i === pay}
                    onChange={() => setPay(i)}
                    className="size-6 shrink-0 accent-leaf outline-none"
                  />
                  <span className="leading-[1.3] rtl:leading-[1.9]">
                    <strong className="block font-[650] md:text-[19px]">{title}</strong>
                    <span className="text-base text-mute md:text-[17px]">{text}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="flex flex-col gap-4 rounded-[170px_170px_48px_48px] bg-lime px-7 pb-9 lg:sticky lg:top-[130px] lg:px-[clamp(26px,3vw,42px)]">
            <Image src={mulberry} alt="" sizes="190px" className="mx-auto mt-7 size-[150px] rounded-full object-cover md:size-[190px]" />
            <div className="flex justify-between gap-4">
              <span>{plantCount(c, count)}</span>
              <span>{s.plants === null ? t.toAgree : rupees(c, s.plants)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>{s.coming.length > 0 ? fill(t.deliveryTo, { city: s.city[lang] }) : s.truck.length > 0 ? t.byTruck : t.deliveryNone}</span>
              <span className="text-end">
                {s.coming.length > 0 ? (s.fee === null ? t.toAgree : rupees(c, s.fee)) : s.truck.length > 0 ? t.toAgree : t.free}
              </span>
            </div>
            <p aria-live="polite">
              {t.toPay}
              <strong
                className={`block leading-none font-[650] tracking-[-0.05em] rtl:leading-[1.8] rtl:tracking-normal ${total ? "text-[clamp(46px,4.6vw,66px)] rtl:text-[clamp(34px,3.4vw,48px)]" : "text-3xl"}`}
              >
                {total ?? t.totalUnknown}
              </strong>
              {extra.map((text) => (
                <span key={String(text)} className="block pt-1 text-base">
                  {text}
                </span>
              ))}
            </p>
            <button type="submit" disabled={placing} className="btn btn-leaf min-h-16! w-full disabled:opacity-70">
              {placing ? t.placing : t.place}
            </button>
            <p role="alert" className="text-[17px] text-[#8c1d18] empty:hidden">
              {problem}
            </p>
            <p className="text-[17px] text-[#2c4a36]">{t.promise}</p>
            <p className="text-[15px] text-[#3f5a41]">{showSamplePrices ? t.samples : t.confirmNote}</p>
          </aside>

          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 bg-white px-4 pt-2.5 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-6px_22px_rgb(21_61_39/0.1)] md:hidden">
            <p className="leading-tight rtl:leading-[1.8]">
              <span className="text-sm text-mute">{t.toPay}</span>
              <strong className="block text-2xl font-[650] tracking-[-0.03em] rtl:text-xl rtl:tracking-normal">{total ?? t.toAgree}</strong>
            </p>
            <button type="submit" disabled={placing} className="btn btn-leaf disabled:opacity-70">
              {placing ? t.placing : t.place}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

function BasketLine({ line, lang, dict, stepper }: { line: FullLine; lang: Lang; dict: Dict; stepper?: string }) {
  const c = dict.common;
  const price = visiblePrice(line.size);
  const name = lineName(line, lang);
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2.5 md:gap-x-5">
      <PlantDot image={line.product.image} className="size-[68px] md:size-24" />
      <div className="min-w-0 flex-1 basis-[160px] leading-[1.3] rtl:leading-[1.95]">
        <h3 className="text-lg font-[650] tracking-[-0.015em] md:text-[21px] rtl:tracking-normal">
          <Link href={href(lang, `/shop/${line.slug}`)} className="hover:underline">
            {name}
          </Link>
        </h3>
        <p className="text-base text-mute md:text-[17px]">
          {price === null
            ? feet(c, line.ft)
            : fill(dict.checkout.each, { ft: feet(c, line.ft), price: priceLabel(c, line.size) })}
        </p>
      </div>
      <div className="flex items-center gap-3 max-sm:w-full max-sm:justify-between max-sm:ps-[84px] max-[360px]:ps-0 max-[300px]:flex-wrap">
        <Stepper value={line.qty} min={0} onChange={(n) => setQuantity(line.key, n)} name={name} t={c} className={stepper} />
        <strong className="text-end sm:min-w-[88px] text-lg font-[650] md:text-xl">
          {price === null ? "" : rupees(c, price * line.qty)}
        </strong>
      </div>
    </li>
  );
}

function Panel({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="px-3.5 pt-5 pb-14 md:px-[clamp(14px,3vw,44px)]">
      <div className="flex flex-col items-center gap-6 rounded-[clamp(36px,5vw,72px)] bg-lime px-6 py-[clamp(40px,6vw,96px)] text-center">
        <Image src={peach} alt="" sizes="190px" loading="eager" className="arch h-auto w-[150px] md:w-[190px]" />
        <h1 ref={focusOnArrival} tabIndex={-1} className="display max-w-[10em] outline-none!">
          {title}
        </h1>
        <p className="max-w-[28em] md:text-[21px]">{text}</p>
        <div className="flex flex-wrap justify-center gap-2.5">{children}</div>
      </div>
    </section>
  );
}

/** Moves screen readers to the new step. */
const focusOnArrival = (el: HTMLElement | null) => el?.focus({ preventScroll: true });
