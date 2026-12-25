// BUILD CONTENT: turns the Markdown in content/ into what the Angular app reads. Runs before ng build / ng serve.
//
// In:  content/<lang>/docs/<section>/<page>.md   (index.md = the section page; _category_.json in en: position, icon)
//      content/<lang>/blog/YYYY-MM-DD-<slug>.md  (What's new)
// Out: src/generated/nav.ts      the menu of each language, the What's new list, the prerender list
//      src/generated/pages.ts    one lazy loader per page (the page itself is in src/generated/pages/...)
//      public/search/<lang>.json the search index of each language (MiniSearch)
//
// A Khmer page that does not exist yet uses the English page (fallback, as Docusaurus did).
// A link between pages that leads nowhere stops the build.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import MiniSearch from 'minisearch';

const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const GEN = path.join(ROOT, 'src', 'generated');
const SEARCH = path.join(ROOT, 'public', 'search');
const LANGS = ['en', 'km'];
const DEFAULT_LANG = 'en';

const errors = [];

// ---------- helpers ----------

const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n?/g, '\n'); // Windows line endings would break the ::: notes
const exists = (p) => fs.existsSync(p);
const posix = (p) => p.split(path.sep).join('/');

// The address of a page, without the language: docs/monthly-tax, docs/monthly-tax/purchases, whats-new/welcome
function docRoute(rel) {
  const r = posix(rel).replace(/\.md$/, '').replace(/\/index$/, '');
  return 'docs/' + r;
}
// The address with the language prefix (English has none)
const withLang = (lang, route) => (lang === DEFAULT_LANG ? route : `${lang}/${route}`);

// Heading ids: keep letters of any script (Khmer too), digits and dashes
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Words for search: the browser has the same Intl.Segmenter, so the app splits a query the same way.
// Khmer has no spaces between words; the segmenter knows its words.
export function tokenize(text, lang) {
  const seg = new Intl.Segmenter(lang === 'km' ? 'km' : 'en', { granularity: 'word' });
  const out = [];
  for (const s of seg.segment(text)) if (s.isWordLike) out.push(s.segment.toLowerCase());
  return out;
}

const htmlToText = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

// ---------- Markdown ----------

// Notes:  :::info[Title]  ...  :::   ->  a note box (the app styles .note-<type>)
// Error tables:  :::errors  <a table>  :::   ->  the table with a red warning icon on each error (.error-table)
function notes(md) {
  return md.replace(/^:::(info|note|tip|caution|warning|danger|errors)(?:\[([^\]]*)\])?[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, type, title, body) => {
    if (type === 'errors') return `<div class="error-table">\n\n${body.trim()}\n\n</div>`;
    const t = title ? `<p class="note-title">${title}</p>\n` : '';
    return `<div class="note note-${type}">\n${t}\n${body.trim()}\n\n</div>`;
  });
}

// One Markdown file -> html, the "On this page" list, and the text of each section (for search)
function render(md, ctx) {
  const toc = [];
  const sections = [{ heading: '', anchor: '', text: '' }];
  const used = new Set();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = htmlToText(inner);
        if (depth === 1) return ''; // the page title comes from the front matter
        let id = slugify(text) || 'section';
        while (used.has(id)) id += '-1';
        used.add(id);
        if (depth <= 3) toc.push({ id, text, level: depth });
        if (depth === 2) sections.push({ heading: text, anchor: id, text: '' });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const t = title ? ` title="${title}"` : '';
        if (/^(https?:|mailto:)/.test(href)) return `<a href="${href}"${t} target="_blank" rel="noopener">${inner}</a>`;
        if (href.startsWith('#')) return `<a href="${ctx.route}${href}"${t}>${inner}</a>`;
        // a page of the site that is not Markdown: site:pricing
        if (href === 'site:pricing') return `<a href="${withLang(ctx.lang, 'pricing')}"${t}>${inner}</a>`;
        // a link to another page: ./purchases.md, ../monthly-tax/index.md#steps
        const [file, hash] = href.split('#');
        const target = path.normalize(path.join(path.dirname(ctx.file), file));
        const relToDocs = path.relative(ctx.docsDir, target);
        if (relToDocs.startsWith('..') || !exists(target)) {
          errors.push(`${ctx.where}: broken link "${href}"`);
          return inner;
        }
        const route = withLang(ctx.lang, docRoute(relToDocs));
        return `<a href="${route}${hash ? '#' + hash : ''}"${t}>${inner}</a>`;
      },
      // screenshots: ![What it shows](shot:purchases) -> public/img/shots/<lang>/purchases.webp, the English one when the
      // page's language has none yet; a missing picture fails the build like a broken link
      image({ href, text }) {
        if (!href.startsWith('shot:')) return `<img src="${href}" alt="${text}" />`;
        const name = href.slice(5);
        const has = (l) => exists(path.join(ROOT, 'public', 'img', 'shots', l, `${name}.webp`));
        const l = has(ctx.lang) ? ctx.lang : has(DEFAULT_LANG) ? DEFAULT_LANG : null;
        if (!l) { errors.push(`${ctx.where}: missing screenshot "${name}"`); return ''; }
        const src = `img/shots/${l}/${name}.webp`;
        // a click opens the picture full size; the button under it saves the picture
        const save = ctx.lang === 'km' ? 'ទាញយករូបភាព' : 'Download image';
        const button = `<a class="shot-download" href="${src}" download="simplify-${name}-${l}.webp" aria-label="${save}: ${text}"><i class="pi pi-download" aria-hidden="true"></i>${save}</a>`;
        return `<span class="shot-box"><a class="shot-link" href="${src}" target="_blank" rel="noopener" title="${text}"><img class="shot" src="${src}" alt="${text}" width="1600" height="1000" loading="lazy" decoding="async" /></a>${button}</span>`;
      },
      // wide tables scroll on phones
      table(token) {
        return `<div class="table-wrap">${this.constructor.prototype.table.call(this, token)}</div>`;
      },
    },
  });
  // keyboard shortcuts (Alt + 4, Ctrl + K, Ctrl + Shift + F) stay on one line: wrapped in text only, never in tags
  const html = marked.parse(notes(md)).replace(/>([^<]+)</g, (_, t) =>
    '>' + t.replace(/\b(?:Alt|Ctrl|Cmd|Shift)(?: \+ (?:Alt|Ctrl|Cmd|Shift|Enter|Esc|[A-Za-z0-9/]))+(?![A-Za-z0-9])/g, '<span class="keys">$&</span>') + '<');
  // section text for search: split the html at each h2, without the screenshots (their description can hold a ">")
  const plain = (h) => htmlToText(h.replace(/<span class="shot-box">[\s\S]*?<\/span>/g, ' '));
  const parts = html.split(/<h2 id="[^"]*">/);
  sections[0].text = plain(parts[0] || '');
  for (let i = 1; i < parts.length && i < sections.length; i++) {
    sections[i].text = plain(parts[i].replace(/^[\s\S]*?<\/h2>/, ''));
  }
  return { html, toc, sections };
}

