const digest = (value: string) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));

export const hash = async (value: string) =>
  Array.from(new Uint8Array(await digest(value)), (b) => b.toString(16).padStart(2, "0")).join("");

/** Takes the same time whatever the answer, so timing gives nothing away. */
export const same = async (a: string, b: string) => crypto.subtle.timingSafeEqual(await digest(a), await digest(b));
