import { Suspense } from "react";
import { Orders } from "@/components/admin/orders";

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[980px] flex-col gap-6 px-4 py-6 md:py-10">
      <Suspense fallback={<p className="py-20 text-center text-mute">Loading orders…</p>}>
        <Orders />
      </Suspense>
    </main>
  );
}
