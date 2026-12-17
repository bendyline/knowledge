import { posix } from 'node:path';
import { digest, sha256 } from '../files.mjs';
import { normalizeDocument } from '../normalize.mjs';
import { inlineMarkdown } from './markdown-text.mjs';
import { assertSafeMarkdown, blockMarkup, fence, protectExtensionSyntax } from './markup-markdown.mjs';
import { compact, cweLink, fromSource, front, table } from './record-markdown.mjs';
import { localName, parseXml, textContent } from './xml.mjs';

// CodeQL's security query help: for each language, what a vulnerability
// pattern looks like in code, how to fix it, examples, and references, tagged
// with CWE IDs. Experimental queries are excluded.
export const CODEQL_LANGUAGES = [
  { key: 'javascript', name: 'JavaScript and TypeScript', root: 'javascript/ql/src/Security' },
  { key: 'python', name: 'Python', root: 'python/ql/src/Security' },
  { key: 'java', name: 'Java and Kotlin', root: 'java/ql/src/Security' },
  { key: 'go', name: 'Go', root: 'go/ql/src/Security' },
  { key: 'csharp', name: 'C#', root: 'csharp/ql/src/Security Features' },
  { key: 'cpp', name: 'C and C++', root: 'cpp/ql/src/Security' },
  { key: 'ruby', name: 'Ruby', root: 'ruby/ql/src/queries/security' },
  { key: 'rust', name: 'Rust', root: 'rust/ql/src/queries/security' },
  { key: 'swift', name: 'Swift', root: 'swift/ql/src/queries/Security' },
  { key: 'actions', name: 'GitHub Actions', root: 'actions/ql/src/Security' },
];
const FENCE_LANGUAGE = { js: 'javascript', jsx: 'javascript', mjs: 'javascript', ts: 'typescript', tsx: 'typescript', py: 'python', java: 'java', kt: 'kotlin', go: 'go', cs: 'csharp', c: 'c', h: 'c', cpp: 'cpp', cc: 'cpp', hpp: 'cpp', rb: 'ruby', erb: 'erb', rs: 'rust', swift: 'swift', yml: 'yaml', yaml: 'yaml', html: 'html', xml: 'xml', json: 'json', sh: 'shell', vue: 'vue', php: 'php' };
const SECTIONS = { overview: 'Overview', recommendation: 'Recommendation', example: 'Example', references: 'References', semmlenotes: 'Notes', implementation: 'Implementation notes' };

export function queryMetadata(text) {
  const block = /\/\*\*([\s\S]*?)\*\//.exec(text)?.[1] ?? '';
  const meta = {}; let key;
  for (const line of block.split('\n').map((l) => l.replace(/^\s*\*\s?/, '').trimEnd())) {
    const tag = /^@([\w.-]+)\s*(.*)$/.exec(line);
    if (tag) { key = tag[1]; meta[key] = tag[2].trim(); } else if (key && line.trim()) meta[key] = `${meta[key]} ${line.trim()}`.trim();
  }
  const tags = (meta.tags ?? '').split(/\s+/).filter(Boolean);
  const cwes = [...new Set(tags.map((t) => /^external\/cwe\/cwe-0*(\d+)$/i.exec(t)?.[1]).filter(Boolean).map((n) => `CWE-${n}`))];
  return { ...meta, tags, cwes };
}

// Renders a .qhelp document (with includes already expanded) to Markdown.
export function renderQueryHelp(root, { label, sample }) {
  const sections = [];
  const custom = (node) => (localName(node) === 'sample' ? sample(node) : undefined);
  const walk = (nodes) => {
    for (const node of nodes) {
      if (typeof node === 'string') { if (node.trim()) sections.push(blockMarkup([node])); continue; }
      const name = localName(node).toLowerCase();
      if (name === 'fragment' || name === 'qhelp') { walk(node.children ?? []); continue; }
      const title = name === 'section' ? node.attrs.title : SECTIONS[name];
      const body = blockMarkup(node.children ?? [], { custom, headingOffset: 2 });
      if (title) sections.push(`## ${inlineMarkdown(title, `${label} section`)}${body ? `\n\n${body}` : ''}`);
      else if (body) sections.push(body);
    }
  };
  walk(root.children ?? []);
  return assertSafeMarkdown(sections.join('\n\n'), label);
}

