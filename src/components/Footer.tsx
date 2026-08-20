import Link from "next/link";
import Img from "./Img";
import { company, footerNav, affiliations } from "@/lib/content";
import { affiliationLogos } from "@/lib/images";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-2xl leading-none tracking-tight text-marine-900">
                ATI
              </span>
              <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
                American Trading
              </span>
            </div>

            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              {company.description}
            </p>

            <address className="mt-7 space-y-1.5 text-[0.9375rem] not-italic text-muted">
              <div className="text-marine-900">{company.address}</div>
              <div>
                {company.city}, {company.country}
              </div>
              <div className="pt-2">
                <a
                  href={`tel:${company.phoneHref}`}
                  className="text-marine-800 transition-colors hover:text-copper-600"
                >
                  {company.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${company.email}`}
                  className="text-marine-800 transition-colors hover:text-copper-600"
                >
                  {company.email}
                </a>
              </div>
            </address>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h3 className="eyebrow">{col.heading}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.9375rem] text-muted transition-colors hover:text-marine-800"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap items-center gap-x-9 gap-y-5">
              {affiliations.map((a, i) => (
                <li key={a} className="relative h-9 w-24 opacity-60 grayscale">
                  <Img
                    src={affiliationLogos[i]}
                    alt={a}
                    fill
                    sizes="96px"
                    className="object-contain object-left"
                  />
                </li>
              ))}
            </ul>
            <p className="shrink-0 text-[0.8125rem] text-muted/80">
              © {new Date().getFullYear()} {company.name} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
