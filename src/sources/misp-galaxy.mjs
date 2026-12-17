import { posix } from 'node:path';
import { sha256 } from '../files.mjs';
import { inlineMarkdown, isMultiline } from './markdown-text.mjs';
import { RecordView, fromSource, front, ptr, table, yaml } from './record-markdown.mjs';

// MISP galaxy clusters (threat actors, tools, and similar knowledge bases).
// Each cluster value becomes a document; cluster metadata becomes an overview.
const LABELS = {
  country: 'Country', 'attribution-confidence': 'Attribution confidence', 'cfr-suspected-state-sponsor': 'Suspected state sponsor (CFR)',
  'cfr-suspected-victims': 'Suspected victims (CFR)', 'cfr-target-category': 'Target categories (CFR)', 'cfr-type-of-incident': 'Incident types (CFR)',
  'targeted-sector': 'Targeted sectors', 'suspected-victims': 'Suspected victims', since: 'Active since', motive: 'Motive', 'threat-actor-classification': 'Classification',
  capabilities: 'Capabilities', 'mode-of-operation': 'Mode of operation', victimology: 'Victimology', 'name-attribution': 'Name attributed by',
};
const label = (key) => LABELS[key] ?? key;
const slug = (text) => String(text).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'entry';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function renderClusterValue(entry, { cluster, index, path, targets }) {
  const at = ptr('/values', index);
  const record = { values: { [index]: entry } };
  const v = new RecordView(record, `${cluster}:${entry.value}`);
  const meta = entry.meta ?? {};
  const synonyms = Array.isArray(meta.synonyms) ? meta.synonyms : [];
  v.mark(ptr(at, 'value'));
  const sections = [];
  if (entry.description !== undefined) sections.push(v.block(ptr(at, 'description')));
  const rows = [];
  const lists = [];
  for (const key of Object.keys(meta)) {
    if (['synonyms', 'refs'].includes(key)) continue;
    const mat = ptr(at, 'meta', key);
    const value = meta[key];
    const name = inlineMarkdown(label(key), `${cluster} meta key`);
    const single = Array.isArray(value) && value.length === 1 ? value[0] : value;
    const scalar = single === null || typeof single !== 'object';
    if (scalar && !isMultiline(single)) rows.push([name, v.text(single === value ? mat : ptr(mat, 0))]);
    else if (scalar) lists.push(`## ${name}\n\n${v.block(single === value ? mat : ptr(mat, 0))}`);
    else if (value && typeof value === 'object' && Object.keys(value).length) lists.push(`## ${name}\n\n${v.list(mat).join('\n')}`);
    else rows.push([name, v.text(mat)]);
  }
  rows.push(['UUID', v.text(ptr(at, 'uuid'))], ['Galaxy cluster', inlineMarkdown(cluster, 'cluster')]);
  sections.push(table(rows));
  if (synonyms.length) sections.push(`## Also known as\n\n${synonyms.map((_, i) => `- ${v.text(ptr(at, 'meta', 'synonyms', i))}`).join('\n')}`);
  sections.push(...lists);
  const related = (entry.related ?? []).map((rel, i) => {
    const rat = ptr(at, 'related', i);
    const target = targets.get(rel['dest-uuid']);
    v.mark(ptr(rat, 'dest-uuid'));
    const destination = target ? `[${inlineMarkdown(target.title, 'related title')}](${posix.relative(posix.dirname(path), target.path)}) (${inlineMarkdown(rel['dest-uuid'], 'uuid')})` : `${inlineMarkdown(rel['dest-uuid'], 'uuid')} (not in this catalog)`;
    const tags = (rel.tags ?? []).map((_, t) => v.text(ptr(rat, 'tags', t)));
    return `- ${rel.type !== undefined ? `${v.text(ptr(rat, 'type'))}: ` : ''}${destination}${tags.length ? ` — ${tags.join(', ')}` : ''}`;
  });
  if (related.length) sections.push(`## Related\n\n${related.join('\n')}`);
  if (Array.isArray(meta.refs) && meta.refs.length) sections.push(`## References\n\n${meta.refs.map((_, i) => `- ${v.text(ptr(at, 'meta', 'refs', i))}`).join('\n')}`);
  sections.push(v.rest(at, 2, { title: 'Additional data' }));
  const coverage = v.verify();
  const metadata = { id: `misp-${entry.uuid.toLowerCase()}`, title: entry.value.trim(), aliases: [...new Set([entry.value.trim(), ...synonyms.filter((s) => typeof s === 'string').map((s) => s.trim())])].filter(Boolean),
    misp: { cluster, uuid: entry.uuid, ...(typeof meta.country === 'string' ? { country: meta.country } : {}) } };
  return { markdown: `${front(metadata)}# ${inlineMarkdown(entry.value, `${cluster} value`)}\n\n${sections.filter(Boolean).join('\n\n')}\n`, coverage };
}

