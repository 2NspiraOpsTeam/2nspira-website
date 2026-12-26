import { articleSections } from "./article-sections.mjs";
import { parseDocument } from "htmlparser2";
import { selectAll, selectOne } from "css-select";
import { textContent, removeElement, prepend } from "domutils";

import render from "dom-serializer";

export function articleReading(html, slug) {
  const root = parseDocument(html);
  const hero = selectOne("figure", root);
  if (hero) removeElement(hero);
  const labels = articleSections[slug] ?? [];
  for (const p of selectAll("p", root)) {
    const text = textContent(p).trim();
    if (labels.includes(text)) {
      p.name = "h2";
      p.attribs = {};
    } else if (text.length >= 180) {
      const bold = selectAll("strong", p);
      if (textContent(bold).trim() !== text) continue;
      for (const strong of bold.reverse()) {
        for (const child of [...strong.children]) prepend(strong, child);
        removeElement(strong);
      }
    }
  }
  if (!selectOne("h2", root)) {
    for (const heading of selectAll("h3", root)) heading.name = "h2";
  }
  const used = new Set(selectAll("[id]", root).map(e => e.attribs.id));
  const headings = [];
  selectAll("h2, h3", root).forEach(element => {
    const text = textContent(element).trim();
    if (!text) return;
    let id = element.attribs.id;
    if (!id) {
      const base = text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      id = base;
      let suffix = 2;
      while (used.has(id)) id = `${base}-${suffix++}`;
      element.attribs.id = id;
      used.add(id);
    }
    if (element.tagName === "h2") headings.push({ id, text });
  });
  for (const anchor of selectAll("a[href]", root)) {
    if (textContent(anchor).trim() || selectOne("img[alt], svg[aria-label]", anchor) || anchor.attribs["aria-label"]) continue;
    try {
      const url = new URL(anchor.attribs.href, "https://2nspira.com");
      anchor.attribs["aria-label"] = "Supporting source: " + url.hostname.replace(/^www[.]/, "");
    } catch { anchor.attribs["aria-label"] = "Supporting source"; }
  }
  const words = textContent(root).trim().split(/\s+/).filter(Boolean).length;
  return { html: render(root.children), headings, minutes: Math.max(1, Math.ceil(words / 220)) };
}
