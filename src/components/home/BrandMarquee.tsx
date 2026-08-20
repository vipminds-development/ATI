import Img from "../Img";
import { brandLogos } from "@/lib/images";

/**
 * Real partner logos from the live site. Rendered at reduced opacity so the
 * strip reads as one texture rather than 34 competing brand identities; each
 * comes up to full colour on hover.
 */
export default function BrandMarquee() {
  const row = [...brandLogos, ...brandLogos];

  return (
    <section className="border-y border-line bg-white py-12">
      <p className="eyebrow text-center">Trusted by top U.S. brands</p>

      <div className="marquee-mask mt-9 overflow-hidden">
        <div className="marquee-track items-center">
          {row.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="relative mx-8 h-12 w-32 shrink-0 opacity-55 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0 lg:mx-10 lg:h-14 lg:w-36"
            >
              <Img
                src={brand.src}
                alt={brand.name}
                fill
                sizes="144px"
                className="object-contain"
                /* Decorative duplicate half of the marquee — hide from AT */
                aria-hidden={i >= brandLogos.length}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
