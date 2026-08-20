import Img from "./Img";
import Reveal from "./Reveal";
import { markets } from "@/lib/images";

/**
 * All 81 markets, with the real flags from the live site.
 *
 * The original renders these as a flag wall with no names, which looks like
 * scale but tells a buyer nothing — you cannot scan it for your own country.
 * Naming every one makes it answer the only question a visitor actually has.
 *
 * NOTE: this deliberately does NOT stagger its children. At 81 items even a
 * 90ms stagger runs for seven seconds, so a reader scrolling at normal speed
 * arrives at the bottom of the grid before it has appeared. The block fades
 * in as one unit instead.
 */
export default function MarketGrid({ dark = false }: { dark?: boolean }) {
  return (
    <Reveal>
      <ul className="grid grid-cols-2 gap-x-8 gap-y-0 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {markets.map((m) => (
          <li
            key={m.name}
            className={`flex items-center gap-3 border-b py-3.5 ${
              dark ? "border-white/10" : "border-line"
            }`}
          >
            <span className="relative h-4 w-6 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10">
              <Img
                src={m.flag}
                alt=""
                fill
                sizes="24px"
                className="object-cover"
              />
            </span>
            <span
              className={`text-[0.8125rem] leading-tight ${
                dark ? "text-white/80" : "text-marine-900"
              }`}
            >
              {m.name}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
