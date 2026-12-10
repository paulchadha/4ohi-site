import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { gameCatalog } from "./studio-product-manifest.mjs";

const site = "https://4ohi.com";
const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const ld = html => html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
const head = file => read(file).split("</head>")[0];
const publisher = { "@type": "Organization", "@id": site + "/#organization", name: "Four of Hearts Interactive, LLC", url: site + "/" };

test("studio Organization identity is distinct from a game", () => {
  const schema = JSON.parse(ld(head("index.html")));
  assert.equal(schema["@type"], "Organization");
  for (const [key, value] of Object.entries(publisher)) assert.equal(schema[key], value);
});

const urls = new Set(), titles = new Set(), snippets = new Set();
const sitemap = read("sitemap.xml");
for (const game of gameCatalog) {
  test(game.title + " has one crawlable canonical game entry", () => {
    const file = game.infoUrl.endsWith("/") ? game.infoUrl + "index.html" : game.infoUrl;
    const path = "/" + game.infoUrl;
    const url = site + path;
    const html = head(file);
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.ok(html.includes('property="og:url" content="' + url + '"'));
    assert.doesNotMatch(html, /name="robots"[^>]*noindex/i);
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length, 2);
    assert.ok(!urls.has(url)); urls.add(url);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title?.includes(game.title) && title.endsWith(" | Four of Hearts Interactive"));
    assert.ok(!titles.has(title)); titles.add(title);
    const snippet = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(snippet?.length > 50 && !snippets.has(snippet)); snippets.add(snippet);
    assert.ok(html.includes('property="og:description" content="' + snippet + '"'));
    const data = ld(html);
    assert.ok(data);
    const schema = JSON.parse(data);
    assert.equal(schema["@type"], "VideoGame");
    assert.equal(schema["@id"], url + "#game");
    assert.equal(schema.name, game.title);
    assert.equal(schema.url, url);
    assert.equal(schema.mainEntityOfPage, url);
    assert.deepEqual(schema.publisher, publisher);
    assert.ok(schema.image.startsWith(site + "/assets/"));
    assert.match(html, new RegExp("sha256-" + createHash("sha256").update(data).digest("base64").replace(/[.*+?^$\x7b\x7d()|[\]\\]/g, "\\$&")));
    if (game.key !== "palace") {
      for (const field of ["gamePlatform", "operatingSystem", "aggregateRating", "offers", "price"]) assert.ok(!(field in schema), field);
    }
  });
}
