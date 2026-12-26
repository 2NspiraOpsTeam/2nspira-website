import { parseDocument } from 'htmlparser2';
import { selectAll, selectOne } from 'css-select';
import { textContent } from 'domutils';
import render from 'dom-serializer';
import sanitizeHtml from 'sanitize-html';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
async function get(url) {
  return (await run('curl', ['-fsSL', '--max-time', '40', url], { maxBuffer: 20 * 1024 * 1024 })).stdout;
}
const source = 'https://www.2nspira.com';
const xml = parseDocument(await get(source + '/blog-posts-sitemap.xml'), { xmlMode: true });
const urls = selectAll('url > loc', xml, {xmlMode:true}).map(el => textContent(el));
if (!urls.length) throw new Error('No published posts found');
await mkdir(root + 'src/content/posts', { recursive: true });
await mkdir(root + 'public/images/posts', { recursive: true });
const imageCache = new Map();
async function localImage(url) {
  if (!url) return '';
  if (new URL(url).hostname !== 'static.wixstatic.com') throw new Error('Unexpected image host: ' + url);
  if (imageCache.has(url)) return imageCache.get(url);
  const extension = new URL(url).pathname.match(/\.(png|jpe?g|webp|gif)(?:\/|$)/i)?.[1]?.toLowerCase() || 'jpg';
  const path = '/images/posts/' + createHash('sha256').update(url).digest('hex').slice(0, 16) + '.' + extension;
  await run('curl', ['-fsSL', '--max-time', '40', '--max-filesize', '15000000', url, '-o', root + 'public' + path]);
  imageCache.set(url, path);
  return path;
}
const categoryPage = parseDocument(await get(source + '/blog/categories/trust-is-the-operating-system'));
const categoryPosts = new Set(selectAll('main a[href*="/post/"]', categoryPage).map(el => el.attribs.href));
const posts = [];
for (const url of urls) {
  const page = parseDocument(await get(url));
  const metadata = selectAll('script[type="application/ld+json"]', page).map(node => {
    try { return JSON.parse(textContent(node)); } catch { return null; }
  }).find(item => item?.['@type'] === 'BlogPosting');
  const section = selectOne('[data-hook="post-description"]', page);
  if (!metadata || !section || textContent(section).trim().length < 100) throw new Error('Incomplete post: ' + url);
  const sourceText = textContent(section).replace(/[\s\u200b]+/g, '');
  const unsupported = selectAll('iframe,video,audio,table', section).map(el => el.tagName);
  if (unsupported.length) console.log('REVIEW embedded media:', url, unsupported.join(','));
  for (const image of selectAll('img', section)) {
    if (image.attribs.src) image.attribs.src = await localImage(image.attribs.src);
    image.attribs.loading = 'lazy';
  }
  for (const link of selectAll('a', section)) {
    const href = link.attribs.href;
    if (href?.startsWith(source + '/')) link.attribs.href = href.slice(source.length);
  }
  const html = sanitizeHtml(render(section.children), {
    allowedTags: ['div','span','p','h2','h3','h4','h5','h6','ul','ol','li','blockquote','strong','b','em','i','u','s','a','br','hr','img','figure','figcaption','table','thead','tbody','tr','th','td','code','pre'],
    allowedAttributes: { a:['href','title'], img:['src','alt','width','height','loading'], th:['colspan','rowspan'],td:['colspan','rowspan'] },
    allowedSchemes: ['http','https','mailto'],
  });
  if (textContent(parseDocument(html)).replace(/[\s\u200b]+/g, '') !== sourceText) throw new Error('Text changed during sanitization: ' + url);
  const slug = new URL(url).pathname.split('/').pop();
  const categories = categoryPosts.has(url) ? ['trust-is-the-operating-system'] : [];
  const post = {
    slug, title:metadata.headline, description:metadata.description, author:metadata.author?.name || '2Nspira',
    datePublished:metadata.datePublished, dateModified:metadata.dateModified,
    source:url, categories, image:await localImage(metadata.image?.url || ''), html,
    sourceTextHash:createHash('sha256').update(sourceText).digest('hex'),
  };
  await writeFile(root + 'src/content/posts/' + slug + '.json', JSON.stringify(post, null, 2) + '\n');
  const summary = Object.fromEntries(Object.entries(post).filter(([key]) => key !== "html" && key !== "sourceTextHash"));
  posts.push(summary);
  console.log('Imported', posts.length + '/' + urls.length, slug);
}
posts.sort((a,b) => b.datePublished.localeCompare(a.datePublished));
await writeFile(root + 'src/content/posts/index.json', JSON.stringify(posts, null, 2) + '\n');
console.log('Imported', posts.length, 'posts and', imageCache.size, 'local images');
