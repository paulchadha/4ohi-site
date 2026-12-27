const approvedMusicAlbumLinks = new Set([
  "https://music.apple.com/us/album/the-kigali-sessions-vol-1/1761412340",
  "https://music.apple.com/us/artist/segk/1761410999",
  "https://music.apple.com/us/album/grooves-for-the-apocalypse-vol-1/1848170122",
  "https://music.apple.com/us/album/the-heat-is-always-hot/1778513244"
]);

const escapeHtml = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

export function validateArticleProse(article) {
  if (article.intro !== undefined && (!Array.isArray(article.intro) || article.intro.some(p => typeof p !== "string" || !p.trim()))) throw Error("Article intro must contain plain-text paragraphs");
  if (article.inlineStrong !== undefined && (!Array.isArray(article.inlineStrong) || new Set(article.inlineStrong).size !== article.inlineStrong.length || article.inlineStrong.some(text => typeof text !== "string" || !text.trim()))) throw Error("Article emphasis must contain unique plain-text labels");
  if (article.inlineEmParagraphs !== undefined && (!Array.isArray(article.inlineEmParagraphs) || new Set(article.inlineEmParagraphs).size !== article.inlineEmParagraphs.length || article.inlineEmParagraphs.some(text => typeof text !== "string" || !text.trim()))) throw Error("Article italic emphasis must contain unique plain-text paragraphs");
  if (article.inlineLinks === undefined) return;
  if (!Array.isArray(article.inlineLinks)) throw Error("Article inline links must be an array");
  const labels = new Set();
  for (const link of article.inlineLinks) {
    if (!link || typeof link.text !== "string" || !link.text.trim() || labels.has(link.text) || typeof link.href !== "string") throw Error("Article inline link needs a unique label and URL");
    const url = new URL(link.href);
    if ((url.origin !== "https://4ohi.com" && link.href !== "https://play.google.com/store/apps/details?id=com.chadhausdigital.palacehostelrules&hl=en_US&gl=US" && link.href !== "https://play.google.com/store/apps/details?id=com.chadhausdigital.palacehostelrules" && link.href !== "https://play.google.com/store/apps/details?id=com.fouroh.gloze" && link.href !== "https://www.blm.gov/visit/hells-revenge-trailhead" && link.href !== "https://www.nps.gov/bibe/planyourvisit/black-gap-road.htm" && link.href !== "https://www.huntington.org/collections/lib-62211" && !approvedMusicAlbumLinks.has(link.href)) || url.username || url.password || /[\u0000-\u0020]/.test(link.href)) throw Error("Article inline links must use the public 4ohi.com HTTPS origin or an explicitly approved external link");
    labels.add(link.text);
  }
}

export function articleParagraph(text, links = [], strong = []) {
  const labels = [...links, ...strong.map(text => ({text, strong:true}))];
  let html = "", cursor = 0;
  while (cursor < text.length) {
    const next = labels.map(link => ({...link, index:text.indexOf(link.text, cursor)})).filter(link => link.index >= 0).sort((a,b) => a.index-b.index || b.text.length-a.text.length)[0];
    if (!next) break;
    html += escapeHtml(text.slice(cursor, next.index));
    const formatted = next.strong ? escapeHtml(next.text) : `<a href="${escapeHtml(next.href)}">${escapeHtml(next.text)}</a>`;
    html += next.strong || strong.includes(next.text) ? `<strong>${formatted}</strong>` : formatted;
    cursor = next.index + next.text.length;
  }
  return html + escapeHtml(text.slice(cursor));
}

export function articleBody(article) {
  validateArticleProse(article);
  let firstParagraph = true;
  const paragraph = text => {
    const strong = !article.inlineStrongOpeningOnly || firstParagraph ? article.inlineStrong : [];
    firstParagraph = false;
    const result = articleParagraph(text, article.inlineLinks, strong);
    return `<p>${article.inlineEmParagraphs?.includes(text) ? `<em>${result}</em>` : result}</p>`;
  };
  return (article.intro || []).map(paragraph).join("") + article.body.map(section => `<h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map(paragraph).join("")}`).join("");
}