export function renderClusterOverview(data, cluster) {
  const { values, ...header } = data;
  const v = new RecordView(header, cluster);
  const rows = [['name', 'Name'], ['type', 'Type'], ['category', 'Category'], ['source', 'Source'], ['version', 'Version'], ['uuid', 'UUID']].filter(([k]) => v.has(`/${k}`)).map(([k, name]) => [name, v.text(`/${k}`)]);
  const parts = [`# ${inlineMarkdown(data.name ?? cluster, 'cluster name')}`];
  if (v.has('/description')) parts.push(v.block('/description'));
  parts.push(`This folder has one document for each of the cluster's ${values.length.toLocaleString('en-US')} entries.`, table(rows));
  if (Array.isArray(header.authors)) parts.push(`## Authors\n\n${header.authors.map((_, i) => `- ${v.text(ptr('/authors', i))}`).join('\n')}`);
  parts.push(v.rest('', 2, { title: 'Additional data' }));
  v.verify();
  return `${front({ id: `misp-cluster-${slug(cluster)}`, title: `MISP galaxy: ${String(data.name ?? cluster).trim()}`, order: 0 })}${parts.filter(Boolean).join('\n\n')}\n`;
}

export async function mispGalaxyFeed(feed, { repo, output }) {
  output.topic(`${feed.path}/_topic.yaml`, { name: 'MISP galaxy', description: 'Threat intelligence knowledge bases from the MISP project, such as threat actors.', order: 3 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder name and description for MISP galaxy clusters' });
  const counts = {};
  for (const cluster of feed.clusters) {
    const file = await repo.read(`clusters/${cluster}.json`);
    let data;
    try { data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(file.bytes)); } catch (error) { throw new Error(`${file.path}: not UTF-8 JSON (${error.message})`, { cause: error }); }
    if (!Array.isArray(data?.values) || !data.values.length) throw new Error(`${file.path}: expected a galaxy cluster with values`);
    const used = new Set(); const targets = new Map(); const paths = [];
    data.values.forEach((entry, index) => {
      if (typeof entry?.value !== 'string' || !entry.value.trim() || !UUID.test(entry.uuid ?? '')) throw new Error(`${file.path}: value ${index} needs a name and UUID`);
      let name = slug(entry.value);
      if (used.has(name)) name = `${name}-${entry.uuid.slice(0, 8).toLowerCase()}`;
      if (used.has(name)) throw new Error(`${file.path}: duplicate entry ${entry.uuid}`);
      used.add(name);
      paths.push(`${feed.path}/${cluster}/${name}.md`);
      targets.set(entry.uuid, { path: paths[index], title: entry.value.trim() });
    });
    output.topic(`${feed.path}/${cluster}/_topic.yaml`, { name: String(data.name ?? cluster).trim(), ...(data.description ? { description: String(data.description).trim().slice(0, 500) } : {}) }, { url: file.url, transformation: 'Folder name and description from the cluster metadata' });
    output.add(`${feed.path}/${cluster}/overview.md`, renderClusterOverview(data, cluster), { url: file.url, sourceSha256: sha256(file.bytes), transformation: 'Cluster metadata rendered to Markdown; all values emitted; literal text escaped and verified' });
    for (const [index, entry] of data.values.entries()) {
      const { markdown, coverage } = await fromSource(`${file.path} value ${entry.uuid}`, () => renderClusterValue(entry, { cluster, index, path: paths[index], targets }));
      output.add(paths[index], markdown, { url: file.url, sourceSha256: sha256(JSON.stringify(entry)), transformation: `One cluster value rendered to Markdown; all ${coverage.values} source values emitted; related entries in this cluster linked locally; literal text escaped and verified; line-edge whitespace normalized; source checksum is of the value's JSON` });
    }
    counts[cluster] = { values: data.values.length, file: { path: file.path, sha256: sha256(file.bytes) } };
  }
  return { evidence: { clusters: counts } };
}
