(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.dataset.open = "false";
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      const open = navigation.dataset.open !== "true";
      navigation.dataset.open = String(open);
      menuButton.setAttribute("aria-expanded", String(open));
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const disclosureMenus = [...document.querySelectorAll(".games-menu, .nav-lifestyle")];
  disclosureMenus.forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      disclosureMenus.filter((other) => other !== menu).forEach((other) => { other.open = false; });
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) menu.open = false;
    });
  });
  document.addEventListener("click", (event) => {
    disclosureMenus.forEach((menu) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openMenu = disclosureMenus.find((menu) => menu.open);
    if (!openMenu) return;
    openMenu.open = false;
    openMenu.querySelector("summary")?.focus();
  });
  const newsFilters = [...document.querySelectorAll("[data-news-filter]")];
  const newsCards = [...document.querySelectorAll("[data-news-tags]")];
  if (newsFilters.length && newsCards.length) {
    const applyNewsFilter = (filter) => {
      let visible = 0;
      newsCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.newsTags.split(/\s+/).includes(filter);
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      newsFilters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.newsFilter === filter)));
      const empty = document.querySelector("[data-news-empty]");
      if (empty) empty.hidden = visible !== 0;
      const next = new URL(location.href);
      if (filter === "all") next.searchParams.delete("tag"); else next.searchParams.set("tag", filter);
      history.replaceState({}, "", `${next.pathname}${next.search}${next.hash}`);
    };
    const requested = new URL(location.href).searchParams.get("tag")?.toLowerCase();
    applyNewsFilter(newsFilters.some((button) => button.dataset.newsFilter === requested) ? requested : "all");
    newsFilters.forEach((button) => button.addEventListener("click", () => applyNewsFilter(button.dataset.newsFilter)));
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("revealed"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const hero = document.querySelector(".hero");
  if (hero && !reduceMotion) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty("--pointer-x", `${Math.max(0, Math.min(100, x))}%`);
      hero.style.setProperty("--pointer-y", `${Math.max(0, Math.min(100, y))}%`);
    }, { passive: true });
  }

  const social = window.FOUR_HEARTS_CONFIG?.social ?? {};
  const approvedHosts = {
    facebook: new Set(["facebook.com", "www.facebook.com"]),
    x: new Set(["x.com", "www.x.com"])
  };
  const socialNames = { facebook: "Facebook", x: "X" };

  document.querySelectorAll("[data-social-slot]").forEach((slot) => {
    const links = document.createElement("div");
    links.className = "social-links";

    Object.entries(socialNames).forEach(([key, name]) => {
      const value = social[key];
      if (!value) return;
      try {
        const url = new URL(value);
        if (url.protocol !== "https:" || !approvedHosts[key].has(url.hostname)) return;
        const link = document.createElement("a");
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Four of Hearts Interactive on ${name}`);
        link.textContent = name === "Facebook" ? "f" : "X";
        links.append(link);
      } catch {
        // Invalid or unapproved values stay hidden.
      }
    });

    if (links.childElementCount) slot.append(links);
  });
})();

// Website word marks. Keep source titles, routes, store data and legal names intact.
(() => {
  "use strict";
  const names = [
    "Four of Hearts Interactive", "Sleep Amigo", "SOVINTO", "Whomly",
    "YotaYeti 1000", "YotaYeti", "Yota Yeti", "Fat Chops and Friends", "Fat Chops & Friends",
    "Angry Dad-O-Meter", "Angry Mom-O-Meter", "Witcraft", "GildenSpire",
    "Little Dino Golf", "Pink Putt Party", "Bobby the Breadasaurus",
    "BooYang City", "Funkey Town", "Thumb Command", "Evil Doom Boy",
    "Sling Bling", "Reel Fun", "Press Ahead", "Unicorn Blast",
    "Princess Land Adventures", "Unicorn Land Adventures", "Princess Land", "Unicorn Land"
  ];
  const label = new RegExp("\\b(?:" + names.join("|").replaceAll(" ", "\\s+")
    .replaceAll("-", "[-‐‑]") + ")\\b", "gi");
  const targets = [
    ".brand-copy small", ".site-nav strong", ".footer-group a",
    "main h1", "main h2", "main h3", "main h4", "main a", "main strong",
    "main [data-workbench-product] option[value]",
    "main .production-eyebrow", "main .eyebrow", "main .lede", "main .workbench-meta"
  ].join(", ");
  const skip = ".sr-only, [aria-hidden=true], [contenteditable], code, pre, svg, form, table, .footer-bottom, .production-card-copy > em, .production-card-copy > span, .home-dispatches a > span";

  function mark(node, heading) {
    // The masthead and Sleep Amigo hero split their names across elements.
    const value = node.data;
    const prefix = node.parentElement.matches(".brand-copy small") ? "Four of Hearts " :
      node.previousSibling?.nodeName === "BR" &&
      /^Sleep$/i.test(node.previousSibling.previousSibling?.textContent.trim()) ? "Sleep " : "";
    const text = prefix + value;
    for (const match of Array.from(text.matchAll(label)).reverse()) {
      const end = match.index + match[0].length;
      if (/^(?:[™®]|\s*,?\s*LLC\b)/i.test(text.slice(end))) continue;
      const offset = end - prefix.length;
      if (offset <= 0) continue;
      if (offset === value.length && /^[™®]/.test(node.nextSibling?.textContent || "")) continue;
      if (!heading) {
        // Keep the glyph in the same flex item as its label.
        node.insertData(offset, "™");
        continue;
      }
      const symbol = document.createElement("sup");
      symbol.setAttribute("aria-hidden", "true");
      symbol.className = "studio-tm";
      symbol.style.cssText = "font:600 .52em/0 Arial,sans-serif;vertical-align:.68em;letter-spacing:normal;margin-inline-start:.06em";
      symbol.textContent = "™";
      node.splitText(offset).before(symbol);
    }
  }

  function applyMarks() {
    const seen = new Set();
    document.querySelectorAll(targets).forEach(root => {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const node = walk.currentNode;
        if (!node.data.trim() || seen.has(node) || node.parentElement.closest(skip)) continue;
        seen.add(node);
      }
    });
    for (const node of seen) mark(node, node.parentElement.closest("h1,h2"));
  }
  // The game finder replaces its own items on every search. Only mark its labels.
  const results = document.getElementById("game-search-results");
  if (results) {
    new MutationObserver(() => {
      for (const title of results.querySelectorAll("strong")) {
        if (title.firstChild?.nodeType === Node.TEXT_NODE) mark(title.firstChild, false);
      }
    }).observe(results, { childList: true });
  }

  // Run after the shared locale and catalog scripts have filled the labels.
  const refresh = () => requestAnimationFrame(applyMarks);
  document.addEventListener("DOMContentLoaded", applyMarks, { once: true });
  document.addEventListener("change", event => {
    if (event.target.matches("[data-locale], [data-workbench-product]")) refresh();
  });
  window.addEventListener("pageshow", refresh);
})();
