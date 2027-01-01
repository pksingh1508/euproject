// Run with node scripts/check-publication.mjs after the production build.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const built = (file) => read(".next/server/app/" + file);
const pages = new Set(
  Array.from(
    built("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  ),
);
const guides = new Set();
for (const file of readdirSync("src/constants/guides").filter((x) =>
  x.endsWith(".ts"),
)) {
  const slugs = Array.from(
    read("src/constants/guides/" + file).matchAll(/slug: "([^"]+)"/g),
    (m) => m[1],
  );
  assert.equal(slugs.length, 20, file);
  for (const slug of slugs) {
    const path = "/blog/" + slug;
    assert(pages.has(path) && !guides.has(path), path);
    guides.add(path);
  }
}
assert.equal(guides.size, 120);
const seller = built("ads.txt.body")
  .trim()
  .match(/^google\.com, (pub-\d{16}), DIRECT, f08c47fec0942fa0$/);
assert(seller, "Check ads.txt seller entry");
const client = "ca-" + seller[1];
const citations = new Set();
let links = 0;
for (const path of pages) {
  const html = built((path === "/" ? "index" : path.slice(1)) + ".html");
  // Readers without JavaScript must get the actual page inside main.
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert(main && /<h1\b/.test(main) && !main.includes("routeLoading"), path);
  for (const [, href] of main.matchAll(/href="(\/[^"]*)"/g)) {
    const target = new URL(href, "https://euprimeserwis.pl");
    assert(pages.has(target.pathname), path + " links to " + href);
  }
  const head = html.split("</head>")[0];
  const scripts = head.match(/<script[^>]*adsbygoogle\.js[^>]*>/g) ?? [];
  assert.equal(scripts.length, 1, path);
  assert(
    scripts[0].includes("async") &&
      scripts[0].includes('crossorigin="anonymous"') &&
      scripts[0].includes(
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          client +
          '"',
      ),
    path,
  );
  assert.equal(
    (head.match(/name="google-adsense-account"/g) ?? []).length,
    1,
    path,
  );
  assert(
    head.includes('name="google-adsense-account" content="' + client + '"'),
    path,
  );
  assert(html.includes('href="/privacy#advertising"'), path);
  if (!/^\/blog\/[^/]+$/.test(path)) continue;
  const section = html.match(
    /<section id="references"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert(section, path);
  const sources = Array.from(section.matchAll(/href="(https:[^"]+)"/g), (m) =>
    m[1].replaceAll("&amp;", "&"),
  );
  assert(new Set(sources).size >= 2, path);
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
  );
  assert.deepEqual(schema.citation, sources, path);
  assert((html.match(/id="section-\d+"/g) ?? []).length >= 4, path);
  for (const source of sources) citations.add(source);
  links += sources.length;
}
console.log(
  pages.size,
  "pages,",
  [...pages].filter((path) => /^\/blog\/[^/]+$/.test(path)).length,
  "expanded guides,",
  links,
  "citations,",
  citations.size,
  "unique sources,",
  client,
);
