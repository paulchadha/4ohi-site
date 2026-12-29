import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";
import { gameSearchMarkup } from "./game-search-content.mjs";
import { gameCatalog, appCatalog, productCatalog } from "./studio-product-manifest.mjs";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const markup = gameSearchMarkup();

test("search covers the whole current catalog with distinct, existing game routes", () => {
  const index = JSON.parse(markup.match(/<script type="application\/json" data-game-search-index>(.*)<\/script>/)[1]);
  assert.deepEqual(index.map(g => g.name), gameCatalog.map(g => g.title));
  assert.equal(new Set(index.map(g => g.url)).size, index.length);
  for (const { url } of index) assert.ok(existsSync(new URL(url.endsWith("/") ? url + "index.html" : url, root)), url);
  assert.ok(index.find(g => g.name === "Gin Rummy").terms.includes("Gin"));
  assert.ok(index.find(g => g.name === "Sling Bling").terms.includes("Sling Nouveau"));
});

test("published catalog carries the current generated widget and its asset fingerprints", () => {
  const versioned = markup.replace(/\b(src|href)="(assets\/[^"]+)"/g, (_, attr, file) => {
    const hash = createHash("sha256").update(read(file).replaceAll("\r\n", "\n")).digest("hex").slice(0, 12);
    return `${attr}="${file}?v=${hash}"`;
  });
  assert.ok(read("games.html").replaceAll("\r\n", "\n").includes(versioned));
  assert.ok(!read("index.html").includes("data-game-search"), "homepage must stay unchanged");
});


test("all 35 portfolio entries have real search synonyms and valid canonical routes", () => {
  const indexFor = (products, kind) => JSON.parse(gameSearchMarkup(products,kind).match(/<script type="application\/json" data-game-search-index>(.*)<\/script>/)[1]);
  const games = indexFor(gameCatalog,"games"), apps = indexFor(appCatalog,"apps");
  const all = [...games,...apps];
  assert.equal(all.length, productCatalog.length);
  assert.equal(new Set(all.map(x => x.url)).size, all.length);
  for (const x of all) {
    assert.ok(x.terms.length >= 3, x.name);
    assert.ok(existsSync(new URL(x.url.endsWith("/") ? x.url + "index.html" : x.url, root)), x.url);
  }
  const drawing = games.find(x => x.url === "scribble-sketch-doodle.html");
  for (const term of ["Scribble Sketch Draw","drawing app","sketch pad","art pad","doodle"]) assert.ok(drawing.terms.includes(term));
  const color = games.find(x => x.url === "scribble-coloring-book.html");
  for (const term of ["coloring book","colouring book","coloring pages"]) assert.ok(color.terms.includes(term));
  for (const query of ["guitar chords","drum pad","guitar tuner","tap tempo"]) assert.ok(apps.some(x => x.terms.includes(query)), query);
  assert.ok(!all.some(x => x.name === "Art Pad"), "alias must not create a fake app");
});

test("Lifestyle search generated widget is exact and drawing titles preserve canonical product names", () => {
  const appMarkup = gameSearchMarkup(appCatalog,"apps").replace(/\b(src|href)="(assets\/[^"]+)"/g, (_, attr, file) => {
    const hash = createHash("sha256").update(read(file).replaceAll("\r\n","\n")).digest("hex").slice(0,12);
    return `${attr}="${file}?v=${hash}"`;
  });
  assert.ok(read("lifestyle-apps.html").replaceAll("\r\n","\n").includes(appMarkup));
  for(const key of ["scribble-sketch-doodle","scribble-coloring-book"]) {
    const p = productCatalog.find(x => x.key === key), html = read(p.infoUrl);
    assert.ok(html.includes(`<title>${p.seoTitle}</title>`));
    assert.ok(html.includes(`<meta name="description" content="${p.seoDescription}">`));
    assert.ok(html.includes(`<link rel="canonical" href="https://4ohi.com/${p.infoUrl}">`));
    assert.equal(p.status,"Available on Google Play");
    assert.ok(html.includes("Coming soon"));
  }
});
