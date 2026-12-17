import yauzl from 'yauzl';
import { posix } from 'node:path';
import { canonical, sha256 } from '../files.mjs';
import { robotsPolicy } from '../robots.mjs';
import { escapeInlineText, inlineMarkdown } from './markdown-text.mjs';
import { assertSafeMarkdown, blockMarkup, fence } from './markup-markdown.mjs';
import { front, fromSource, table } from './record-markdown.mjs';
import { element, elements, localName, parseXml, textContent } from './xml.mjs';

// MITRE's Common Weakness Enumeration, downloaded as the catalog XML from
// cwe.mitre.org (MITRE's GitHub repository supplies the terms of use). Known
// structures get a reading layout; every other element is rendered by name, so
// schema additions appear instead of being dropped. Entry text is unchanged.
const SITE = 'https://cwe.mitre.org';
const LATEST = `${SITE}/data/xml/cwec_latest.xml.zip`;
const USER_AGENT = 'BendylineKnowledge/0.1 (https://github.com/bendyline/knowledge)';
const KINDS = { Weakness: 'weaknesses', Category: 'categories', View: 'views' };

const isMarkup = (node) => typeof node === 'string' || node.name.startsWith('xhtml:');
const humanize = (name) => name.replace(/_/g, ' ').replace(/\b(Of|And|For|To|In)\b/g, (w) => w.toLowerCase()).replace(/^./, (c) => c.toUpperCase());
const clean = (text) => String(text).replace(/\s+/g, ' ').trim();
const line = (text, label) => (clean(text) ? inlineMarkdown(clean(text), label) : '');

// Code in CWE examples is XHTML: <br/> ends lines, nested <div>s indent.
function codeText(node, depth = 0) {
  if (typeof node === 'string') return node.trim() ? node.replace(/\s*\n\s*/g, ' ') : '';
  const tag = localName(node).toLowerCase();
  if (tag === 'br') return '\n' + '  '.repeat(depth);
  const indent = tag === 'div' && /margin-left/i.test(node.attrs.style ?? '') ? depth + 1 : depth;
  const inner = (node.children ?? []).map((c) => codeText(c, indent)).join('');
  return tag === 'div' ? `\n${'  '.repeat(indent)}${inner.trim()}\n` : inner;
}

// All paths are catalog-relative; links are computed from each page's location.
function catalogContext(root, folder) {
  const references = new Map();
  for (const ref of elements(element(root, 'External_References'), 'External_Reference')) references.set(ref.attrs.Reference_ID, ref);
  const entries = new Map();
  for (const [group, kind] of [['Weaknesses', 'Weakness'], ['Categories', 'Category'], ['Views', 'View']]) {
    for (const entry of elements(element(root, group), kind)) {
      if (!/^\d+$/.test(entry.attrs.ID ?? '')) throw new Error(`CWE ${kind} without a numeric ID`);
      entries.set(entry.attrs.ID, { kind, entry, path: `${folder}/${KINDS[kind]}/CWE-${entry.attrs.ID}.md` });
    }
  }
  return { references, entries, version: root.attrs.Version, date: root.attrs.Date };
}

function renderReference(ref, context) {
  const source = context.references.get(ref.attrs.External_Reference_ID);
  if (!source) return `- ${line(ref.attrs.External_Reference_ID, 'reference')}`;
  const authors = elements(source, 'Author').map((a) => clean(textContent(a)));
  const parts = [authors.join(', '), clean(textContent(element(source, 'Title'))), ...['Edition', 'Publication', 'Publisher', 'Publication_Year', 'Publication_Month', 'Publication_Day'].map((n) => clean(textContent(element(source, n))))].filter(Boolean);
  const url = clean(textContent(element(source, 'URL')));
  const accessed = clean(textContent(element(source, 'URL_Date')));
  const section = ref.attrs.Section ? ` Section: ${line(ref.attrs.Section, 'section')}.` : '';
  return `- ${line(parts.join('. '), 'reference')}${url ? ` ${line(url, 'reference url')}` : ''}${accessed ? ` (accessed ${line(accessed, 'accessed')})` : ''}${section} [${line(ref.attrs.External_Reference_ID, 'reference id')}]`;
}

