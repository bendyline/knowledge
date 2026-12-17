import yauzl from 'yauzl';
import { sha256 } from '../files.mjs';
import { codeSpan, inlineMarkdown } from './markdown-text.mjs';
import { RecordView, compact, front, fromSource, newestFirst, ptr, table } from './record-markdown.mjs';
import { detailsMarkdown } from './github-advisories.mjs';

// OpenSSF's malicious-packages dataset (OSV JSON). The npm folder lists more
// packages than GitHub's tree API returns, so the commit-pinned archive is read
// and records published within a rolling window are kept. Each record becomes
// a page titled by package name, so a dependency lookup finds the warning.
const RECORD = /^[^/]+\/osv\/malicious\/([^/]+)\/(.+)\/(MAL-\d{4}-\d+)\.json$/;
const PURL_TYPE = { npm: 'npm', pypi: 'pypi', rubygems: 'gem', 'crates.io': 'cargo', go: 'golang', maven: 'maven', nuget: 'nuget', packagist: 'composer' };

export async function readMaliciousRecords(path, cutoff, { maxRecordBytes = 5000000 } = {}) {
  const zip = await yauzl.openPromise(path, { strictFileNames: false, validateEntrySizes: true });
  const records = []; let scanned = 0;
  try {
    for await (const entry of zip.eachEntry()) {
      const match = RECORD.exec(entry.fileName);
      if (!match) continue;
      scanned++;
      if (entry.uncompressedSize > maxRecordBytes) throw new Error(`${entry.fileName}: record exceeds ${maxRecordBytes} bytes`);
      const chunks = [];
      for await (const chunk of await zip.openReadStreamPromise(entry)) chunks.push(chunk);
      const bytes = Buffer.concat(chunks);
      let record;
      try { record = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); } catch (error) { throw new Error(`${entry.fileName}: not UTF-8 JSON (${error.message})`, { cause: error }); }
      if (record?.id !== match[3]) throw new Error(`${entry.fileName}: record ID disagrees with its path`);
      const published = Date.parse(record.published ?? record.modified ?? '');
      if (!Number.isFinite(published)) throw new Error(`${entry.fileName}: missing publication time`);
      if (published < cutoff.getTime()) continue;
      records.push({ record, bytes, path: entry.fileName.slice(entry.fileName.indexOf('/') + 1), folder: match[1] });
    }
  } finally { zip.close(); }
  return { records, scanned };
}