// ---------- docs ----------

function loadDocs(lang) {
  const docsDir = path.join(CONTENT, lang, 'docs');
  const enDir = path.join(CONTENT, DEFAULT_LANG, 'docs');
  const sections = [];
  for (const sec of fs.readdirSync(enDir).filter((d) => fs.statSync(path.join(enDir, d)).isDirectory())) {
    const catFile = path.join(enDir, sec, '_category_.json');
    const cat = exists(catFile) ? JSON.parse(read(catFile)) : {};
    const files = fs.readdirSync(path.join(enDir, sec)).filter((f) => f.endsWith('.md'));
    const pages = [];
    for (const f of files) {
      const own = path.join(docsDir, sec, f);
      const file = exists(own) ? own : path.join(enDir, sec, f);
      const { data, content } = matter(read(file));
      const route = withLang(lang, docRoute(path.join(sec, f)));
      const r = render(content, { file, docsDir: exists(own) ? docsDir : enDir, lang, route, where: posix(path.relative(ROOT, file)) });
      pages.push({
        file: f,
        route,
        title: data.title || f,
        label: data.sidebar_label || data.title || f, // short name for the menu
        description: data.description || '',
        position: data.sidebar_position ?? 99,
        icon: (data.sidebar_class_name || cat.className || '').match(/kb-icon-([\w-]+)/)?.[1] || sec,
        fallback: !exists(own),
        ...r,
      });
    }
    const index = pages.find((p) => p.file === 'index.md');
    const children = pages.filter((p) => p.file !== 'index.md').sort((a, b) => a.position - b.position);
    sections.push({
      key: sec,
      position: cat.position ?? index?.position ?? 99,
      icon: index?.icon || sec,
      index,
      children,
    });
  }
  sections.sort((a, b) => a.position - b.position);
  return sections;
}

function loadBlog(lang) {
  const dir = path.join(CONTENT, lang, 'blog');
  const enDir = path.join(CONTENT, DEFAULT_LANG, 'blog');
  const posts = [];
  for (const f of fs.readdirSync(enDir).filter((x) => x.endsWith('.md'))) {
    const own = path.join(dir, f);
    const file = exists(own) ? own : path.join(enDir, f);
    const { data, content } = matter(read(file));
    const m = f.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
    const slug = data.slug || m?.[2] || f.replace(/\.md$/, '');
    const route = withLang(lang, `whats-new/${slug}`);
    // a post shown from English: its links are relative to the English docs (the route keeps the language)
    const r = render(content, { file, docsDir: path.join(CONTENT, exists(own) ? lang : DEFAULT_LANG, 'docs'), lang, route, where: posix(path.relative(ROOT, file)) });
    posts.push({ slug, route, date: m?.[1] || '', title: data.title || slug, description: data.description || '', fallback: !exists(own), ...r });
  }
  posts.sort((a, b) => b.date.localeCompare(a.date));
  return posts;
}

// ---------- write ----------

fs.rmSync(GEN, { recursive: true, force: true });
fs.mkdirSync(path.join(GEN, 'pages'), { recursive: true });
fs.mkdirSync(SEARCH, { recursive: true });

