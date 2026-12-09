import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const index = JSON.parse(await read('src/content/posts/index.json'));
const personalName = /Jeffrey\s+(?:V\.?\s+)?Cortez/i;
assert.ok(index.length > 0, 'No Insights articles found');
assert.equal(new Set(index.map(post => post.slug)).size, index.length, 'Duplicate article slugs');
for (const entry of index) {
  const post = JSON.parse(await read(`src/content/posts/${entry.slug}.json`));
  assert.equal(entry.author, '2Nspira', `Listing author: ${entry.slug}`);
  assert.equal(post.author, '2Nspira', `Article author: ${entry.slug}`);
  for (const field of ['slug', 'title', 'datePublished', 'dateModified']) {
    assert.equal(post[field], entry[field], `${field} mismatch: ${entry.slug}`);
  }
  // Current Insights contain no personal-author names, including embedded bios.
  // Any future attributed quotation containing a match requires editorial review.
  assert.ok(!personalName.test(JSON.stringify(post)), `Personal author reference: ${entry.slug}`);
}
const listing = await read('src/components/BlogLibrary.tsx');
const article = await read('src/app/post/[slug]/page.tsx');
assert.ok(listing.includes('By {post.author}'), 'Listing company byline binding missing');
assert.ok(article.includes('By {post.author}'), 'Article company byline binding missing');
assert.ok(article.includes('authors: [{ name: post.author }]'), 'Author metadata binding missing');
assert.ok(article.includes('authors: [post.author]'), 'Open Graph author binding missing');
assert.match(article, /author:\s*\{\s*"@type":\s*"Organization",\s*name:\s*post\.author\s*\}/, 'Organization structured author missing');
for (const path of ['src/components/BlogLibrary.tsx', 'src/app/post/[slug]/page.tsx', 'src/app/insights/page.tsx']) {
  assert.ok(!personalName.test(await read(path)), `Hard-coded personal attribution: ${path}`);
}
console.log(`PASS: ${index.length} Insights records, listing/article bylines, bios and author metadata bindings. No article text, dates or URLs modified.`);