// Markdown help is normalized like other imported Markdown; headings stay below the page title.
async function markdownHelp(file, repo) {
  const base = `https://github.com/${repo.repository}/blob/${repo.revision}/${file.path}`;
  const { markdown } = await normalizeDocument(file.bytes, posix.basename(file.path), { images: 'omit', rewriteUrl: (url) => (/^(?:[a-z][a-z0-9+.-]*:|#)/i.test(url) ? url : new URL(url, base).href) });
  const demoted = markdown.replace(/^(#{1,5}) /gm, (m, hashes) => (hashes.length === 1 ? '## ' : m));
  return assertSafeMarkdown(protectExtensionSyntax(demoted.trim(), file.path), file.path);
}

export async function codeqlFeed(feed, { repo, output, log }) {
  const listings = new Map(); const queries = [];
  for (const language of CODEQL_LANGUAGES) {
    const listing = await repo.listAll(language.root);
    if (listing === null) throw new Error(`${language.root}: listing truncated`);
    if (!listing) { log(`${language.root} not found; skipped`); continue; }
    for (const entry of listing) if (entry.type === 'blob') listings.set(entry.path, entry);
    // Help is a .qhelp file, or (for newer languages such as GitHub Actions) a
    // Markdown file next to the query.
    for (const entry of listing) {
      if (entry.type !== 'blob' || /\/experimental\//i.test(entry.path) || entry.path.endsWith('.inc.qhelp')) continue;
      const qhelp = entry.path.endsWith('.qhelp'); const markdown = entry.path.endsWith('.md');
      if (!qhelp && !markdown) continue;
      const ql = entry.path.replace(/\.(qhelp|md)$/, '.ql');
      if (markdown && listings.has(entry.path.replace(/\.md$/, '.qhelp'))) continue;
      if (listings.has(ql)) queries.push({ language, qhelp: entry.path, ql, markdown });
    }
  }
  const files = new Map();
  const load = async (paths) => {
    const wanted = [...new Set(paths)].filter((p) => !files.has(p) && listings.has(p));
    for (const file of await repo.readMany(wanted.map((p) => listings.get(p)))) files.set(file.path, file);
  };
  await load(queries.flatMap((q) => [q.qhelp, q.ql]));
  // Expand includes and collect example files, repeating until nothing new is referenced.
  const references = (path) => {
    const doc = parseXml(files.get(path).bytes.toString('utf8'), path, { htmlEntities: true });
    const refs = [];
    const walk = (node) => { for (const c of node.children ?? []) if (typeof c !== 'string') { if (['include', 'sample'].includes(localName(c)) && c.attrs.src) refs.push(posix.normalize(posix.join(posix.dirname(path), c.attrs.src))); walk(c); } };
    walk(doc);
    return refs;
  };
  for (let pending = queries.map((q) => q.qhelp), round = 0; pending.length && round < 5; round++) {
    const next = pending.flatMap((p) => (files.has(p) && p.endsWith('.qhelp') ? references(p) : []));
    await load(next);
    pending = next.filter((p) => p.endsWith('.qhelp'));
  }
  log(`${queries.length} security queries; ${files.size} files read`);
  const used = new Set(); const languages = new Map(); let missing = 0;
  for (const query of queries.sort((a, b) => a.qhelp.localeCompare(b.qhelp))) {
    const meta = queryMetadata(files.get(query.ql).bytes.toString('utf8'));
    if (!meta.id || !meta.name) { missing++; continue; }
    const deps = new Set([query.qhelp, query.ql]);
    const expand = (path, depth = 0) => {
      if (depth > 8) throw new Error(`${path}: includes nest too deeply`);
      const doc = parseXml(files.get(path).bytes.toString('utf8'), path, { htmlEntities: true });
      const resolve = (node) => {
        node.children = (node.children ?? []).flatMap((c) => {
          if (typeof c === 'string') return [c];
          if (localName(c) === 'include' && c.attrs.src) {
            const target = posix.normalize(posix.join(posix.dirname(path), c.attrs.src));
            if (!files.has(target)) return [{ name: 'p', attrs: {}, children: [`(Included help ${c.attrs.src} is not in the source repository.)`] }];
            deps.add(target);
            return expand(target, depth + 1).children ?? [];
          }
          if (localName(c) === 'sample' && c.attrs.src) c.attrs.resolved = posix.normalize(posix.join(posix.dirname(path), c.attrs.src));
          resolve(c);
          return [c];
        });
      };
      resolve(doc);
      return doc;
    };
    const markdown = await fromSource(query.qhelp, async () => {
      const help = query.markdown ? await markdownHelp(files.get(query.qhelp), repo) : renderQueryHelp(expand(query.qhelp), { label: query.qhelp, sample: (node) => {
        if (node.attrs.resolved) {
          const file = files.get(node.attrs.resolved);
          if (!file) return `(Example file ${inlineMarkdown(node.attrs.src, 'sample')} is not in the source repository.)`;
          deps.add(node.attrs.resolved);
          return fence(file.bytes.toString('utf8'), FENCE_LANGUAGE[posix.extname(node.attrs.resolved).slice(1).toLowerCase()] ?? '');
        }
        return fence(textContent(node), node.attrs.language ?? '');
      } });
      const id = meta.id;
      const rows = [['Query', `\`${id}\``], ['Language', inlineMarkdown(query.language.name, 'language')]];
      for (const [key, label] of [['kind', 'Kind'], ['problem.severity', 'Severity'], ['security-severity', 'Security severity (CVSS-style)'], ['precision', 'Precision']]) if (meta[key]) rows.push([label, inlineMarkdown(meta[key], key)]);
      if (meta.cwes.length) rows.push(['Weaknesses', meta.cwes.map(cweLink).join(', ')]);
      const otherTags = meta.tags.filter((t) => !/^external\/cwe\//i.test(t));
      if (otherTags.length) rows.push(['Tags', otherTags.map((t) => `\`${t}\``).join(', ')]);
      const front_ = {
        id: `codeql-${id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, title: `${meta.name} (${query.language.name})`, aliases: [id, ...meta.cwes],
        codeql: compact({ id, language: query.language.key, kind: meta.kind, severity: meta['problem.severity'], securitySeverity: meta['security-severity'] ? Number(meta['security-severity']) : undefined, precision: meta.precision, cwes: meta.cwes }),
      };
      return `${front(front_)}# ${inlineMarkdown(meta.name, 'query name')}\n\n${meta.description ? `${inlineMarkdown(meta.description, 'description')}\n\n` : ''}${table(rows)}\n\n${help}\n`;
    });
    let base = (meta.id.includes('/') ? meta.id.split('/').slice(1).join('-') : meta.id).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'query';
    if (used.has(`${query.language.key}/${base}`)) base = `${base}-${sha256(query.qhelp).slice(0, 8)}`;
    used.add(`${query.language.key}/${base}`);
    languages.set(query.language.key, query.language.name);
    output.add(`${feed.path}/${query.language.key}/${base}.md`, markdown, { url: `https://github.com/${repo.repository}/blob/${repo.revision}/${query.qhelp.split('/').map(encodeURIComponent).join('/')}`, sourceSha256: digest([...deps].sort().map((p) => ({ p, sha: sha256(files.get(p).bytes) }))), transformation: 'CodeQL query help (.qhelp XML) and query metadata rendered to Markdown; includes expanded; example files inlined as code blocks; text escaped and checked' });
  }
  output.topic(`${feed.path}/_topic.yaml`, { name: 'CodeQL security query help', description: 'How common vulnerability patterns look in each language and how to fix them, from GitHub CodeQL, tagged with CWE IDs.', order: 5 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder for CodeQL security query help' });
  for (const [key, name] of languages) output.topic(`${feed.path}/${key}/_topic.yaml`, { name }, { url: `https://github.com/${repo.repository}`, transformation: `Folder for ${name} queries` });
  if (missing) log(`${missing} query help files had no query metadata and were skipped`);
  return { evidence: { queries: queries.length - missing, languages: [...languages.keys()] } };
}