// Generic rendering: attributes, then markup or child elements, recursively.
function renderGeneric(node, context, path, depth = 0) {
  const attrs = Object.entries(node.attrs).map(([k, v]) => `${humanize(k)}: ${line(v, k)}`).join('; ');
  const children = node.children ?? [];
  if (children.every(isMarkup)) {
    const body = children.some((c) => typeof c !== 'string') ? blockMarkup(children) : line(textContent(node), localName(node));
    return [attrs, body].filter(Boolean).join('\n\n');
  }
  const items = children.filter((c) => typeof c !== 'string').map((child) => {
    const custom = renderCustom(child, context, path);
    if (custom !== undefined) return custom;
    const inner = renderGeneric(child, context, path, depth + 1);
    const label = `**${humanize(localName(child))}**`;
    if (!inner.includes('\n')) return `- ${label}${inner ? `: ${inner}` : ''}`;
    return `- ${label}:\n\n${inner.split('\n').map((l) => (l ? `  ${l}` : '')).join('\n')}`;
  });
  return [attrs, items.join('\n')].filter(Boolean).join('\n\n');
}

function cweLinkFrom(path, id, context) {
  const target = context.entries.get(id);
  return target ? `[CWE-${id}](${posix.relative(posix.dirname(path), target.path)})` : `[CWE-${id}](${SITE}/data/definitions/${id}.html)`;
}

function renderCustom(node, context, path) {
  const name = localName(node);
  if (name === 'Related_Weakness' || name === 'Has_Member') {
    const extra = Object.entries(node.attrs).filter(([k]) => k !== 'CWE_ID' && k !== 'Nature').map(([k, v]) => `${humanize(k)} ${line(v, k)}`);
    const nested = elements(node).length ? `\n\n${renderGeneric({ ...node, attrs: {} }, context, path).split('\n').map((l) => (l ? `  ${l}` : '')).join('\n')}` : '';
    return `- ${node.attrs.Nature ? `${line(node.attrs.Nature, 'nature')} ` : ''}${cweLinkFrom(path, node.attrs.CWE_ID, context)}${extra.length ? ` (${extra.join(', ')})` : ''}${nested}`;
  }
  if (name === 'Related_Attack_Pattern') return `- [CAPEC-${node.attrs.CAPEC_ID}](https://capec.mitre.org/data/definitions/${node.attrs.CAPEC_ID}.html)`;
  if (name === 'Reference' && node.attrs.External_Reference_ID) return renderReference(node, context);
  if (name === 'Example_Code') {
    const label = [node.attrs.Nature && `${node.attrs.Nature} code`, node.attrs.Language && `(${node.attrs.Language})`].filter(Boolean).join(' ');
    const code = (node.children ?? []).map((c) => codeText(c)).join('').replace(/\n{3,}/g, '\n\n');
    return `${label ? `*${escapeInlineText(label, true)}:*\n\n` : ''}${fence(code, (node.attrs.Language ?? '').toLowerCase().replace(/[^a-z0-9+#-]/g, ''))}`;
  }
  if (name === 'Observed_Example') {
    const id = clean(textContent(element(node, 'Reference')));
    const target = context.cves?.get(id);
    const ref = target ? `[${id}](${posix.relative(posix.dirname(path), target)})` : /^CVE-\d{4}-\d+$/.test(id) ? `[${id}](https://www.cve.org/CVERecord?id=${id})` : line(id, 'observed');
    const url = clean(textContent(element(node, 'Link')));
    return `- ${ref}: ${line(textContent(element(node, 'Description')), 'observed description')}${url && !url.includes(id) ? ` ${line(url, 'observed link')}` : ''}`;
  }
  return undefined;
}

