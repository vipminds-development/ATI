/**
 * Image manifest — every asset harvested from the live american-trading.com
 * (Webflow) site on 2026-08-19.
 *
 * ⚠ THESE ARE REMOTE URLS POINTING AT ATI'S WEBFLOW CDN.
 * That is deliberate for review — it means the rebuild shows the real
 * photography instead of grey boxes. It is NOT how this should ship. Before
 * launch, download these into `public/images/` and swap `CDN` for a local
 * path prefix (every URL below is built from that one constant, so it is a
 * one-line change). Shipping against a Webflow CDN you are about to stop
 * paying for is a broken-image incident waiting to happen.
 */

const CDN = "https://cdn.prod.website-files.com/61782059507b249591b02811/";

/* ── Brand partner logos (from the homepage trust strip) ────────────────
   Note: this set does NOT match the text list on /branded — see README. */
export const brandLogos: { name: string; src: string }[] = [
  { name: "Starbucks", src: `${CDN}68e63531aa8ebb9303b33dec_Starbucks%20Logo.png` },
  { name: "Folgers", src: `${CDN}68e635302d37cb1c30a70fdd_Folgers%20Logo.png` },
  { name: "Dunkin'", src: `${CDN}68e63530ce014f4e4c899821_Dunkin%20Logo.png` },
  { name: "Jif", src: `${CDN}68e6353085daf46130ba6766_JIF%20Logo.png` },
  { name: "Crisco", src: `${CDN}68e63530f35058cce094cb74_Crisco%20Logo.png` },
  { name: "Smucker's", src: `${CDN}68e635317eca3d7987d6ec0c_Smuckers%20Logo.png` },
  { name: "Bragg", src: `${CDN}68e6352f532e0f1b9702651c_Bragg%20Logo.png` },
  { name: "Blue Diamond", src: `${CDN}68e6353048051249a1aab9d0_Blue%20Diamond%20Logo.png` },
  { name: "Bob's Red Mill", src: `${CDN}68e635304f71b146bf5e5cf5_Bobs%20Red%20Mill%20Logo.png` },
  { name: "Gerber", src: `${CDN}68e63530e0e3a7e511beb49a_gerber%20logo.png` },
  { name: "Carnation", src: `${CDN}68e63530c5552c3c66078ee1_carnation%20logo.png` },
  { name: "Nescafé", src: `${CDN}68e635314ad4b5cafdd2dfa2_nescafe%20logo.png` },
  { name: "Coffee-Mate", src: `${CDN}68e6353039cc253c8af72875_coffee%20mate%20logo.png` },
  { name: "Café Bustelo", src: `${CDN}68e6353069ab6e1b0a0a9ffe_Cafe%20Bustello%20Logo.png` },
  { name: "Libby's", src: `${CDN}68e6353006aa5a99bd286cd4_libbys%20logo.png` },
  { name: "Sun-Maid", src: `${CDN}68e6353269d4dc533882d049_Sun%20Maid%20Logo.png` },
  { name: "Mrs. Fields", src: `${CDN}68e635308e2af64e783c441a_Mrs%20Fields%20Logo.png` },
  { name: "Brownie Brittle", src: `${CDN}68e63530dc68b1a141b1cac8_Brownie%20Brittle%20Logo.png` },
  { name: "Sahale", src: `${CDN}68e63531433bf7e548e02cdc_Sahale%20Logo.png` },
  { name: "Kernel Season's", src: `${CDN}68e635306d9e8e366699e0a6_Kernel%20Seasons%20Logo.png` },
  { name: "Louisiana", src: `${CDN}68e63530ea83058f21aee0ad_Louisiana%20Logo.png` },
  { name: "Ortega", src: `${CDN}68e63531a62c374788fcc7fc_Ortega%20Logo.png` },
  { name: "Ronzoni", src: `${CDN}68e63531e3cc2ddb8f8f038d_Ronzoni%20Logo.jpg` },
  { name: "Quest", src: `${CDN}68e635315dcab4a985ce9622_quest%20logo.png` },
  { name: "Muscle Mac", src: `${CDN}68e6353132628fa5e1e06907_Muscle%20Mac%20Logo.png` },
  { name: "Sun Warrior", src: `${CDN}68e63531bd1efa435cc99ccf_Sun%20Warrior%20Logo.png` },
  { name: "Sweet Leaf", src: `${CDN}68e63532548fb9a8c68140b2_Sweet%20Leaf%20Logo.png` },
  { name: "Earnest Eats", src: `${CDN}68e6353045380d89bcdac8d9_Earnest%20Eats%20Logo%202.png` },
  { name: "Gourmet Nut", src: `${CDN}68e63530a82a32db1f6ace5d_gourmet%20nut%20power%20up%20logo.png` },
  { name: "Joy", src: `${CDN}68e635305724738feada8cbb_joy%20logo.png` },
  { name: "Minor's", src: `${CDN}68e6353085daf46130ba677e_minors%20logo.png` },
  { name: "Milk-Bone", src: `${CDN}68e635315617e98eb4922e16_Milk%20Bone%20Logo.png` },
  { name: "Meow Mix", src: `${CDN}68e63530caa49c34b1cd63d7_Meow%20Mix%20Logo.png` },
  { name: "Snax", src: `${CDN}68e63531491aab8f581bc3ee_snax%20logo.png` },
];

