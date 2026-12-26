import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AutoRefresh } from "@/components/admin/auto-refresh";
import { SignIn } from "@/components/admin/sign-in";
import { Mark } from "@/components/header";
import { getDict } from "@/i18n";
import { feet, latinDigits, rupees } from "@/lib/format";
import { changeStatus, signOut } from "@/server/admin-actions";
import { adminReady, isAdmin } from "@/server/auth";
import { listOrders, statuses, type Order, type OrderLine, type Status } from "@/server/orders";

type Search = Promise<Record<string, string | string[] | undefined>>;

const t = getDict("en").common;

/** Urdu beside English, so everyone at the farm can use the page. */
const labels: Record<Status, { en: string; ur: string; color: string }> = {
  new: { en: "New", ur: "نیا", color: "bg-mango" },
  confirmed: { en: "Confirmed", ur: "تصدیق شدہ", color: "bg-lime" },
  sent: { en: "On the way", ur: "روانہ", color: "bg-mint" },
  done: { en: "Done", ur: "مکمل", color: "bg-leaf text-white" },
  cancelled: { en: "Cancelled", ur: "منسوخ", color: "bg-[#e4e0d8]" },
};

const deliveryNames = { courier: "Courier", cargo: "Cargo", truck: "Truck", pickup: "Farm pickup" };

const when = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" });