const nav = {};
const blog = {};
const loaders = [];
const prerender = [];
let pageCount = 0;

// English name of each search entry, by route without the language and anchor/section number: the Khmer
// results show it after the Khmer name ("Khmer · English"), and English words find them (en is built first)
const enNames = new Map();
const enKey = (route, i) => route.replace(/^km\//, '') + '#' + i;

for (const lang of LANGS) {
  const sections = loadDocs(lang);
  const posts = loadBlog(lang);

  // reading order, for Previous / Next
  const order = [];
  for (const s of sections) {
    if (s.index) order.push(s.index);
    order.push(...s.children);
  }

  nav[lang] = sections.map((s) => ({
    key: s.key,
    icon: s.icon,
    title: s.index?.label || s.key,
    route: s.index?.route || null,
    items: s.children.map((c) => ({ title: c.label, route: c.route })),
  }));
  blog[lang] = posts.map((p) => ({ slug: p.slug, route: p.route, date: p.date, title: p.title, description: p.description }));

  const searchDocs = [];
  const writePage = (route, data) => {
    const file = path.join(GEN, 'pages', route.replace(/\//g, '__') + '.ts');
    fs.writeFileSync(file, `// generated by scripts/build-content.mjs - do not edit\nimport type { PageData } from '../../app/content/types';\n\nexport default ${JSON.stringify(data)} satisfies PageData;\n`);
    loaders.push(`  ${JSON.stringify(route)}: () => import('./pages/${path.basename(file, '.ts')}').then((m) => m.default),`);
    prerender.push(route);
    pageCount++;
  };

  order.forEach((p, i) => {
    const section = sections.find((s) => s.index === p || s.children.includes(p));
    writePage(p.route, {
      kind: 'doc',
      route: p.route,
      title: p.title,
      description: p.description,
      html: p.html,
      toc: p.toc,
      fallback: p.fallback,
      section: section && section.index !== p ? { title: section.index?.title || section.key, route: section.index?.route || null } : null,
      prev: order[i - 1] ? { title: order[i - 1].title, route: order[i - 1].route } : null,
      next: order[i + 1] ? { title: order[i + 1].title, route: order[i + 1].route } : null,
    });
    p.sections.forEach((s, si) => {
      const name = s.heading || p.title;
      if (lang === DEFAULT_LANG) enNames.set(enKey(p.route, si), name);
      const en = lang === DEFAULT_LANG ? '' : enNames.get(enKey(p.route, si)) || '';
      searchDocs.push({
        id: p.route + (s.anchor ? '#' + s.anchor : ''),
        route: p.route,
        anchor: s.anchor,
        title: p.title,
        heading: s.heading,
        section: section?.index?.title || '',
        en: en && en !== name ? en : '',
        text: s.text,
      });
    });
  });
  for (const p of posts) {
    if (lang === DEFAULT_LANG) enNames.set(enKey(p.route, 0), p.title);
    const en = lang === DEFAULT_LANG ? '' : enNames.get(enKey(p.route, 0)) || '';
    writePage(p.route, { kind: 'post', route: p.route, title: p.title, description: p.description, date: p.date, html: p.html, toc: p.toc, fallback: p.fallback, section: null, prev: null, next: null });
    searchDocs.push({ id: p.route, route: p.route, anchor: '', title: p.title, heading: '', section: "What's new", en: en && en !== p.title ? en : '', text: p.sections.map((s) => s.text).join(' ') });
  }

  // search index (the app loads it on the first search, with the same options and tokenizer)
  const ms = new MiniSearch({
    fields: ['title', 'heading', 'en', 'text'],
    storeFields: ['route', 'anchor', 'title', 'heading', 'section', 'en', 'text'], // text: the line shown under a result
    tokenize: (t) => tokenize(t, lang),
  });
  ms.addAll(searchDocs);
  fs.writeFileSync(path.join(SEARCH, `${lang}.json`), JSON.stringify(ms));
}

fs.writeFileSync(
  path.join(GEN, 'nav.ts'),
  `// generated by scripts/build-content.mjs - do not edit
import type { NavSection, BlogItem } from '../app/content/types';

export const NAV: Record<string, NavSection[]> = ${JSON.stringify(nav, null, 1)};

export const BLOG: Record<string, BlogItem[]> = ${JSON.stringify(blog, null, 1)};

/** Every page address, for the prerender (each becomes its own HTML file). */
export const PAGE_ROUTES: string[] = ${JSON.stringify(prerender, null, 1)};
`,
);
fs.writeFileSync(
  path.join(GEN, 'pages.ts'),
  `// generated by scripts/build-content.mjs - do not edit
import type { PageData } from '../app/content/types';

export const PAGE_LOADERS: Record<string, () => Promise<PageData>> = {
${loaders.join('\n')}
};
`,
);

if (errors.length) {
  console.error(`build-content: ${errors.length} problem(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`build-content: ${pageCount} pages in ${LANGS.join(', ')}, search index written.`);
