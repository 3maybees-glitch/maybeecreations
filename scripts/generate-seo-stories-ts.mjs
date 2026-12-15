import fs from "fs";
import path from "path";

const files = [
  "/home/ubuntu/.cursor/projects/agent-repos-maybeecreations/uploads/how-to-use-printable-study-maps-in-your-homeschool_6cdb.md",
  "/home/ubuntu/.cursor/projects/agent-repos-maybeecreations/uploads/5-day-geography-unit-study-farlands-explorer_1eaf.md",
  "/home/ubuntu/.cursor/projects/agent-repos-maybeecreations/uploads/teaching-culture-with-food-and-geography_a8cd.md",
  "/home/ubuntu/.cursor/projects/agent-repos-maybeecreations/uploads/bible-geography-study-advent-lent-easter_5584.md",
];

const subtitles = {
  "how-to-use-printable-study-maps-in-your-homeschool":
    "Print, laminate, and learn with maps on the kitchen table",
  "5-day-geography-unit-study-farlands-explorer":
    "A one-week country study plan with Farlands Explorer kits",
  "teaching-culture-with-food-and-geography":
    "Connect dishes to places with Culinary Explorer maps",
  "bible-geography-study-advent-lent-easter":
    "Trace Nativity and Holy Week journeys through the church year",
};

function parseMarkdownFull(source) {
  const fmEnd = source.indexOf("\n---\n", 4);
  const fm = source.slice(0, fmEnd);
  const body = source.slice(fmEnd + 5);

  const meta = {};
  for (const line of fm.split("\n")) {
    const m = /^(\w+):\s*"(.*)"\s*$/.exec(line);
    if (m) meta[m[1]] = m[2];
    const m2 = /^(\w+):\s*(\d+)\s*$/.exec(line);
    if (m2) meta[m2[1]] = Number(m2[2]);
  }

  const lines = body.split("\n");
  const blocks = [];
  let i = 0;

  const isStop = (l) =>
    l.startsWith("## Suggested images") ||
    l.startsWith("## Article JSON-LD") ||
    l.startsWith("```");

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("# ") && blocks.length === 0) {
      i++;
      continue;
    }
    if (isStop(line)) break;
    if (line.trim() === "" || line === "---") {
      i++;
      continue;
    }

    if (line.startsWith("## FAQ")) {
      blocks.push({ type: "heading", level: 2, text: "FAQ" });
      i++;
      while (i < lines.length) {
        if (isStop(lines[i]) || lines[i] === "---") break;
        if (lines[i].trim() === "") {
          i++;
          continue;
        }
        if (lines[i].startsWith("## ")) break;
        const qMatch = /^\*\*(.+)\*\*$/.exec(lines[i].trim());
        if (!qMatch) break;
        blocks.push({
          type: "faq",
          question: qMatch[1],
          answer: "",
        });
        i++;
        const ans = [];
        while (
          i < lines.length &&
          lines[i].trim() !== "" &&
          !/^\*\*.+\*\*$/.test(lines[i].trim()) &&
          !lines[i].startsWith("## ")
        ) {
          ans.push(lines[i].trim());
          i++;
        }
        blocks[blocks.length - 1].answer = ans.join(" ");
      }
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push({ type: "heading", level: 3, text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ type: "heading", level: 2, text: line.slice(3).trim() });
      i++;
      continue;
    }

    if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        items.push(lines[i].slice(2).trim());
        i++;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s*/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    const paras = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !/^[-*] /.test(lines[i]) &&
      !/^\d+\. /.test(lines[i]) &&
      !isStop(lines[i])
    ) {
      paras.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", text: paras.join(" ") });
  }

  const faqs = blocks
    .filter((b) => b.type === "faq")
    .map(({ question, answer }) => ({ question, answer }));
  const contentBlocks = blocks.filter((b) => b.type !== "faq");

  return { meta, contentBlocks, faqs };
}

const stories = files.map((f) => {
  const parsed = parseMarkdownFull(fs.readFileSync(f, "utf8"));
  const { meta, contentBlocks, faqs } = parsed;
  const wc = meta.wordCount || 1000;
  const readingMinutes = Math.max(4, Math.round(wc / 200));
  return {
    slug: meta.slug,
    title: meta.title,
    subtitle: subtitles[meta.slug],
    excerpt: meta.metaDescription,
    metaDescription: meta.metaDescription,
    publishedAt: meta.publishedAt,
    category: meta.category,
    image: meta.image,
    readingMinutes,
    wordCount: wc,
    categoryPath: meta.category === "faith" ? "/faith" : "/farlands",
    paragraphs: [],
    blocks: contentBlocks,
    faq: faqs,
  };
});

const out = `import type { Story } from "@/data/stories";

/** SEO Stories articles (generated from markdown drafts; do not edit by hand — regenerate via scripts/generate-seo-stories-ts.mjs). */
export const seoStories: Story[] = ${JSON.stringify(stories, null, 2)} as Story[];
`;

fs.writeFileSync(path.join("src/data/seoStories.ts"), out);
console.log("Wrote src/data/seoStories.ts with", stories.length, "stories");