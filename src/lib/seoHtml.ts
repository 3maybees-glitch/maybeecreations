import {
  DEFAULT_OG_IMAGE,
  STATIC_OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  type PageMeta,
} from "@/lib/pageMeta";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildHeadHtml(meta: PageMeta, schema: Record<string, unknown> | null) {
  const canonical = `${SITE_URL}${meta.path === "/" ? "" : meta.path}`;
  const ogType = meta.type ?? "website";
  const image = meta.image ?? DEFAULT_OG_IMAGE;
  const imageAlt = meta.imageAlt ?? STATIC_OG_IMAGE_ALT;
  const robots = meta.noindex ? "noindex, nofollow" : "index, follow";

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="sitemap" type="application/xml" title="Sitemap" href="${SITE_URL}/sitemap.xml" />`,
  ];

  if (meta.publishedTime) {
    tags.push(
      `<meta property="article:published_time" content="${escapeHtml(meta.publishedTime)}" />`,
    );
  }
  if (meta.modifiedTime) {
    tags.push(
      `<meta property="article:modified_time" content="${escapeHtml(meta.modifiedTime)}" />`,
    );
  }

  if (schema) {
    tags.push(
      `<script id="structured-data-jsonld" type="application/ld+json">${JSON.stringify(schema)}</script>`,
    );
  }

  return tags.join("\n    ");
}

export function injectPrerenderedHtml(
  template: string,
  bodyHtml: string,
  headHtml: string,
) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, "");
  html = html.replace(/<meta name="description"[\s\S]*?\/>/g, "");
  html = html.replace(/<meta name="robots"[\s\S]*?\/>/g, "");
  html = html.replace(/<meta property="og:[^"]+"[\s\S]*?\/>/g, "");
  html = html.replace(/<meta name="twitter:[^"]+"[\s\S]*?\/>/g, "");
  html = html.replace(/<link rel="canonical"[\s\S]*?\/>/g, "");
  html = html.replace(/<link rel="sitemap"[\s\S]*?\/>/g, "");
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    "",
  );
  html = html.replace(
    /<script id="structured-data-jsonld"[\s\S]*?<\/script>/,
    "",
  );

  html = html.replace(/<head>/, `<head>\n    ${headHtml}`);

  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

  return html;
}