/* ── Photography ───────────────────────────────────────────────────────── */

export const photos = {
  buyers: `${CDN}6194913c5b997ee3a9cce76c_ati-tested-services-1.jpg`,
  suppliers: `${CDN}6194918f8ee32e12023d2c25_ati-tested-services-2.jpg`,
  brandedProduct: `${CDN}619850180b5fa9ce4f0745b2_american-trading-international-stella-gs-brownie.jpg`,
  privateLabel: `${CDN}61ae9ce3ca359c3146ad0630_freshly-brand.jpg`,
  team: `${CDN}61b111f8c194290398f85fda_american-trading-international-team-photo.jpg`,
  obama: `${CDN}6195651fc1edd10845ba5113_American-Trading-International-President-Barack-Obama.jpg`,
  rivkin: `${CDN}61b17efe635771e2623c6815_American-Trading-International-CharlesHRivkin.jpg`,
  conference: `${CDN}61956caf891a39cf8a8bbeac_American-Trading-International-Group-Image-3.jpg`,
  trading: `${CDN}61956cbdc3a34d0a49af6f5a_American-Trading-International-Trading-2.jpg`,
  groceryStore: `${CDN}61956cd2f83f4ecc870e9669_American-Trading-International-Grocery-Store-2.jpg`,
  groupPicture: `${CDN}61956cf243c41087c96173da_American-Trading-International-Group-Picture-2.jpg`,
  eStarAward: `${CDN}61956325617b293ef28c68c9_EStarAward-American-Trading-International.jpg`,
};

/* Product shots used in the original "trusted brands" carousel */
export const productShots = [
  { alt: "Bragg products on shelf", src: `${CDN}618b58c18b1b876bcfbb1d3d_bragg-american-trading-international-client-images.jpg` },
  { alt: "Folgers coffee on shelf", src: `${CDN}618b5ed9579e1742942e437c_folgers-american-trading-international-client-images.jpg` },
  { alt: "Sun-Maid products", src: `${CDN}61b15c4bfb49428016e90e0f_american-trading-international-sun-maid.jpg` },
  { alt: "That's It fruit bars", src: `${CDN}61b15a9a1d072eb16d249419_american-trading-international-thats-it.jpg` },
];

/* Photo for each "Why choose ATI" differentiator, in the same order as
   `whyATI` in content.ts */
export const whyImages = [
  `${CDN}61b95c007b41729483bd377c_american-trading-international-bobs-red-mill.jpg`,
  `${CDN}61947f9a3f28a66e0971ccb0_ati-what-makes-us-different-2.jpg`,
  `${CDN}61ae927622ee8c338faf4035_ati-what-makes-us-different-4.jpg`,
  `${CDN}61b95c9930e898cc30028e36_american-trading-international-braggs.jpg`,
];

/* Award badges, in the same order as `awards` in content.ts */
export const awardBadges = [
  `${CDN}6194a8d92cf17bac28aec7b3_EstarAward.png`,
  `${CDN}665e5e8c0acdf06ce9cbeaf1_2021%20eAward%20RGB%202%20star.jpg`,
  `${CDN}6194a8a8204ba473573ae7c0_CNUSA-Exporter-of-the-Year.png`,
  `${CDN}6194a8b6fa674f2adb2e0794_SBA-Exporter-of-the-Year.png`,
];

