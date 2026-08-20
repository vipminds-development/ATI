/**
 * All site content, sourced from american-trading.com (fetched 2026-08-19).
 *
 * NOTE ON THE NUMBERS: the live site is internally inconsistent. The homepage
 * "By the numbers" band reads 41 languages / 85 markets / 2,070 private-label
 * SKUs, while /about reads 23 languages, 35 nationalities, 81 countries and
 * 1,883 SKUs, and /private-label claims "nearly 5,000 SKUs" and "more than 50
 * private label brands". We use the homepage figures here because they are the
 * most recently maintained — WITH ONE EXCEPTION.
 *
 * MARKETS = 81, NOT 85. The homepage claims 85 markets, but its own flag grid
 * contains exactly 81 flags (counted; see `markets` in lib/images.ts, which
 * lists all of them). 81 also matches what /about says. We use the number we
 * can actually show, because this build renders the real flag grid — claiming
 * 85 above a grid of 81 is a contradiction a buyer can spot in five seconds.
 * If ATI confirms 85 is correct, they owe us four more flags. See README.
 *
 * Nothing below is invented; anything unverifiable is omitted.
 */

export const company = {
  name: "American Trading International, Inc.",
  short: "ATI",
  founded: 1995,
  foundedIn: "Los Angeles, California",
  email: "ati@american-trading.com",
  phone: "+1 (310) 445-2000",
  phoneHref: "+13104452000",
  address: "10780 Santa Monica Blvd, Suite 370",
  city: "Los Angeles, CA 90025",
  country: "USA",
  ceo: "Seth Merrick Wilen",
  positioning: "The #1 U.S. Food & Beverage Export Company",
  philosophy:
    "Facilitating trade between potential business venues through international awareness and sensitivity.",
  description:
    "A service-oriented export trading company providing domestic and international brands the opportunity to enter and expand into new markets through efficient, tailored import and export solutions.",
};

export const stats = [
  { value: 30, suffix: "", label: "Years in business", sub: "Since 1995" },
  { value: 41, suffix: "", label: "Languages spoken in-house", sub: "Across 35 nationalities" },
  { value: 81, suffix: "", label: "Markets served", sub: "Every one with a flag on the map" },
  { value: 2070, suffix: "", label: "Private label SKUs created", sub: "Concept to shelf" },
];

export const capabilities = [
  {
    slug: "buyers",
    kicker: "For Buyers",
    title: "Your gateway to American brands",
    body: "We operate as an extension of your export department — a strategic partner focused on simplifying international trade. Label design, product registration, logistics and compliance, handled by people who have done it in your market before.",
    points: [
      "Label design and market registration",
      "Regulatory compliance by destination",
      "Consolidated shipping and logistics",
      "Consistent pricing and supply",
    ],
    href: "/buyers",
  },
  {
    slug: "suppliers",
    kicker: "For Suppliers",
    title: "Export without the exposure",
    body: "We are dedicated, knowledgeable professionals that are 100% focused on exports and the growth of represented brands. We become the local customer, so you never carry the risk of doing business overseas.",
    points: [
      "We take the transaction risk, not you",
      "Documentation and export compliance",
      "Negotiated ocean and trucking rates",
      "Overseas payment and currency handling",
    ],
    href: "/suppliers",
  },
];

export const offerings = [
  {
    title: "Global Brands",
    body: "Well-known, globally recognized North American name brands trusted by consumers worldwide.",
    href: "/branded",
  },
  {
    title: "ATI Brands",
    body: "Proprietary labels designed to address unique market opportunities and complement our partners' offerings.",
    href: "/ati-brands",
  },
  {
    title: "Private Label",
    body: "Unmatched expertise in private label development, from concept to shelf, with low minimum order quantities.",
    href: "/private-label",
  },
  {
    title: "Bulk & Foodservice",
    body: "High-quality food and beverage products at scale, qualified for Quick-Service Restaurant chains.",
    href: "/buyers",
  },
  {
    title: "Consolidation",
    body: "Pulses, seeds, soft drink and juice concentrates, crude edible oils and ice cream powders — combined so you never order a full container of one product.",
    href: "/buyers",
  },
];

