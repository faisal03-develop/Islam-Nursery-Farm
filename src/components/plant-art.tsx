import Image, { type StaticImageData } from "next/image";

/** A farm photo in the shape of the farm's gate. Decorative: the card carries the name. */
export function PlantArch({ image, sizes, eager }: { image: StaticImageData; sizes: string; eager?: boolean }) {
  return (
    <span className="arch relative block aspect-4/5 overflow-hidden bg-pale">
      <Image src={image} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
    </span>
  );
}

/** The same photo in a small circle, for the basket and filters. */
export function PlantDot({ image, className }: { image: StaticImageData; className: string }) {
  return <Image src={image} alt="" sizes="96px" className={`shrink-0 rounded-full object-cover ${className}`} />;
}
