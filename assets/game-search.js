(() => {
  "use strict";
  const region = document.querySelector("[data-game-search]");
  if (!region) return;
  const noun = region.dataset.searchKind === "apps" ? "app" : "game";
  const form = region.querySelector("form");
  const field = form.querySelector("input");
  const clear = form.querySelector("[data-game-search-clear]");
  const results = region.querySelector("#game-search-results");
  const status = region.querySelector("[role=status]");
  const normalized = value => value.normalize("NFKD").toLowerCase()
    .replace(/\p{M}+/gu, "").replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const compact = value => value.replaceAll(" ", "");
  const index = JSON.parse(region.querySelector("[data-game-search-index]").textContent).map((game, order) => ({
    ...game,
    order,
    names: [...new Set([game.name, game.short].map(normalized))],
    aliases: game.terms.map(normalized),
    category: normalized(game.type),
    vocabulary: [...new Set([game.name, game.short, game.type, ...game.terms].flatMap(value => normalized(value).split(" ")))],
  }));

  // Exact titles and aliases outrank generic terms. Keep fuzzy matching as a fallback only.
  const generic = new Set(["app", "apps", "game", "games", "tool", "tools", "for", "the", "a", "an"]);
  const significant = query => {
    const tokens = query.split(" ");
    const content = tokens.filter(token => !generic.has(token));
    return content.length ? content : tokens;
  };
  const prefixMatch = (token, word) => word === token || (token.length >= 2 && word.startsWith(token));
  function score(game, query) {
    if (game.names.includes(query)) return 0;
    if (game.names.some(name => compact(name) === compact(query))) return 1;
    if (game.aliases.some(name => compact(name) === compact(query))) return 2;
    if (game.names.some(name => name.startsWith(query))) return 3;
    if (game.aliases.some(name => name.startsWith(query))) return 4;
    const tokens = significant(query);
    const matches = name => tokens.every(token => name.split(" ").some(word => prefixMatch(token, word)));
    if (game.names.some(matches)) return 5;
    if (game.aliases.some(matches)) return 6;
    if ([...game.names, ...game.aliases].some(name => matches(`${name} ${game.category}`))) return 7;
    if (tokens.length > 1 && tokens.every(token => game.vocabulary.some(word => prefixMatch(token, word)))) return 8;
    return Infinity;
  }

  // Bounded adjacent transposition/insertion/deletion/substitution; never fuzzy-match short tokens.
  function editDistance(a, b) {
    const rows = Array.from({length: a.length + 1}, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) rows[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
    return rows[a.length][b.length];
  }
  function typoScore(game, query) {
    const tokens = significant(query);
    if (!tokens.length || tokens.length > 6) return Infinity;
    let total = 0;
    for (const token of tokens) {
      if (game.vocabulary.some(word => prefixMatch(token, word))) continue;
      if (token.length < 4) return Infinity;
      const limit = token.length >= 8 ? 2 : 1;
      const best = Math.min(Infinity, ...game.vocabulary
        .filter(word => word.length >= 4 && Math.abs(word.length - token.length) <= limit)
        .map(word => editDistance(token, word)));
      if (best > limit) return Infinity;
      total += best;
    }
    return total > 0 && total <= 2 ? 10 + total : Infinity;
  }

  function render() {
    const raw = normalized(field.value);
    const query = raw.replace(/^(?:four of hearts(?: interactive)?|4ohi|4oh) /, "")
      .replace(/ (?:four of hearts(?: interactive)?|4ohi|4oh)$/, "");
    clear.disabled = !field.value;
    let found = query ? index.map(game => ({game, rank: score(game, query)})).filter(item => Number.isFinite(item.rank)) : [];
    if (query && !found.length) found = index.map(game => ({game, rank: typoScore(game, query)})).filter(item => Number.isFinite(item.rank));
    found.sort((a, b) => a.rank - b.rank || a.game.order - b.game.order);
    results.replaceChildren(...found.map(({game}) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = game.url;
      const label = document.createElement("strong");
      label.textContent = game.name;
      const type = document.createElement("small");
      type.textContent = game.type;
      link.append(label, type);
      item.append(link);
      return item;
    }));
    results.hidden = !found.length;
    status.textContent = !query ? "" : found.length
      ? `${found.length} ${found.length === 1 ? noun : noun+"s"} found.`
      : `No ${noun}s found. Try a title or browse the catalog below.`;
  }

  field.addEventListener("input", render);
  clear.addEventListener("click", () => { field.value = ""; render(); field.focus(); });
  form.addEventListener("submit", event => {
    event.preventDefault();
    results.querySelector("a")?.focus();
  });
  render();
  region.hidden = false;
})();