export default function AdminPage({ searchParams }: { searchParams: Search }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[980px] flex-col gap-6 px-4 py-6 md:py-10">
      <Suspense fallback={<p className="py-20 text-center text-mute">Loading orders…</p>}>
        <Gate searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Gate({ searchParams }: { searchParams: Search }) {
  // Decide per request: the settings are not there while the site is being built.
  await connection();
  if (await isAdmin()) return <Orders searchParams={searchParams} />;
  return (
    <div className="m-auto flex w-full max-w-[420px] flex-col items-center gap-5 rounded-[44px] bg-white p-8 text-center shadow-pill">
      <Mark className="size-20 text-[27px]" />
      <h1 className="title text-3xl!">Farm orders</h1>
      {adminReady ? (
        <SignIn />
      ) : (
        <p className="text-mute">
          This page is not set up yet. Add MONGODB_URI and ADMIN_PASSWORD (12 letters or more) to the server settings. The README explains
          how.
        </p>
      )}
    </div>
  );
}

async function Orders({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? params[key] : "");
  const status = statuses.find((s) => s === one("status"));
  const search = one("q").replace(/\p{Cc}/gu, "").trim().slice(0, 60);
  const asked = Math.max(1, Math.floor(Number(one("page"))) || 1);

  let result;
  try {
    result = await listOrders({ status, search, page: asked });
  } catch (error) {
    console.error("Orders not loaded", error);
    return <p className="py-20 text-center text-lg">The database is not answering. Reload the page in a minute.</p>;
  }
  const { rows, found, counts, pages, page } = result;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const link = (next: { status?: Status; page?: number }) => {
    const query = new URLSearchParams();
    if (next.status) query.set("status", next.status);
    if (search) query.set("q", search);
    if (next.page && next.page > 1) query.set("page", String(next.page));
    return query.size ? `/admin?${query}` : "/admin";
  };
  const tab = (active: boolean) =>
    `inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold ${active ? "bg-leaf text-white" : "bg-white hover:bg-lime"}`;

  return (
    <>
      <AutoRefresh waiting={counts.new} />
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Mark className="size-12 text-base" />
          <h1 className="title text-3xl!">Orders</h1>
        </div>
        <form action={signOut}>
          <button className="btn btn-sm btn-white">Sign out</button>
        </form>
      </header>

      <form action="/admin" role="search" className="flex gap-2">
        {status && <input type="hidden" name="status" value={status} />}
        <input
          type="search"
          name="q"
          defaultValue={search}
          aria-label="Search by name, phone or order number"
          placeholder="Name, phone or order number"
          className="field min-h-13!"
        />
        <button className="btn btn-sm btn-leaf">Search</button>
      </form>

      <nav aria-label="Order status" className="scroller -mx-4 flex gap-2 px-4">
        <Link href={link({})} aria-current={!status ? "page" : undefined} className={`shrink-0 ${tab(!status)}`}>
          All {total}
        </Link>
        {statuses.map((s) => (
          <Link key={s} href={link({ status: s })} aria-current={status === s ? "page" : undefined} className={`shrink-0 ${tab(status === s)}`}>
            {labels[s].en}
            <span lang="ur" className="urdu text-[15px] leading-[1.7]">
              {labels[s].ur}
            </span>
            {counts[s]}
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p className="rounded-[36px] bg-white p-10 text-center text-lg">{search || status ? "No orders match." : "No orders yet."}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {rows.map((o) => (
            <li key={o.number}>
              <OrderCard order={o} id={o._id.toHexString()} />
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-center gap-4">
          {page > 1 && (
            <Link href={link({ status, page: page - 1 })} className="btn btn-sm btn-white">
              Newer
            </Link>
          )}
          <span>
            Page {page} of {pages}, {found} orders
          </span>
          {page < pages && (
            <Link href={link({ status, page: page + 1 })} className="btn btn-sm btn-white">
              Older
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

function OrderCard({ order: o, id }: { order: Order; id: string }) {
  const international = `92${latinDigits(o.phone).slice(1)}`;
  const hello =
    o.lang === "ur"
      ? `السلام علیکم ${o.name}، اسلام نرسری فارم سے آپ کے آرڈر نمبر ${o.number} کے بارے میں۔`
      : `Salam ${o.name}, this is Islam Nursery Farm about your order ${o.number}.`;
  const label = labels[o.status];
  const byTruck = o.lines.some((l) => l.delivery === "truck");
  const samples = o.lines.some((l) => l.sample && l.price !== null);
  return (
    <article className="flex flex-col gap-4 rounded-[36px] bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-2xl font-[650] tracking-[-0.02em]">
          {o.number} <bdi>{o.name}</bdi>
        </h2>
        <span className={`rounded-full px-4 py-1 font-semibold ${label.color}`}>{label.en}</span>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <ul className="flex flex-col gap-2">
          {o.lines.map((l, i) => (
            <LineRow key={i} line={l} />
          ))}
          <li className="mt-1 flex justify-between gap-4 border-t border-[#dce7cb] pt-3">
            <span>Delivery</span>
            <span>{o.fee === null || (o.fee === 0 && byTruck) ? "To agree" : o.fee === 0 ? "None" : rupees(t, o.fee)}</span>
          </li>
          <li className="flex justify-between gap-4 text-xl font-[650]">
            <span>Total</span>
            <span>{o.total === null ? "To agree" : rupees(t, o.total)}</span>
          </li>
          {(samples || byTruck) && (
            <li className="text-[15px] text-mute">
              {[samples && "* Sample price: confirm the real one.", byTruck && "Truck charge is not in the total."].filter(Boolean).join(" ")}
            </li>
          )}
        </ul>
        <dl className="flex flex-col gap-2 [&_dt]:text-[15px] [&_dt]:text-mute">
          <div>
            <dt>Ordered</dt>
            <dd>{when.format(o.at)}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:+${international}`} className="font-semibold underline underline-offset-4">
                {o.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>{o.address ? "Deliver to" : "Collection"}</dt>
            <dd>
              <bdi>{o.address ? `${o.address}, ${o.city}` : "Collects from the farm"}</bdi>
            </dd>
          </div>
          <div>
            <dt>Payment</dt>
            <dd>{o.payment}</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={`https://wa.me/${international}?text=${encodeURIComponent(hello)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-leaf"
        >
          WhatsApp
        </a>
        <form action={changeStatus} className="flex flex-wrap gap-2" aria-label={`Change status of order ${o.number}`}>
          <input type="hidden" name="id" value={id} />
          {statuses
            .filter((s) => s !== o.status)
            .map((s) => (
              <button key={s} name="status" value={s} className="min-h-12 rounded-full bg-pale px-4 text-[17px] font-semibold hover:bg-lime">
                {labels[s].en}
              </button>
            ))}
        </form>
      </div>
    </article>
  );
}

function LineRow({ line: l }: { line: OrderLine }) {
  return (
    <li className="flex justify-between gap-4">
      <span>
        <strong className="font-[650]">
          {l.qty} × {l.name.en}
          {l.variety && `, ${l.variety.en}`}
        </strong>
        <span className="block text-[15px] text-mute">
          {feet(t, l.ft)}, {deliveryNames[l.delivery]}
        </span>
      </span>
      <span className="whitespace-nowrap">{l.price === null ? "Ask" : rupees(t, l.price * l.qty) + (l.sample ? "*" : "")}</span>
    </li>
  );
}