export const whyATI = [
  {
    n: "01",
    title: "Direct-to-retail relationships",
    body: "ATI maintains long-standing relationships with leading retailers across global markets. By working directly with retail partners, we eliminate unnecessary intermediaries — ensuring competitive pricing, efficient delivery, and consistent brand representation.",
  },
  {
    n: "02",
    title: "Foreign languages & cross-cultural knowledge",
    body: "Our team is multilingual and multicultural, representing 41 languages and 35 nationalities. They understand local customs and business etiquette, and negotiate with the cultural sensitivity that closes deals.",
  },
  {
    n: "03",
    title: "100% of your export needs",
    body: "Documentation, logistics, compliance and overseas payments, managed end to end. You ship to us domestically; everything downstream of that is ours to handle.",
  },
  {
    n: "04",
    title: "Marketing, advertising & promotions",
    body: "We provide marketing funds for international activity — point-of-sale materials, in-store promotions and social campaigns that build the brand in market rather than just moving the pallet.",
  },
];

export const supplierServices = [
  {
    title: "We absorb the risk of international business",
    body: "ATI manages transportation, insurance, logistics and foreign currency payments. We position ourselves as the local customer, so your company is never exposed to the risk of overseas business.",
  },
  {
    title: "Financing",
    body: "We offer creative financing options to overseas buyers — including 30, 60 and 90-day payment terms, often available to buyers without prior business history.",
  },
  {
    title: "Skilled negotiators",
    body: "Our multilingual team ensures your products and your company are accurately represented across very different cultural business contexts.",
  },
  {
    title: "Lower shipping rates",
    body: "Direct relationships with shipping lines and trucking companies give us negotiated rates and access to pre-existing contract rates on specific routes.",
  },
  {
    title: "Consolidation",
    body: "Suppliers avoid the burden of full container loads of a single product. We consolidate across our book so smaller volumes still move economically.",
  },
];

export const awards = [
  {
    title: "President's \"E\" Star Award",
    body: "The highest recognition any U.S. entity can receive for making a significant contribution to the expansion of U.S. exports.",
  },
  {
    title: "U.S. Department of Commerce Export Achievement",
    body: "Two-Star E-Award for sustained growth in export sales.",
  },
  {
    title: "China–USA Chamber of Commerce Exporter of the Year",
    body: "Recognized for trade volume and partnership quality across Chinese markets.",
  },
  {
    title: "SBA Exporter of the Year",
    body: "Small Business Administration recognition for export leadership.",
  },
];

/** Order must match `affiliationLogos` in lib/images.ts. */
export const affiliations = [
  "EXIM Bank",
  "U.S. Commercial Service",
  "SAP Partner",
  "U.S. Foreign Agricultural Service",
];

export const testimonials = [
  {
    quote:
      "Responsive, ethical and enjoyable to work with. Fifteen years on, that has never changed.",
    name: "President",
    role: "TECA",
  },
  {
    quote:
      "Top tier, first class, and the most professional team. They expanded my business significantly.",
    name: "Rick Schmidt",
    role: "Supplier partner",
  },
];

/**
 * Third-party brands ATI represents for export — from /branded.
 *
 * NOTE: /branded's own list also contains "American Classic" and "Golden Gate",
 * but /ati-brands identifies both as ATI's *own* proprietary labels. They live
 * in `atiBrands` below, not here. Their site does not make that distinction —
 * see README.
 */
export const brandPartners = [
  "American Stockyard & Pain is Good",
  "Beano's Deli Condiments",
  "Bragg",
  "Folgers",
  "Frontier Charcoal & Lighter Fluid",
  "Good Health",
  "Go Organic",
  "Gourmet Nut",
  "Herr's",
  "HK Anderson Pretzels",
  "Hot Pockets",
  "Joy Cone Company",
  "Juicy Juice",
  "Kernel Season's",
  "Kiss my Keto",
  "Kitty White",
  "KLN Family Brands",
  "Knott's Berry Farm",
  "Knouse Foods",
  "Louisiana Hot Sauce",
  "Nutty Naturals",
  "Oogie's Popcorn",
  "Peanut Butter Family",
  "Poptime Popcorn",
  "Sahale Trail Mixes",
  "Seneca Apple Chips",
  "Sheila G's Brownie Brittle",
  "Simply 7",
  "Sprout Organic Foods",
  "Sriracha Ketchup and Salsa",
  "Star Snacks & Imperial Nuts",
  "Sunbutter",
  "Sun-Maid Premium Cookies",
  "That's How We Roll",
  "Tony Roma's",
  "Woeber Mustard",
  "Wonka",
];

