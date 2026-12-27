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
  }));

  function score(game, query) {
    if (game.names.includes(query)) return 0;
    if (game.names.some(name => compact(name) === compact(query))) return 1;
    if (game.aliases.some(name => compact(name) === compact(query))) return 2;
    if (game.names.some(name => name.startsWith(query))) return 3;
    if (game.aliases.some(name => name.startsWith(query))) return 4;
    const tokens = query.split(" ");
    const matches = name => {
      const words = name.split(" ");
      return tokens.every(token => words.some(word => word.startsWith(token)));
    };
    if (game.names.some(matches)) return 5;
    if (game.aliases.some(matches)) return 6;
    if ([...game.names, ...game.aliases].some(name => matches(`${name} ${game.category}`))) return 7;
    return Infinity;
  }

  function render() {
    const raw = normalized(field.value);
    const query = raw.replace(/^(?:four of hearts(?: interactive)?|4ohi|4oh) /, "")
      .replace(/ (?:four of hearts(?: interactive)?|4ohi|4oh)$/, "");
    clear.disabled = !field.value;
    const found = query ? index.map(game => ({game, rank: score(game, query)}))
      .filter(item => Number.isFinite(item.rank))
      .sort((a, b) => a.rank - b.rank || a.game.order - b.game.order) : [];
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
