import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { pathToFileURL } from "url";
import { buildHeadHtml, injectPrerenderedHtml } from "../src/lib/seoHtml";
import { getAllPrerenderPaths, getRouteSeo } from "../src/lib/routeSeo";

const distDir = resolve("dist");
const serverEntry = resolve(distDir, "server", "entry-server.js");
const templatePath = resolve(distDir, "index.html");

async function main() {
  const template = readFileSync(templatePath, "utf-8");
  const { render } = await import(pathToFileURL(serverEntry).href);

  for (const routePath of getAllPrerenderPaths()) {
    const bodyHtml = render(routePath);
    const { meta, schema } = getRouteSeo(routePath);
    const headHtml = buildHeadHtml(meta, schema);
    const html = injectPrerenderedHtml(template, bodyHtml, headHtml);

    const outFile =
      routePath === "/"
        ? resolve(distDir, "index.html")
        : resolve(distDir, routePath.slice(1), "index.html");

    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, html, "utf-8");
    console.log(`prerendered ${routePath}`);
  }

  const notFoundBody = render("/__not_found_prerender__");
  const notFoundSeo = getRouteSeo("/__not_found_prerender__");
  const notFoundHead = buildHeadHtml(notFoundSeo.meta, notFoundSeo.schema);
  const notFoundHtml = injectPrerenderedHtml(template, notFoundBody, notFoundHead);
  writeFileSync(resolve(distDir, "404.html"), notFoundHtml, "utf-8");
  console.log("prerendered 404.html");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});