import Image from "next/image";
import mangoDrawing from "@/assets/mango-drawing.svg";
import { Person, Sapling } from "./shapes";

/**
 * The plant drawn to scale beside a person of 5 ft 8 in.
 * The parent box stands for 10 feet, so 1 foot is 10% of its height.
 */
export function SizeScene({ ft, alt, mango, personClass }: { ft: number; alt: string; mango?: boolean; personClass: string }) {
  const plant = "h-full w-auto max-w-none";
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 flex items-end justify-center gap-[7%]">
      <div className={`h-[56.7%] ${personClass}`}>
        <Person />
      </div>
      <div className="transition-[height] duration-350" style={{ height: `${ft * 10}%` }}>
        {mango ? <Image src={mangoDrawing} alt="" loading="eager" className={plant} /> : <Sapling className={plant} />}
      </div>
    </div>
  );
}
