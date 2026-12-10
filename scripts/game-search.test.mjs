import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";
import { gameSearchMarkup } from "./game-search-content.mjs";
import { gameCatalog } from "./studio-product-manifest.mjs";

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