/** The marquee/trust strip — the most recognisable names, for scale. */
export const marqueeBrands = [
  "Folgers",
  "Bragg",
  "Herr's",
  "Juicy Juice",
  "Hot Pockets",
  "Sun-Maid",
  "Knott's Berry Farm",
  "Louisiana Hot Sauce",
  "Sahale",
  "Wonka",
  "Sprout Organic",
  "Tony Roma's",
  "Woeber Mustard",
  "Joy Cone",
];

/**
 * ATI's own proprietary labels — from /ati-brands. "Developed to address
 * specialized opportunities and complement our partners' market needs."
 * No logo artwork exists for these on the live site; they render typographically.
 */
export const atiBrands = [
  "American Rooster",
  "American Classic",
  "American West",
  "Golden Gate",
  "PBF",
  "SushiMe",
];

export const privateLabelBrands = [
  "Ybarra",
  "Paradise",
  "Omaz",
  "Mirave",
  "Don Emilio",
  "JBI",
  "Granja Flor",
  "Gardenia",
  "Freshly",
  "Orient Gardens",
  "New Land",
  "LuLu",
  "Panda",
  "Jumbo",
  "Maxim's",
  "Prime",
  "Al Wadi",
  "My Choice",
  "Sultan",
  "Edite Bibite",
  "United Tastes",
  "Othaim",
  "Saporito",
  "Fast Food Marketers",
  "Jessy's",
  "Sunny Coco",
  "Caramel Popcorn",
  "American Farm",
];

export const privateLabelCategories = [
  "Food",
  "Beverages",
  "Snacks",
  "Natural & Organic",
  "Condiments & Seasonings",
  "Candy",
  "Soft Drinks",
  "Juice & Lemonade",
  "Coffee & Tea",
  "Alcoholic Beverages",
  "Frozen",
  "Household",
];

export const privateLabelStats = [
  { value: "50+", label: "Private label brands developed worldwide" },
  { value: "5,000", label: "SKUs dedicated to private label" },
  { value: "500+", label: "Core manufacturers represented" },
];


/**
 * The three most recent published articles, from /news.
 *
 * Titles and dates are exactly as published. No summaries: the article bodies
 * were not read for this build, and writing blurbs from titles alone is how
 * you end up describing an article that does not exist. Cards link to the live
 * articles until /news is rebuilt.
 */
export const insights = [
  {
    title: "Types of International Trade Strategies",
    slug: "types-of-international-trade-strategies",
    date: "November 30, 2022",
  },
  {
    title: "World's Biggest Export Markets",
    slug: "export-markets",
    date: "November 29, 2022",
  },
  {
    title: "How to Overcome Small Export Business Problems",
    slug: "small-export-business",
    date: "November 21, 2022",
  },
];


/** International trade shows ATI exhibits at — from /events. */
export const tradeShows = [
  "Gulfood",
  "Anuga",
  "SIAL Paris",
  "SIAL China",
  "FHC China",
  "Foodex Japan",
  "Seoul Food & Hotel",
  "FHA",
  "Hofex",
  "Expo Antad",
  "Natural Products Expo",
  "Sweets & Snacks Expo",
  "Winter Fancy Food Show",
  "Summer Fancy Food Show",
  "NRA Show",
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

/**
 * Eight flat items overflow the header at the lg breakpoint, so the three
 * product pages group under one menu. The mobile drawer stays flat.
 */
export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "For Buyers", href: "/buyers" },
  { label: "For Suppliers", href: "/suppliers" },
  {
    label: "Brands",
    href: "/branded",
    children: [
      { label: "Branded Partners", href: "/branded" },
      { label: "ATI Brands", href: "/ati-brands" },
      { label: "Private Label", href: "/private-label" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];


export const footerNav = [
  {
    heading: "Company",
    links: [
      { label: "About ATI", href: "/about" },
      { label: "Events & Shows", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "What we do",
    links: [
      { label: "For Buyers", href: "/buyers" },
      { label: "For Suppliers", href: "/suppliers" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Branded Partners", href: "/branded" },
      { label: "ATI Brands", href: "/ati-brands" },
      { label: "Private Label", href: "/private-label" },
    ],
  },
];
