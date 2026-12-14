import {
  BRAND_PHRASE,
  DEFAULT_DESCRIPTION,
  HOME_TITLE_FULL,
  OG_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/siteCopy";

export { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, OG_DESCRIPTION, HOME_TITLE_FULL };

export const DEFAULT_OG_IMAGE = `${SITE_URL}/maps/future/chatgpt.png`;

export const STATIC_OG_IMAGE_ALT =
  "Maybee Creations printable study maps for faith, freedom, frontier, farlands, and the future";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

export const pageMeta: Record<string, PageMeta> = {
  home: {
    title: HOME_TITLE_FULL,
    description:
      "Printable study maps and adventure guides across Faith, Freedom, Frontier, Farlands, and Future. Laminate them for repeated use.",
    path: "/",
  },
  faith: {
    title: "Soul Explorer Bible Study Maps | Maybee",
    description:
      "Printable Soul Explorer Bible book maps and Life Of character study maps with adventure guidebooks for homeschool and family study.",
    path: "/faith",
  },
  freedom: {
    title: "Liberty Explorer Civics Study Maps | Maybee",
    description:
      "Printable Liberty Explorer civics and history maps plus Freedom Explorer military study maps celebrating American and world liberty.",
    path: "/freedom",
  },
  frontier: {
    title: "Frontier Explorer Study Maps | Maybee",
    description:
      "Printable Frontier Explorer maps of Einstein, the Odyssey, Mozart, Shakespeare, Tesla, missionary lives, and founding voices.",
    path: "/frontier",
  },
  farlands: {
    title: "Farlands Country Study Map Kits | Maybee",
    description:
      "Fifty Farlands Explorer country kits — illustrated printable study maps, guidebooks, and audio tours for young explorers.",
    path: "/farlands",
  },
  future: {
    title: "Tomorrow Explorer AI Study Maps | Maybee",
    description:
      "Printable Tomorrow Explorer AI realm maps with Adventure Pack tutorials for ChatGPT, Claude, Gemini, Perplexity, and more.",
    path: "/future",
  },
  stories: {
    title: "Map Stories & Essays | Maybee Creations",
    description:
      "Essays on the history, meaning, and joy behind Maybee Creations printable study maps across all five realms.",
    path: "/stories",
  },
  privacy: {
    title: "Privacy Policy | Maybee Creations",
    description: `How ${SITE_NAME} handles your data when you browse or purchase printable study maps.`,
    path: "/privacy",
  },
  terms: {
    title: "Terms of Service | Maybee Creations",
    description: `Terms for using ${SITE_NAME} and purchasing instant digital study map downloads.`,
    path: "/terms",
  },
  refund: {
    title: "Refund Policy | Maybee Creations",
    description: `Refund policy for ${SITE_NAME} instant digital printable study map and guidebook downloads.`,
    path: "/refund",
  },
  shipping: {
    title: "Shipping Policy | Maybee Creations",
    description: `Digital delivery policy for ${SITE_NAME} printable study maps. No physical shipping.`,
    path: "/shipping",
  },
  contact: {
    title: "Contact | Maybee Creations",
    description: "Contact Maybee Creations for shop help, missing downloads, refunds, and map requests.",
    path: "/contact",
  },
  sitemap: {
    title: "Sitemap | Maybee Creations",
    description: "Guide to pages on www.maybeecreations.com.",
    path: "/sitemap",
  },
  requestMap: {
    title: "Request a Printable Study Map | Maybee",
    description:
      "Suggest the next Maybee Creations printable study map and browse the public Mapmaker's Ledger of community ideas.",
    path: "/request-a-map",
  },
  notFound: {
    title: "Page Not Found | Maybee Creations",
    description: "This page could not be found on Maybee Creations.",
    path: "/404",
    noindex: true,
  },
  jesusWept: {
    title: "Jesus Wept App | Maybee Creations",
    description:
      "Jesus Wept is a Scripture reflection app from Maybee Creations with two-word Bible phrases and watercolor art.",
    path: "/jesus-wept",
  },
  jesusWeptSupport: {
    title: "Jesus Wept Support | Maybee Creations",
    description: "Support, FAQs, and contact options for the Jesus Wept app by Maybee Creations.",
    path: "/jesus-wept/support",
  },
  intellicity: {
    title: "Intellicity App | Maybee Creations",
    description:
      "Intellicity maps strategic cities with intelligence profiles — a Maybee Creations companion app for explorers.",
    path: "/intellicity",
  },
  snackers: {
    title: "Snackers App | Maybee Creations",
    description:
      "Snackers helps families choose nourishing food with encouragement — a Maybee Creations nutrition companion app.",
    path: "/snackers",
  },
};