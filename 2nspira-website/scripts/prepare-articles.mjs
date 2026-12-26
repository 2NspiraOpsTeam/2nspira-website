import assert from "node:assert/strict";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { parseDocument } from "htmlparser2";
import { selectAll, selectOne } from "css-select";
import { textContent, removeElement } from "domutils";
import { articleReading } from "./lib/article-reading.mjs";

const source = new URL("../src/content/posts/", import.meta.url);
const output = new URL("../src/content/generated/", import.meta.url);
const index = JSON.parse(await readFile(new URL("index.json", source), "utf8"));
const normalize = (text) => text.replace(/\s+/g, " ").trim();
const compiled = [];
for (const { slug } of index) {
  const post = JSON.parse(await readFile(new URL(`${slug}.json`, source), "utf8"));
  const reading = articleReading(post.html, slug);
  const original = parseDocument(post.html);
  const hero = selectOne("figure", original);
  if (hero) removeElement(hero);
  const prepared = parseDocument(reading.html);
  assert.equal(normalize(textContent(prepared)), normalize(textContent(original)), `Article wording changed: ${slug}`);
  assert.deepEqual(selectAll("a[href]", prepared).map(e => e.attribs.href), selectAll("a[href]", original).map(e => e.attribs.href), `Article destinations changed: ${slug}`);
  compiled.push({ ...post, html: reading.html, reading: { headings: reading.headings, minutes: reading.minutes } });
}
await mkdir(output, { recursive: true });
await writeFile(new URL("posts.json", output), `${JSON.stringify(compiled)}\n`);
console.log(`Prepared ${compiled.length} articles; wording and link preservation checks passed.`);