function renderSection(node, context, path) {
  const name = localName(node);
  // Lists of examples, mitigations, and the like read better as subsections.
  const items = elements(node);
  const multi = ['Demonstrative_Examples', 'Potential_Mitigations', 'Detection_Methods', 'Common_Consequences', 'Alternate_Terms', 'Modes_Of_Introduction'].includes(name);
  if (multi && items.length) {
    const body = items.map((item, i) => {
      const title = item.attrs.Demonstrative_Example_ID ?? item.attrs.Mitigation_ID ?? item.attrs.Detection_Method_ID ?? clean(textContent(element(item, 'Term'))) ?? '';
      const parts = (item.children ?? []).filter((c) => typeof c !== 'string').map((child) => {
        const custom = renderCustom(child, context, path);
        if (custom !== undefined) return custom;
        const inner = renderGeneric(child, context, path);
        return ['Intro_Text', 'Body_Text', 'Description'].includes(localName(child)) ? inner : `**${humanize(localName(child))}**: ${inner.includes('\n') ? `\n\n${inner}` : inner}`;
      });
      const attrs = Object.entries(item.attrs).map(([k, v]) => `${humanize(k)}: ${line(v, k)}`).join('; ');
      return `### ${humanize(localName(item))} ${i + 1}${title ? ` (${line(title, 'title')})` : ''}\n\n${[attrs, ...parts].filter(Boolean).join('\n\n')}`;
    }).join('\n\n');
    return `## ${humanize(name)}\n\n${body}`;
  }
  const custom = renderCustom(node, context, path);
  return `## ${humanize(name)}\n\n${custom ?? renderGeneric(node, context, path)}`;
}

export function renderEntry({ kind, entry, path }, context) {
  const id = entry.attrs.ID;
  const name = clean(entry.attrs.Name ?? '');
  const label = `CWE-${id}`;
  const rows = [['CWE', label], ['Kind', kind]];
  for (const [key, value] of Object.entries(entry.attrs)) {
    if (key === 'ID' || key === 'Name') continue;
    rows.push([line(humanize(key), 'attribute'), key === 'Diagram' ? `[Diagram](${SITE}${value.startsWith('/') ? '' : '/'}${value})` : line(value, key)]);
  }
  rows.push(['Catalog', `CWE ${line(context.version, 'version')} (${line(context.date, 'date')})`]);
  const aliases = new Set([label]);
  for (const term of elements(element(entry, 'Alternate_Terms'), 'Alternate_Term')) aliases.add(clean(textContent(element(term, 'Term'))));
  for (const dim of elements(element(entry, 'Dimensions'), 'Dimension')) if (dim.attrs.Type === 'Common-Name') aliases.add(clean(textContent(dim)));
  const children = elements(entry);
  const description = children.find((c) => ['Description', 'Summary', 'Objective'].includes(localName(c)));
  const sections = children.filter((c) => c !== description).map((c) => renderSection(c, context, path));
  const deprecated = entry.attrs.Status === 'Deprecated' ? '> This entry is deprecated. See its notes and relationships for the entries that replace it.\n\n' : '';
  const year = (context.date ?? '').slice(0, 4);
  const notice = `---\n\n© 2006–${year}, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](${SITE}/about/termsofuse.html); entry text unchanged. Source: <${SITE}/data/definitions/${id}.html>`;
  const body = assertSafeMarkdown([
    `# ${inlineMarkdown(`${label}: ${name}`, `${label} title`)}`, deprecated + (description ? renderGeneric(description, context, path) : ''), table(rows), ...sections, notice,
  ].filter(Boolean).join('\n\n'), label);
  const metadata = { id: `cwe-${id}`, title: `${label}: ${name}`, aliases: [...aliases].filter(Boolean), cwe: { id: Number(id), kind: kind.toLowerCase(), ...(entry.attrs.Abstraction ? { abstraction: entry.attrs.Abstraction } : {}), ...(entry.attrs.Status ? { status: entry.attrs.Status } : {}) } };
  return `${front(metadata)}${body}\n`;
}

