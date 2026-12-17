import { posix } from 'node:path';
import { splitFrontmatterBlock } from '@bendyline/squisq/markdown';
import { parseYaml } from '../catalogs.mjs';
import { sha256 } from '../files.mjs';
import { normalizeDocument } from '../normalize.mjs';
import { codeSpan, inlineMarkdown } from './markdown-text.mjs';
import { RecordView, fromSource, front, ptr, table, yaml } from './record-markdown.mjs';
import { protectExtensionSyntax } from './markup-markdown.mjs';

// endoflife.date product pages: YAML front matter with release cycles and a
// Markdown description. Every front matter value is rendered; release fields
// become table columns, the rest are listed under "Product details".
const CATEGORIES = { app: 'Applications', database: 'Databases', device: 'Devices', framework: 'Frameworks', lang: 'Programming languages', os: 'Operating systems', 'server-app': 'Server applications', service: 'Services', standard: 'Standards' };
const COLUMNS = {
  releaseCycle: 'Release cycle', releaseLabel: 'Label', codename: 'Codename', releaseDate: 'Released', lts: 'LTS', eoas: 'Active support ends', eol: 'End of life',
  eoes: 'Extended support ends', discontinued: 'Discontinued', latest: 'Latest version', latestReleaseDate: 'Latest release date', link: 'Changelog',
};
const COLUMN_FLAGS = { eoas: 'eoasColumn', eol: 'eolColumn', eoes: 'eoesColumn', discontinued: 'discontinuedColumn', releaseDate: 'releaseDateColumn', latest: 'latestColumn' };
const PLACEHOLDERS = (release) => ({ __RELEASE_CYCLE__: release.releaseCycle, __LATEST__: release.latest, __CODENAME__: release.codename, __LATEST_RELEASE_DATE__: release.latestReleaseDate });
const fill = (template, release) => Object.entries(PLACEHOLDERS(release)).reduce((text, [token, value]) => (value === undefined ? text : text.replaceAll(token, String(value))), template);
// Links that use Liquid expressions are computed by the site; they stay as written.
const liquid = (text) => /\{\{|\{%/.test(text);

export function parseProduct(bytes, path) {
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/\r\n?/g, '\n');
  const { frontmatter, body } = splitFrontmatterBlock(text);
  if (!frontmatter) throw new Error(`${path}: missing front matter`);
  const data = parseYaml(frontmatter.replace(/^---\n/, '').replace(/\n---\s*$/, ''), path);
  if (typeof data?.title !== 'string' || !Array.isArray(data.releases)) throw new Error(`${path}: expected a title and releases`);
  return { data, body };
}

export async function renderProduct({ data, body }, { slug }) {
  const v = new RecordView(data, slug);
  v.mark('/title');
  const sections = [];
  if (body.trim()) {
    // Jekyll/Liquid tags are site templating, not product text.
    const description = body.replace(/\{%-?[\s\S]*?-?%\}/g, '').trim();
    if (description) sections.push(protectExtensionSyntax((await normalizeDocument(Buffer.from(description), `${slug}.md`, { images: 'omit' })).markdown.trim(), slug));
  }
  const keys = [...new Set(data.releases.flatMap((r) => Object.keys(r ?? {})))];
  const scalarKey = (key) => data.releases.every((r) => r?.[key] === undefined || r[key] === null || typeof r[key] !== 'object');
  const columns = [...Object.keys(COLUMNS).filter((k) => keys.includes(k)), ...keys.filter((k) => !COLUMNS[k])].filter(scalarKey);
  const header = columns.map((key) => {
    const flag = data[COLUMN_FLAGS[key]];
    return inlineMarkdown(typeof flag === 'string' ? flag : COLUMNS[key] ?? key, `${slug} column`);
  });
  const cell = (release, i, key) => {
    const at = ptr('/releases', i, key);
    const value = release[key];
    if (key === 'link' && value === undefined && typeof data.changelogTemplate === 'string') return liquid(data.changelogTemplate) ? '' : inlineMarkdown(fill(data.changelogTemplate, release), `${slug} changelog`);
    if (value === undefined) return '';
    if (value === null) { v.mark(at); return 'None'; }
    if (value === true || value === false) { v.mark(at); return value ? 'Yes' : 'No'; }
    if (key === 'link' && typeof value === 'string') {
      if (liquid(value)) return '';
      v.mark(at); return inlineMarkdown(fill(value, release), `${slug} link`);
    }
    return v.text(at);
  };
  const rows = data.releases.map((release, i) => columns.map((key) => cell(release ?? {}, i, key)));
  if (typeof data.changelogTemplate === 'string' && !keys.includes('link') && !liquid(data.changelogTemplate)) {
    header.push('Changelog');
    data.releases.forEach((release, i) => rows[i].push(inlineMarkdown(fill(data.changelogTemplate, release), `${slug} changelog`)));
  }
  sections.push(`## Release cycles\n\nDates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.\n\n${table(rows, header)}`);
  const templates = data.releases.map((release, i) => {
    if (typeof release?.link !== 'string' || !liquid(release.link) || /\n/.test(release.link.trim())) return '';
    v.mark(ptr('/releases', i, 'link'));
    return `- ${inlineMarkdown(String(release.releaseCycle ?? i + 1), `${slug} release`)}: ${codeSpan(release.link.trim())}`;
  }).filter(Boolean);
  if (templates.length) sections.push(`Changelog link templates (evaluated by endoflife.date):\n\n${templates.join('\n')}`);
  for (const [i, release] of data.releases.entries()) {
    if (v.unused(ptr('/releases', i))) sections.push(`### Release ${inlineMarkdown(String(release?.releaseCycle ?? i + 1), `${slug} release`)} details\n\n${v.list(ptr('/releases', i)).join('\n')}`);
  }
  if (typeof data.changelogTemplate === 'string' && !/\n/.test(data.changelogTemplate.trim())) { v.mark('/changelogTemplate'); sections.push(`Changelog link template: ${codeSpan(data.changelogTemplate.trim())}`); }
  sections.push(v.rest('', 2, { title: 'Product details' }));
  const coverage = v.verify();
  const aliases = [...new Set([data.title.trim(), slug, ...(Array.isArray(data.alternate_urls) ? data.alternate_urls.map((u) => String(u).replace(/^\//, '')) : [])])];
  const metadata = { id: `eol-${slug}`, title: `${data.title.trim()} end-of-life and support dates`, aliases, eol: { product: slug, category: data.category } };
  return { markdown: `${front(metadata)}# ${inlineMarkdown(`${data.title.trim()} end-of-life and support dates`, `${slug} title`)}\n\n${sections.filter(Boolean).join('\n\n')}\n`, coverage };
}

export async function endoflifeFeed(feed, { repo, output, log }) {
  const entries = ((await repo.list('products')) ?? []).filter((e) => e.type === 'blob' && /^products\/[a-z0-9][a-z0-9._-]*\.md$/.test(e.path));
  if (!entries.length) throw new Error('endoflife.date: no product files');
  const files = await repo.readMany(entries, (done, all) => log(`fetched ${done}/${all}`));
  output.topic(`${feed.path}/_topic.yaml`, { name: 'Product end-of-life dates', description: 'Release cycles, support phases, and end-of-life dates for software, devices, and services, from endoflife.date.', order: 4 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder name and description for endoflife.date products' });
  const categories = new Map(); let liquid = 0;
  for (const file of files) {
    const slug = posix.basename(file.path, '.md');
    const product = await fromSource(file.path, () => parseProduct(file.bytes, file.path));
    if (/\{%/.test(product.body)) liquid++;
    const category = typeof product.data.category === 'string' && /^[a-z0-9-]+$/.test(product.data.category) ? product.data.category : 'other';
    categories.set(category, (categories.get(category) ?? 0) + 1);
    const { markdown, coverage } = await fromSource(file.path, () => renderProduct(product, { slug: slug.replace(/[._]/g, '-') }));
    output.add(`${feed.path}/${category}/${slug.replace(/[._]/g, '-')}.md`, markdown, { url: file.url, sourceSha256: sha256(file.bytes), transformation: `Product front matter rendered to Markdown; all ${coverage.values} front matter values emitted; release booleans shown as Yes/No and link placeholders filled as on endoflife.date; description Markdown normalized with images omitted and Jekyll tags removed` });
  }
  for (const [category, count] of categories) output.topic(`${feed.path}/${category}/_topic.yaml`, { name: CATEGORIES[category] ?? category, description: `${count} products` }, { url: `https://github.com/${repo.repository}/tree/${repo.revision}/products`, transformation: 'Folder for one endoflife.date product category' });
  if (liquid) log(`${liquid} product descriptions had Jekyll tags removed`);
  return { evidence: { products: files.length, categories: Object.fromEntries([...categories].sort()) } };
}
