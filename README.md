# ATI — American Trading International

A rebuild of [american-trading.com](https://www.american-trading.com/), currently a
Webflow template. Next.js App Router + TypeScript + Tailwind 4, with GSAP/Lenis
for motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # all routes prerender static
npm run lint
```

---

## What changed, and why

**The carousel is gone.** "Why Choose ATI" held four differentiators behind a
slider — three of which most visitors never saw. It is now a two-column grid
where all four are visible at once.

**The video-background hero is gone.** A looping video is bandwidth-heavy,
unreliable on mobile, and says nothing specific about the business. In its place:
an editorial headline, the four proof numbers above the fold, and a quiet
animated SVG of trade routes (pure CSS animation — no JS, no video, no payload).

**Two front doors instead of one.** Buyers and suppliers want opposite things.
The hero splits them immediately (`I'm buying` / `I'm supplying`) rather than
funnelling both into one generic CTA.

**Typography has a point of view.** Newsreader (editorial serif) for display,
Inter for body — an export house with 30 years of history should not read like a
SaaS startup.

**One dominant color, one accent.** Marine carries everything structural;
copper appears only in eyebrow labels, numerals, small rules and the single-word
headline underline. The old site's blue is evolved rather than replaced, so brand
recognition survives.

---

## Design system

Tokens live in `src/app/globals.css` under `@theme`. Nothing is hardcoded.

| Token | Role |
|---|---|
| `marine-50 … 950` | Dominant brand color. `800` for buttons, `950` for dark sections. |
| `copper-50 … 700` | The single accent. Flourishes only — never a CTA background. |
| `ink` / `muted` / `line` / `paper` / `sand` | Warm-tinted neutrals. |
| `--font-display` | Newsreader — headlines, numerals, brand wordmarks. |
| `--font-sans` | Inter — everything else. |
| `--shadow-soft` / `--shadow-lift` | Tinted marine shadows, never hard black. |

Utility classes: `.shell` (page gutter), `.eyebrow`, `.display`, `.btn` +
variants, `.card` / `.card-hover`, `.flourish`.

**Fonts are self-hosted** (`src/fonts/`, variable woff2, latin subset) rather than
fetched from Google Fonts at build time — no third-party runtime request, no
layout shift, and the build works offline or behind a proxy.

---

## Motion

Four primitives, all in `src/components/`. Everything on the site uses one of
them; there is no ad-hoc animation anywhere.

| Component | What it does |
|---|---|
| `SmoothScroll` | Lenis inertia scrolling, driven by GSAP's ticker and synced to ScrollTrigger. Wraps the app in `layout.tsx`. |
| `SplitReveal` | Word-by-word rise for display headlines. Scroll- or load-triggered. |
| `Reveal` | Generic fade/slide-in, optionally staggering direct children. Fires once. |
| `CountUp` | Counts a stat from 0 when scrolled into view. |

`MarketGrid` deliberately does **not** stagger. At 81 items even a 90ms stagger
runs for seven seconds, so a reader scrolling normally reaches the bottom of the
grid before it has appeared. It fades in as one block.

`prefers-reduced-motion` is honored in every one of them and globally in CSS —
the site degrades to a static page, not a broken one.

### The `*asterisk*` convention

`SplitReveal` and `SectionHead` treat `*word*` as the copper underline flourish:

```tsx
<SectionHead title="Honored by industry *leaders*." />
```

**Mark a single word.** A span across several words renders as separate
underlines with gaps between them, because each word is its own animated
element. Punctuation outside the asterisks stays outside the underline
(`*shelf*.` underlines `shelf` but not the period).

---

## Navigation

Eight flat top-level items overflow the header at `lg`, so the three product
pages sit under one **Brands** menu (Branded Partners / ATI Brands / Private
Label). It opens on hover *and* on keyboard focus, closes on Escape or on a
short mouse-out delay, and the closed panel carries `inert` so it is out of both
the tab order and the accessibility tree — `opacity-0` alone would leave those
links readable by a screen reader on every page.

The mobile drawer flattens the group; no nested disclosure on small screens.

---

## Images

All imagery is harvested from the live site and catalogued in
`src/lib/images.ts`: 34 brand logos, the capability and differentiator
photography, award badges, affiliation marks, article thumbnails, product
shots, the team and leadership photos, and all 81 country flags.

**Every URL currently points at ATI's Webflow CDN.** That is deliberate for
review — you see the real site, not grey boxes — but it must not ship that way.
Every URL is built from a single `CDN` constant, so the migration is:

1. Download the assets into `public/images/`.
2. Change `CDN` to `"/images/"`.
3. Delete the `images.remotePatterns` block in `next.config.ts`.
4. Delete `src/components/Img.tsx` and import `next/image` directly.

### Why the `Img` wrapper exists

`src/components/Img.tsx` wraps `next/image` and renders **remote** sources
`unoptimized`, so the browser fetches them directly — exactly as the live site
does today. Routing them through Next's optimizer makes the fetch server-side,
and the CDN answers those with `403` (verified — every image 404'd/403'd in
testing until this wrapper went in). Once the assets are local, `remote` is
always false and full optimization returns automatically.

The wrapper hides `alt` from the `jsx-a11y/alt-text` lint rule, but `ImageProps`
makes `alt` required, so TypeScript still enforces it at every call site.

### Known image caveats

- **The logo is still typographic.** Only a white-on-transparent ATI logo exists
  on the live site, which cannot sit on the light header. `Navbar`/`Footer`
  render an "ATI" wordmark in the display face. Drop in the real mark — in both
  light and dark versions — when ATI supplies it.
- **The two brand lists disagree.** The homepage logo strip and the `/branded`
  text list name largely *different* companies. The homepage strip has
  Starbucks, Dunkin', Jif, Crisco, Smucker's, Blue Diamond, Gerber and others
  absent from `/branded`; `/branded` has Hot Pockets, Juicy Juice, Herr's,
  Wonka and Tony Roma's absent from the homepage. `/branded` in this build shows
  the logo set first and the remaining text-only names below, rather than
  silently picking a side. ATI needs to say which list is current.
- **Country flag artwork is low-resolution** (~60px wide originals). Fine at the
  24px the grid renders them at, but they cannot be shown larger.

---

## Structure

```
src/
├── app/
│   ├── layout.tsx            fonts, metadata, SmoothScroll + Navbar + Footer
│   ├── page.tsx              homepage — thin composition of home/ sections
│   ├── about/  buyers/  suppliers/  branded/  ati-brands/
│   │   private-label/  events/  contact/
│   └── globals.css           design tokens + component classes
├── components/
│   ├── home/                 homepage sections, in scroll order
│   ├── Navbar  Footer  CtaBanner  PageHero  SectionHead  ContactForm
│   ├── MarketGrid            all 81 markets, named, with flags
│   ├── Img                   next/image wrapper (temporary — see Images)
│   └── SmoothScroll  SplitReveal  Reveal  CountUp
├── lib/
│   ├── content.ts            ALL copy and data
│   └── images.ts             ALL image URLs + the 81 markets
└── fonts/                    self-hosted variable woff2
```

`src/lib/content.ts` is the single source of truth for copy and `src/lib/images.ts`
for imagery. Adding a brand partner, changing a stat, swapping a photo or
rewording a capability is a one-line edit in one of those two files — no
component needs touching.

---

## Before this goes live

**1. The numbers contradict each other on the current site.** This is not a
rebuild artifact — it is already live and wrong somewhere:

| Figure | Homepage | /about | /private-label |
|---|---|---|---|
| Languages | 41 | 23 | — |
| Nationalities | 41 | 35 | — |
| Markets / countries | 85 | 81 | — |
| Private label SKUs | 2,070 | 1,883 | "nearly 5,000" |
| Private label brands | — | — | "more than 50" |

**The flag grid settles one of these.** The homepage's own "Our Global Reach"
section contains exactly **81 flags** — counted, and every one is listed in
`markets` in `src/lib/images.ts`. That matches /about's 81 and contradicts the
homepage's own "85 markets" claim sitting a few hundred pixels above it. This
build uses 81 everywhere, because it *renders the named grid* — claiming 85 over
a visible list of 81 is a contradiction a buyer spots in seconds. If ATI says 85
is right, they owe us four more flags.

Everything else in that table still needs ATI to confirm. A trade company whose
own stats disagree across three pages is a credibility problem, and these
numbers are load-bearing in this design.

**2. Imagery is still hotlinked from ATI's Webflow CDN.** See "Images" above.
Download it into `public/images/` before launch.

**3. The contact form is not wired to a backend.** It composes a `mailto:` so it
works from day one with zero infrastructure. Replace `handleSubmit` in
`src/components/ContactForm.tsx` with a POST to a form endpoint or a route
handler once ATI confirms where leads should land.

**4. Photography gaps.** Everything on the live site was carried over, but there
is no photography for the Contact page or the homepage hero (deliberately — the
hero is typographic). Fresh photography of the LA office and of product moving
through the supply chain would strengthen both.

**5. Two pages still not rebuilt.** `/careers` and `/news` exist on the live site
and are not here.

- **`/careers`** has real content worth carrying over: six departments with
  responsibilities, three open roles (Global General Manager, Procurement
  Manager, HR Coordinator/Administrator — all LA, full-time), a benefits package
  (health/dental/vision, 401k with match, profit sharing, leadership development)
  and culture copy.
- **`/news`** has 30 articles, all published in 2022. Nothing since. The homepage
  `Insights` section shows the three most recent by title and date and links to
  the live articles. Worth asking ATI whether a four-year-dormant blog should be
  carried over at all, or quietly retired.

`/ati-brands` and `/events` **are** now rebuilt.

**6. Content written for this rebuild.** The four-step buyer process on
`/buyers`, the "why we build them" section on `/ati-brands`, and all section
headlines are new writing. Every factual claim in them traces to the live site,
but the wording should get a review pass from ATI.

Article summaries were deliberately **not** written. An earlier draft of this
build carried invented blurbs, and two of the three article titles had drifted
from the real ones in the process. The `Insights` cards now show title and
publication date only, exactly as published.

**7. Trade show dates are not shown.** The live `/events` page lists show logos
with no dates or locations, so none are invented here — the page says dates
rotate and invites contact. Give us the season's calendar and it becomes a much
stronger page.
# ATI-website
