"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, type NavItem } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes whichever menu is open — expected of any disclosure.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onHome = pathname === "/";
  const transparent = onHome && !scrolled;

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    item.children?.some((c) => c.href === pathname) ||
    false;

  /* Small grace period on mouse-out so the pointer can travel from the
     trigger to the panel without the menu snapping shut. */
  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "bg-white/85 backdrop-blur-xl border-b border-line"
      }`}
      style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-baseline gap-2.5"
          aria-label="American Trading International — home"
        >
          <span
            className={`font-display text-2xl leading-none tracking-tight transition-colors duration-500 ${
              transparent ? "text-white" : "text-marine-900"
            }`}
          >
            ATI
          </span>
          <span
            className={`hidden text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 sm:block ${
              transparent ? "text-white/60" : "text-muted"
            }`}
          >
            American Trading
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = isActive(item);
            const linkClass = `rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
              transparent
                ? active
                  ? "text-white"
                  : "text-white/70 hover:text-white"
                : active
                  ? "text-marine-800 bg-marine-50"
                  : "text-muted hover:text-marine-800"
            }`;

            if (!item.children) {
              return (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              );
            }

            const expanded = menu === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => openMenu(item.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-haspopup="true"
                  onClick={() => setMenu(expanded ? null : item.label)}
                  onFocus={() => openMenu(item.label)}
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  {item.label}
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    aria-hidden
                    className={`transition-transform duration-300 ${
                      expanded ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      d="M2 4l3 3 3-3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div
                  onBlur={scheduleClose}
                  /* The panel stays in the DOM for the fade, so `inert` is what
                     actually takes it out of the tab order AND the accessibility
                     tree while closed — opacity-0 alone leaves it readable by a
                     screen reader. */
                  inert={!expanded}
                  className={`absolute left-0 top-[calc(100%+0.5rem)] w-56 origin-top rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-lift)] transition-all duration-300 ${
                    expanded
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMenu(null)}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-200 ${
                        pathname === child.href
                          ? "bg-marine-50 text-marine-800"
                          : "text-muted hover:bg-marine-50 hover:text-marine-800"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`btn hidden sm:inline-flex ${
              transparent ? "btn-on-dark" : "btn-primary"
            }`}
          >
            Start a conversation
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden ${
              transparent
                ? "border-white/25 text-white"
                : "border-line text-marine-800"
            }`}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-px w-4 bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-px w-4 bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-4 bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer — flat, no nesting */}
      <div
        className={`overflow-hidden border-t border-line bg-white transition-[max-height] duration-500 lg:hidden ${
          open ? "max-h-[40rem]" : "max-h-0 border-t-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
      >
        <nav className="shell flex flex-col gap-1 py-5">
          {nav.flatMap((item) =>
            item.children
              ? item.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-[0.9375rem] font-medium text-marine-900 transition-colors hover:bg-marine-50"
                  >
                    {c.label}
                  </Link>
                ))
              : [
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-[0.9375rem] font-medium text-marine-900 transition-colors hover:bg-marine-50"
                  >
                    {item.label}
                  </Link>,
                ]
          )}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-3"
          >
            Start a conversation
          </Link>
        </nav>
      </div>
    </header>
  );
}
