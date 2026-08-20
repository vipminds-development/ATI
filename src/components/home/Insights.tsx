import Img from "../Img";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { insights } from "@/lib/content";
import { insightImages } from "@/lib/images";

export default function Insights() {
  return (
    <section className="border-t border-line py-24 lg:py-28">
      <div className="shell">
        <SectionHead eyebrow="Insights" title="Notes from the trade *desk*." />

        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-3">
          {insights.map((post, i) => (
            <a
              key={post.slug}
              href={`https://www.american-trading.com/news/${post.slug}`}
              className="card card-hover group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-marine-100">
                <Img
                  src={insightImages[i]}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
                  style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <time className="text-[0.8125rem] text-muted">{post.date}</time>
                <h3 className="mt-2.5 flex-1 font-display text-xl leading-snug text-marine-950">
                  {post.title}
                </h3>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-marine-700 transition-colors group-hover:text-copper-600">
                  Read
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3 8h9m0 0-3.5-3.5M12 8l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
