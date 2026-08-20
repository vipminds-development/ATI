import SectionHead from "../SectionHead";
import MarketGrid from "../MarketGrid";
import { markets } from "@/lib/images";

export default function GlobalReach() {
  return (
    <section className="bg-sand py-24 lg:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="Our global reach"
          title="Every market we actually *ship* to."
          body={`Not a list of countries we could reach — the ${markets.length} places our people already have relationships, registrations and route economics in hand. If yours is here, we have been there before.`}
        />

        <div className="mt-14">
          <MarketGrid />
        </div>
      </div>
    </section>
  );
}
