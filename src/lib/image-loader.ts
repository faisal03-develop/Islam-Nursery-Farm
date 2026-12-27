import type { ImageLoaderProps } from "next/image";

/** Points each photo to a smaller copy that scripts/photos.mjs makes during the build. */
export default function photo({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/^\/_next\/static\/media\/(.+)\.jpg$/, `/photos/$1-${width}.webp`);
}