export async function cweFeed(feed, { repo, output, download, context, log, spend }) {
  const robots = (await download(`${SITE}/robots.txt`, { maxBytes: 1000000, headers: { 'User-Agent': USER_AGENT } })).bytes.toString('utf8');
  if (!robotsPolicy(robots, USER_AGENT)(new URL(LATEST).pathname)) throw new Error('cwe.mitre.org robots.txt disallows the catalog download');
  const zipBytes = (await download(LATEST, { maxBytes: 100000000, headers: { 'User-Agent': USER_AGENT } })).bytes;
  spend(zipBytes.length);
  const zip = await yauzl.fromBufferPromise(zipBytes, { strictFileNames: true, validateEntrySizes: true });
  let xml; let entryName;
  try {
    for await (const entry of zip.eachEntry()) {
      if (!/^cwec_v[\d.]+\.xml$/.test(entry.fileName) || entry.uncompressedSize > 200000000) throw new Error(`Unexpected CWE archive entry ${entry.fileName}`);
      const chunks = []; for await (const chunk of await zip.openReadStreamPromise(entry)) chunks.push(chunk);
      xml = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)); entryName = entry.fileName;
    }
  } finally { zip.close(); }
  if (!xml) throw new Error('CWE archive contains no catalog');
  const root = parseXml(xml, entryName);
  if (localName(root) !== 'Weakness_Catalog' || !root.attrs.Version) throw new Error(`${entryName}: not a CWE weakness catalog`);
  const catalog = catalogContext(root, feed.path);
  // Observed CVEs link to this catalog's Vulnrichment page, else its KEV page.
  const cves = new Map(context['cisa-kev']?.cves ?? []);
  for (const [id, path] of context['cisa-vulnrichment']?.cves ?? []) cves.set(id, path);
  const url = `${SITE}/data/xml/${entryName}.zip`;
  const revision = `CWE ${catalog.version} (${catalog.date})`;
  const counts = {};
  for (const item of catalog.entries.values()) {
    const markdown = await fromSource(`CWE-${item.entry.attrs.ID}`, () => renderEntry(item, { ...catalog, cves }));
    counts[item.kind] = (counts[item.kind] ?? 0) + 1;
    output.add(item.path, markdown, { url, sourceSha256: sha256(canonical(item.entry)), transformation: 'CWE catalog XML entry rendered to Markdown; XHTML converted; example code as code blocks; references resolved; text unchanged and escaped', revision });
  }
  output.add(`${feed.path}/overview.md`, renderOverview(catalog, counts), { url, sourceSha256: sha256(`${catalog.version}:${catalog.date}:${JSON.stringify(counts)}`), transformation: 'CWE catalog version, counts, and terms notice', revision });
  output.topic(`${feed.path}/_topic.yaml`, { name: 'Common Weakness Enumeration (CWE)', description: 'MITRE\'s catalog of software and hardware weakness types, with mitigations, examples, and observed CVEs.', order: 6 }, { url: SITE, transformation: 'Folder for CWE entries', revision });
  for (const kind of Object.keys(counts)) output.topic(`${feed.path}/${KINDS[kind]}/_topic.yaml`, { name: `${kind === 'Category' ? 'Categories' : `${kind}s`}` }, { url: SITE, transformation: `Folder for CWE ${kind.toLowerCase()} entries`, revision });
  log(`CWE ${catalog.version}: ${JSON.stringify(counts)}`);
  return { evidence: { version: catalog.version, date: catalog.date, entries: counts, archive: { url: LATEST, entry: entryName, sha256: sha256(zipBytes) } }, exports: { version: catalog.version } };
}

function renderOverview(catalog, counts) {
  const year = (catalog.date ?? '').slice(0, 4);
  const rows = Object.entries(counts).map(([kind, n]) => [kind, n.toLocaleString('en-US')]);
  return `${front({ id: 'cwe-overview', title: 'Common Weakness Enumeration (CWE) overview', order: 0 })}# Common Weakness Enumeration (CWE) overview\n\nThe Common Weakness Enumeration is MITRE's community-developed list of software and hardware weakness types. This folder holds CWE ${inlineMarkdown(catalog.version, 'version')}, released ${inlineMarkdown(catalog.date, 'date')}: one page per weakness and view, with descriptions, consequences, mitigations, demonstrative examples, observed CVEs, and relationships.\n\n${table(rows, ['Entry kind', 'Entries'])}\n\n© 2006–${year}, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. CWE is used under the [CWE Terms of Use](${SITE}/about/termsofuse.html), reproduced in this catalog's LICENSES folder. MITRE grants a non-exclusive, royalty-free license to use CWE for research, development, and commercial purposes, provided copies reproduce MITRE's copyright designation and the license.\n`;
}