export async function renderMalicious(record) {
  const v = new RecordView(record, record.id);
  const affected = record.affected ?? [];
  const names = [...new Set(affected.map((a) => a.package?.name).filter(Boolean))];
  const ecosystems = [...new Set(affected.map((a) => a.package?.ecosystem).filter(Boolean))];
  const rows = [['Record', v.text('/id')]];
  affected.forEach((a, i) => {
    const at = ptr('/affected', i);
    if (a.package?.name !== undefined) rows.push(['Package', v.text(ptr(at, 'package', 'name'))]);
    if (a.package?.ecosystem !== undefined) rows.push(['Ecosystem', v.text(ptr(at, 'package', 'ecosystem'))]);
    if (a.package?.purl !== undefined) rows.push(['Package URL', v.text(ptr(at, 'package', 'purl'))]);
    (a.ranges ?? []).forEach((range, r) => {
      const rat = ptr(at, 'ranges', r);
      const events = (range.events ?? []).flatMap((event, e) => Object.keys(event).map((kind) => `${kind} ${v.text(ptr(rat, 'events', e, kind))}`));
      rows.push([range.type !== undefined ? `Affected (${v.text(ptr(rat, 'type'))})` : 'Affected', events.join(', ') || 'all versions']);
    });
    if (a.versions?.length) rows.push(['Affected versions', a.versions.map((_, j) => v.text(ptr(at, 'versions', j))).join(', ')]);
    (a.database_specific?.cwes ?? []).forEach((cwe, c) => {
      const cat = ptr(at, 'database_specific', 'cwes', c);
      rows.push(['Weakness', [cwe.cweId !== undefined ? v.text(ptr(cat, 'cweId')) : '', cwe.name !== undefined ? v.text(ptr(cat, 'name')) : ''].filter(Boolean).join(': ')]);
      if (cwe.description !== undefined) v.same(ptr(cat, 'description'), 'standard CWE description implied by the CWE ID and name');
    });
  });
  if (record.aliases?.length) rows.push(['Aliases', record.aliases.map((_, i) => v.text(ptr('/aliases', i))).join(', ')]);
  for (const [at, label] of [['/published', 'Published'], ['/modified', 'Modified'], ['/withdrawn', 'Withdrawn'], ['/schema_version', 'OSV schema']]) if (v.has(at)) rows.push([label, v.text(at)]);
  const sections = [];
  if (record.details?.trim()) { sections.push(`## Details\n\n${(await detailsMarkdown(record.details, `${record.id} details`)).markdown}`); v.mark('/details'); }
  // Indicators of compromise are often live payload URLs: keep them as inline
  // code (searchable, copyable) rather than clickable links.
  const iocs = [];
  const iocRoot = record.database_specific?.iocs;
  if (iocRoot && typeof iocRoot === 'object' && !Array.isArray(iocRoot)) {
    for (const [kind, values] of Object.entries(iocRoot)) {
      if (!Array.isArray(values) || !values.every((x) => typeof x === 'string' && x.trim() && !/[\r\n`]/.test(x))) continue;
      v.mark(ptr('/database_specific/iocs', kind));
      iocs.push(`- ${inlineMarkdown(kind, 'indicator kind')}: ${values.map((x) => codeSpan(x.trim())).join(', ')}`);
    }
  }
  if (iocs.length) sections.push(`## Indicators of compromise\n\nShown as code, not links: these can point at live malicious content.\n\n${iocs.join('\n')}`);
  const references = (record.references ?? []).map((ref, i) => `- ${[ref.type !== undefined ? v.text(ptr('/references', i, 'type')) : '', ref.url !== undefined ? v.text(ptr('/references', i, 'url')) : ''].filter(Boolean).join(': ')}`);
  if (references.length) sections.push(`## References\n\n${references.join('\n')}`);
  if (record.summary !== undefined) v.mark('/summary');
  sections.push(v.rest('', 2, { title: 'Additional data' }));
  const coverage = v.verify();
  const label = `${names.join(', ') || record.id} (${ecosystems.join(', ') || 'unknown ecosystem'})`;
  const purls = affected.map((a) => a.package?.purl ?? (PURL_TYPE[String(a.package?.ecosystem).toLowerCase()] && a.package?.name ? `pkg:${PURL_TYPE[String(a.package.ecosystem).toLowerCase()]}/${a.package.name}` : undefined)).filter(Boolean);
  const metadata = {
    id: `mal-${record.id.slice(4).toLowerCase()}`, title: `Malicious package: ${label}`,
    aliases: [...new Set([...names, ...affected.map((a) => (a.package?.ecosystem && a.package?.name ? `${a.package.ecosystem}/${a.package.name}` : undefined)).filter(Boolean), ...purls, record.id, ...(record.aliases ?? [])])],
    order: newestFirst(record.published ?? record.modified), malicious: compact({ id: record.id, ecosystems, packages: names, published: record.published }),
  };
  const warning = `${record.withdrawn ? `> This record was withdrawn on ${inlineMarkdown(record.withdrawn, 'withdrawn')}.\n\n` : ''}OpenSSF's malicious-packages dataset reports this package as malicious${record.summary ? `: ${inlineMarkdown(record.summary, `${record.id} summary`)}` : ''}. Do not install it. If it was installed, treat the machine and any credentials it could reach as compromised.`;
  return { markdown: `${front(metadata)}# ${inlineMarkdown(`Malicious package: ${label}`, `${record.id} title`)}\n\n${warning}\n\n${table(rows)}\n\n${sections.filter(Boolean).join('\n\n')}\n`, coverage };
}

export async function maliciousPackagesFeed(feed, { repo, output, now, log, spend }) {
  const cutoff = new Date(now.getTime() - feed.days * 86400000);
  const archive = await repo.archive(feed.maxArchiveBytes);
  const { records, scanned } = await readMaliciousRecords(archive.path, cutoff);
  log(`${records.length} of ${scanned} records published since ${cutoff.toISOString().slice(0, 10)}`);
  const folders = new Map();
  for (const { record, bytes, path, folder } of records.sort((a, b) => a.record.id.localeCompare(b.record.id, 'en', { numeric: true }))) {
    spend(bytes.length);
    const eco = folder.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'other';
    folders.set(eco, folder);
    const { markdown, coverage } = await fromSource(path, () => renderMalicious(record));
    output.add(`${feed.path}/${eco}/${record.id}.md`, markdown, { url: `https://github.com/${repo.repository}/blob/${repo.revision}/${path.split('/').map(encodeURIComponent).join('/')}`, sourceSha256: sha256(bytes), transformation: `OSV malicious-package record rendered to Markdown from the commit-pinned repository archive; all ${coverage.values} source values emitted or shown equivalent; details Markdown normalized` });
  }
  output.topic(`${feed.path}/_topic.yaml`, { name: 'Malicious packages', description: `Open source packages reported as malicious by OpenSSF in the last ${feed.days} days. For a complete check of a specific package, query OSV.`, order: 4 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder for malicious-package records' });
  for (const [eco, folder] of folders) output.topic(`${feed.path}/${eco}/_topic.yaml`, { name: folder }, { url: `https://github.com/${repo.repository}`, transformation: `Folder for ${folder} malicious-package records` });
  return { evidence: { days: feed.days, records: records.length } };
}
