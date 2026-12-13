import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync("dist/" + file, "utf8");
const html = read("index.html");
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];

test("the index, sitemap and crawler files share one root URL", () => {
  assert.equal(new URL(canonical).pathname, "/");
  if (process.env.PUBLIC_SITE_URL) {
    assert.equal(canonical, new URL("/", process.env.PUBLIC_SITE_URL).href);
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1);
  assert.doesNotMatch(html, /noindex|Open dashboard/i);
  assert.match(read("404.html"), /name="robots" content="noindex"/);
  assert.ok(read("robots.txt").includes("Sitemap: " + canonical + "sitemap.xml"));
  assert.deepEqual(read("sitemap.xml").match(/<loc>.+?<\/loc>/g), [
    `<loc>${canonical}</loc>`,
  ]);
  assert.ok(read("llms.txt").includes(`[Orilla](${canonical})`));
});

test("share links use the local 1200 × 630 card", () => {
  const card = readFileSync("dist/social-card.png");
  assert.equal(card.readUInt32BE(16), 1200);
  assert.equal(card.readUInt32BE(20), 630);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  for (const field of ["og:image", "twitter:image"]) {
    assert.ok(html.includes(`"${field}" content="${canonical}social-card.png"`));
  }
});

test("the structured project and answers match visible content", () => {
  const raw = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
  const graph = JSON.parse(raw[1])["@graph"];
  const project = graph.find((entry) => entry["@type"] === "SoftwareSourceCode");
  const page = graph.find((entry) => entry["@type"] === "WebPage");
  assert.equal(page.url, canonical);
  assert.equal(page.mainEntity["@id"], project["@id"]);
  const body = html.slice(html.indexOf("<body"));
  assert.ok(body.includes(project.codeRepository));
  assert.ok(page.hasPart.mainEntity.length > 0);
  for (const { name, acceptedAnswer } of page.hasPart.mainEntity) {
    assert.ok(body.includes(name));
    assert.ok(body.includes(acceptedAnswer.text));
  }
});