/* Affiliation / partner marks, in the same order as `affiliations` */
export const affiliationLogos = [
  `${CDN}651df486617153396a5a030d_EXIMLogoLifted.jpg`,
  `${CDN}61ae976f593bede2518a857a_1200px-US-CommercialService-Logo.svg.png`,
  `${CDN}6194a8ff476cd4eb6b12fe69_sap-partner.png`,
  `${CDN}6194a8eb0434bd71beef3ef3_US-ForeignAgriculturalService-Logo.png`,
];

/** Trade show logos — from /events, same order as `tradeShows` in content.ts */
export const tradeShowLogos: { name: string; src: string }[] = [
  { name: "Gulfood", src: `${CDN}61b3fed95ebdfd80a422abd2_gulfood.jpg` },
  { name: "Anuga", src: `${CDN}61b3feec68e2334bf85822d4_anuga.jpg` },
  { name: "SIAL Paris", src: `${CDN}61b3ff1c2ae8bf1c6520b106_sial-paris.jpg` },
  { name: "SIAL China", src: `${CDN}61b3ff139377247b4df2da42_sial-china.jpg` },
  { name: "FHC China", src: `${CDN}61b3fee3dcdbdf7eae6fff90_fhc%20china.jpg` },
  { name: "Foodex Japan", src: `${CDN}61b3fef44fe542259683057c_foodex%20japan.jpg` },
  { name: "Seoul Food & Hotel", src: `${CDN}61b3ff041cff1c256566e048_seoul.jpg` },
  { name: "FHA", src: `${CDN}61b3ff261e95a229143d6ef0_fha.jpg` },
  { name: "Hofex", src: `${CDN}61b3ff308aa45069858c2e74_hofex.jpg` },
  { name: "Expo Antad", src: `${CDN}61b3ff3cb024645176b746fe_expo-antad.jpg` },
  { name: "Natural Products Expo", src: `${CDN}61b3ff5b1a539b4cb78cf858_natural-products.jpg` },
  { name: "Sweets & Snacks Expo", src: `${CDN}61b3ff685ebdfdde5422aebc_sweets-snacks.jpg` },
  { name: "Winter Fancy Food Show", src: `${CDN}61b3ff77937724cc62f2da61_winter-fancy.jpg` },
  { name: "Summer Fancy Food Show", src: `${CDN}61b3ff81dd0e9054053d6f79_summer-fancy.jpg` },
  { name: "NRA Show", src: `${CDN}61b3ff8c866bf227cfccbc1a_NRA.jpg` },
];

/* Blog thumbnails, in the same order as `insights` in content.ts */
const BLOG_CDN = "https://cdn.prod.website-files.com/619088cb462780f398ca88a9/";

export const insightImages = [
  `${BLOG_CDN}6387a32f0bf01276743ead4f_types-of-international-trade-strategies-american-trading-international-1.png`,
  `${BLOG_CDN}63864ef1c4715457d89b1933_export-markets-american-trading-international-1.png`,
  `${BLOG_CDN}637bd256c773b6b932367773_small-export-business-american-trading-international-1.png`,
];

/**
 * The 81 markets ATI actually shows flags for on the live homepage.
 *
 * ⚠ The homepage "By the numbers" band claims 85 markets. There are 81 flags.
 * This array is the verifiable figure; the 85 is not. See README.
 */
