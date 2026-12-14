// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs"
import { resolve } from "path"
import { stories } from "../src/data/stories"

const BASE_URL = "https://www.maybeecreations.com"
const BUILD_DATE = "2026-12-14"

interface SitemapEntry {
  path: string
  lastmod: string
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
  priority?: string
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: BUILD_DATE },
  { path: "/faith", changefreq: "weekly", priority: "0.9", lastmod: BUILD_DATE },
  { path: "/freedom", changefreq: "weekly", priority: "0.9", lastmod: "2026-11-02" },
  { path: "/frontier", changefreq: "weekly", priority: "0.9", lastmod: BUILD_DATE },
  { path: "/farlands", changefreq: "weekly", priority: "0.9", lastmod: "2026-10-02" },
  { path: "/future", changefreq: "weekly", priority: "0.9", lastmod: BUILD_DATE },
  { path: "/stories", changefreq: "weekly", priority: "0.8", lastmod: BUILD_DATE },
  { path: "/request-a-map", changefreq: "weekly", priority: "0.8", lastmod: BUILD_DATE },
  { path: "/jesus-wept", changefreq: "monthly", priority: "0.6", lastmod: BUILD_DATE },
  { path: "/jesus-wept/support", changefreq: "monthly", priority: "0.5", lastmod: BUILD_DATE },
  { path: "/intellicity", changefreq: "monthly", priority: "0.6", lastmod: BUILD_DATE },
  { path: "/snackers", changefreq: "monthly", priority: "0.6", lastmod: BUILD_DATE },
  ...stories.map((story) => ({
    path: `/stories/${story.slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
    lastmod: story.publishedAt,
  })),
  { path: "/shipping", changefreq: "yearly", priority: "0.3", lastmod: BUILD_DATE },
  { path: "/contact", changefreq: "yearly", priority: "0.3", lastmod: BUILD_DATE },
]

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      `    <lastmod>${e.lastmod}</lastmod>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  )

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n")
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries))
console.log(`sitemap.xml written (${entries.length} entries)`)