export const markets: { name: string; flag: string }[] = [
  { name: "American Samoa", flag: `${CDN}619181da09f6c31173f839b4_American%20Samoa.png` },
  { name: "Aruba", flag: `${CDN}619181d965c3fde8a1ad6e62_aruba.png` },
  { name: "Australia", flag: `${CDN}619181d9d6736d5ae7c6e5ea_australia.png` },
  { name: "Bahamas", flag: `${CDN}619181d906154e1cdb3a02ed_bahamas.png` },
  { name: "Bahrain", flag: `${CDN}619181d944ab4775e69b9e68_Bahrain.png` },
  { name: "Barbados", flag: `${CDN}619181d978c8b31647d531eb_Barbados.png` },
  { name: "Brazil", flag: `${CDN}619181da42545a5fb1c9c46a_brazil.png` },
  { name: "Canary Islands", flag: `${CDN}619181da6b17bd3f208c4fe1_Canary%20Islands.png` },
  { name: "Chile", flag: `${CDN}619181da7528a1d62eb32bd7_chile.png` },
  { name: "China", flag: `${CDN}619181da5227a1210e97e5f3_china.png` },
  { name: "Colombia", flag: `${CDN}619181dae44b946fc6e2624e_Colombia.png` },
  { name: "Costa Rica", flag: `${CDN}619181da3fb9e77344eabffc_costa%20rica.png` },
  { name: "Czech Republic", flag: `${CDN}619181dbea8005040d5d29ef_Czech%20Republic.png` },
  { name: "DR Congo", flag: `${CDN}619181db514f50f32528558b_Democratic%20Republic%20of%20the%20Congo.png` },
  { name: "Denmark", flag: `${CDN}619181db756c4c3574e72f49_denmark.png` },
  { name: "Dominican Republic", flag: `${CDN}619181db514f501bc828558c_Dominican%20Republic.png` },
  { name: "Ecuador", flag: `${CDN}619181db5227a1f12f97e5fb_Ecuador.png` },
  { name: "Egypt", flag: `${CDN}619181dc63e9d8ca0da3a9ef_egypt.png` },
  { name: "El Salvador", flag: `${CDN}619181dc38f8db5c7a5aa9e5_El%20Salvador.png` },
  { name: "Ethiopia", flag: `${CDN}619181dc44ab4704fe9b9e69_Ethiopia.png` },
  { name: "Finland", flag: `${CDN}619181dca46a3141490b8255_finland.png` },
  { name: "France", flag: `${CDN}619181dcea41ef384552925c_France.png` },
  { name: "French Polynesia", flag: `${CDN}619181dc65c3fd76c0ad6e63_french%20polynesia.png` },
  { name: "Germany", flag: `${CDN}619181ddd14f9bf81ffe559c_germany.png` },
  { name: "Ghana", flag: `${CDN}619181dd44ab474cb79b9e6a_ghana.png` },
  { name: "Greenland", flag: `${CDN}619181dd3a8d5a89d90625f4_Greenland.png` },
  { name: "Guam", flag: `${CDN}619181dde6b961089db67e0d_guam.png` },
  { name: "Guyana", flag: `${CDN}619181dd69a98a644b38ff2e_Guyana.png` },
  { name: "Haiti", flag: `${CDN}619181dd7dd18b7271f71510_Haiti.png` },
  { name: "Honduras", flag: `${CDN}619181dd65c3fd9cf7ad6e64_Honduras.png` },
  { name: "Hong Kong", flag: `${CDN}619181dedc1f69d38fb1a824_Hong%20Kong.png` },
  { name: "India", flag: `${CDN}619181dee44b9454d9e2624f_india.png` },
  { name: "Indonesia", flag: `${CDN}619181de78c8b368d6d5322f_Indonesia.png` },
  { name: "Iraq", flag: `${CDN}619181de63e9d85a01a3a9f1_Iraq.png` },
  { name: "Israel", flag: `${CDN}619181deabb00306c8d2acef_israel.png` },
  { name: "Japan", flag: `${CDN}619181de94e4100c28e83415_japan.png` },
  { name: "Jordan", flag: `${CDN}619181df3a8d5a19360625f5_jordan.png` },
  { name: "Kenya", flag: `${CDN}619181df7528a14d0eb32cc5_Kenya.png` },
  { name: "Kuwait", flag: `${CDN}619181df742553942f42f280_Kuwait.png` },
  { name: "Lebanon", flag: `${CDN}619181df06154e69533a02ef_Lebanon.png` },
  { name: "Libya", flag: `${CDN}619181df65c3fd1cccad6e66_Libya.png` },
  { name: "Macau", flag: `${CDN}619181dfb88f69b366205479_Macau.png` },
  { name: "Malaysia", flag: `${CDN}619181e0917e8a56d1436544_Malaysia.png` },
  { name: "Malta", flag: `${CDN}619181e094e41051e5e83416_Malta.png` },
  { name: "Mexico", flag: `${CDN}619181e0ea41ef59de529260_Mexico.png` },
  { name: "Mongolia", flag: `${CDN}619181e0aaba4d426ed311a3_Mongolia.png` },
  { name: "Morocco", flag: `${CDN}619181e069a98a4d5838ff4e_Morocco.png` },
  { name: "Nepal", flag: `${CDN}619181e1a46a31d50f0b8291_Nepal.png` },
  { name: "Netherlands", flag: `${CDN}619181e11bfe91fbd26848c3_Netherlands.png` },
  { name: "New Zealand", flag: `${CDN}619181e1d14f9b8f4efe559e_New%20Zealand.png` },
  { name: "Nicaragua", flag: `${CDN}619181e17425530a7742f283_Nicaragua.png` },
  { name: "Nigeria", flag: `${CDN}619181e18fa52f27d188cefa_Nigeria.png` },
  { name: "Norway", flag: `${CDN}619181e144ab47155f9b9e6b_Norway.png` },
  { name: "Oman", flag: `${CDN}619181e2756c4c8217e72fb6_Oman.png` },
  { name: "Pakistan", flag: `${CDN}619181e27129c81d1e846649_Pakistan.png` },
  { name: "Palestine", flag: `${CDN}619181e2d9a4de469fe266bb_Palestine.png` },
  { name: "Panama", flag: `${CDN}619181e294e410b654e83417_Panama.png` },
  { name: "Peru", flag: `${CDN}619181e263e9d8348aa3a9f4_Peru.png` },
  { name: "Philippines", flag: `${CDN}619181e209f6c310b0f83ad8_Philippines.png` },
  { name: "Puerto Rico", flag: `${CDN}619181e39bb616cf33ab72bd_Puerto%20Rico.png` },
  { name: "Qatar", flag: `${CDN}619181e3d9a4de481ae266bd_Qatar.png` },
  { name: "Russia", flag: `${CDN}619181e3d9a4def651e266bc_Russia.png` },
  { name: "Saudi Arabia", flag: `${CDN}619181e330687d4a2cba12f5_Saudi%20Arabia.png` },
  { name: "Singapore", flag: `${CDN}619181e365c3fd5b4cad6e67_Singapore.png` },
  { name: "South Africa", flag: `${CDN}619181e463e9d87d09a3a9f6_South%20Africa.png` },
  { name: "South Korea", flag: `${CDN}619181e306154e81f23a02f2_South%20Korea.png` },
  { name: "Spain", flag: `${CDN}619181e47129c8ecb784664c_spain.png` },
  { name: "Suriname", flag: `${CDN}619181e47129c8661384664b_Suriname.png` },
  { name: "Sweden", flag: `${CDN}619181e4abb0036371d2ad36_sweden.png` },
  { name: "Syria", flag: `${CDN}619181e47dd18b5255f71513_Syria.png` },
  { name: "Taiwan", flag: `${CDN}619181e4f3028a7b121d776c_Taiwan.png` },
  { name: "Thailand", flag: `${CDN}619181e578c8b33c90d53242_Thailand.png` },
  { name: "Tonga", flag: `${CDN}619181e57129c803ff84665b_Tonga.png` },
  { name: "Trinidad & Tobago", flag: `${CDN}619181e53fb9e7a220eac002_Trinidad%20and%20Tobago.png` },
  { name: "Turkey", flag: `${CDN}619181e509f6c3a674f83b0c_Turkey.png` },
  { name: "Uganda", flag: `${CDN}619181e5917e8a0c6243655a_Uganda.png` },
  { name: "United Arab Emirates", flag: `${CDN}619181e5917e8a18fc436559_United%20Arab%20Emirates.png` },
  { name: "United Kingdom", flag: `${CDN}619181e61bfe917c186848fb_United%20Kingdom.png` },
  { name: "Venezuela", flag: `${CDN}619181e6917e8a820d43655b_Venezuela.png` },
  { name: "Vietnam", flag: `${CDN}619181e742545a0c9ec9c474_Vietnam.png` },
  { name: "Yemen", flag: `${CDN}619181e606154e05773a0329_Yemen.png` },
];
