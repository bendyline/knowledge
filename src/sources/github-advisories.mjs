import { parseMarkdown, walkMarkdownTree } from '@bendyline/squisq/markdown';
import { digest, sha256 } from '../files.mjs';
import { normalizeDocument } from '../normalize.mjs';
import { inlineMarkdown } from './markdown-text.mjs';
import { RecordView, compact, cweLink, fromSource, front, newestFirst, ptr, table, yaml } from './record-markdown.mjs';
import { relativeLink } from './cve-record.mjs';
import { protectExtensionSyntax } from './markup-markdown.mjs';

// GitHub-reviewed advisories (OSV JSON) published within a rolling window.
// `details` is Markdown by the OSV specification: it is normalized like other
// imported Markdown (images omitted) and its headings nest under this page.
const MONTH = /^advisories\/github-reviewed\/(\d{4})\/(\d{2})\/(GHSA(?:-[23456789cfghjmpqrvwx]{4}){3})\/\3\.json$/;

function months(start, end) {
  const out = [];
  for (let d = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1)); d <= end; d.setUTCMonth(d.getUTCMonth() + 1)) out.push(`${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`);
  return out;
}

export async function detailsMarkdown(text, label) {
  // Some records contain a stray NUL. Catalog Markdown may not, and CommonMark
  // readers show it as U+FFFD, so write that character instead.
  const { markdown, transformation } = await normalizeDocument(Buffer.from(text.replaceAll('\0', '\uFFFD')), 'details.md', { images: 'omit' });
  // Demote ATX headings two levels so they sit below "## Details".
  const offsets = [];
  walkMarkdownTree(parseMarkdown(markdown), (node) => {
    if (node.type === 'heading' && node.position && markdown[node.position.start.offset] === '#') offsets.push([node.position.start.offset, node.depth]);
  });
  let out = markdown;
  for (const [offset, depth] of offsets.sort((a, b) => b[0] - a[0])) out = out.slice(0, offset) + '#'.repeat(Math.min(6, depth + 2) - depth) + out.slice(offset);
  if (!out.trim()) throw new Error(`${label}: details produced no text`);
  return { markdown: protectExtensionSyntax(out.trim(), label), transformation };
}

export function advisoryPath(folder, advisory) {
  return `${folder}/${advisory.published.slice(0, 4)}/${advisory.published.slice(5, 7)}/${advisory.id}.md`;
}

export async function renderAdvisory(advisory, { kevLinks = [] } = {}) {
  const v = new RecordView(advisory, advisory.id);
  const severity = advisory.database_specific?.severity;
  const rows = [['Advisory', v.text('/id')]];
  if (advisory.aliases?.length) rows.push(['Aliases', advisory.aliases.map((_, i) => v.text(ptr('/aliases', i))).join(', ')]);
  if (severity !== undefined) rows.push(['GitHub severity', v.text('/database_specific/severity')]);
  (advisory.severity ?? []).forEach((s, i) => rows.push([s.type !== undefined ? v.text(ptr('/severity', i, 'type')) : 'Severity', s.score !== undefined ? v.text(ptr('/severity', i, 'score')) : '']));
  if (advisory.database_specific?.cwe_ids?.length) rows.push(['Weaknesses', advisory.database_specific.cwe_ids.map((_, i) => cweLink(v.text(ptr('/database_specific/cwe_ids', i)))).join(', ')]);
  for (const [at, label] of [['/published', 'Published'], ['/modified', 'Modified'], ['/withdrawn', 'Withdrawn'], ['/database_specific/github_reviewed_at', 'Reviewed by GitHub'], ['/database_specific/nvd_published_at', 'Published by NVD'], ['/database_specific/github_reviewed', 'GitHub reviewed'], ['/schema_version', 'OSV schema']]) {
    if (v.has(at)) rows.push([label, v.text(at)]);
  }
  const packages = [];
  (advisory.affected ?? []).forEach((affected, i) => {
    const at = ptr('/affected', i);
    const ecosystem = affected.package?.ecosystem !== undefined ? v.text(ptr(at, 'package', 'ecosystem')) : '';
    const name = affected.package?.name !== undefined ? v.text(ptr(at, 'package', 'name')) : '';
    const last = affected.database_specific?.last_known_affected_version_range !== undefined ? v.text(ptr(at, 'database_specific', 'last_known_affected_version_range')) : '';
    const ranges = (affected.ranges ?? []).map((range, r) => {
      const rat = ptr(at, 'ranges', r);
      const events = (range.events ?? []).flatMap((event, e) => Object.keys(event).map((kind) => `${kind} ${v.text(ptr(rat, 'events', e, kind))}`));
      let prefix = '';
      if (range.type === 'ECOSYSTEM') v.same(ptr(rat, 'type'), 'default OSV range type: versions use the ecosystem\'s own scheme');
      else if (range.type !== undefined) prefix = `${v.text(ptr(rat, 'type'))}: `;
      return prefix + events.join(', ');
    });
    const versions = (affected.versions ?? []).map((_, j) => v.text(ptr(at, 'versions', j)));
    packages.push([ecosystem, name, [...ranges, ...(versions.length ? [`versions ${versions.join(', ')}`] : [])].join('; '), last]);
  });
  const sections = [];
  if (kevLinks.length) sections.push(`## Known exploitation\n\n${kevLinks.join('\n\n')}`);
  if (packages.length) sections.push(`## Affected packages\n\nRanges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".\n\n${table(packages, ['Ecosystem', 'Package', 'Affected ranges', 'Last known affected'])}`);
  if (advisory.details !== undefined && advisory.details.trim()) {
    const details = await detailsMarkdown(advisory.details, `${advisory.id} details`);
    v.mark('/details');
    sections.push(`## Details\n\n${details.markdown}`);
  }
  const references = (advisory.references ?? []).map((ref, i) => `- ${[ref.type !== undefined ? v.text(ptr('/references', i, 'type')) : '', ref.url !== undefined ? v.text(ptr('/references', i, 'url')) : ''].filter(Boolean).join(': ')}`);
  if (references.length) sections.push(`## References\n\n${references.join('\n')}`);
  const credits = (advisory.credits ?? []).map((credit, i) => `- ${[credit.type !== undefined ? v.text(ptr('/credits', i, 'type')) : '', credit.name !== undefined ? v.text(ptr('/credits', i, 'name')) : ''].filter(Boolean).join(': ')}`);
  if (credits.length) sections.push(`## Credits\n\n${credits.join('\n')}`);
  if (advisory.summary !== undefined) v.mark('/summary');
  sections.push(v.rest('', 2, { title: 'Additional data' }));
  const coverage = v.verify();
  const heading = `${advisory.id}: ${advisory.summary?.trim() || 'Security advisory'}`;
  const metadata = {
    id: `ghsa-${advisory.id.slice(5).toLowerCase()}`, title: heading, aliases: [advisory.id, ...(advisory.aliases ?? [])], order: newestFirst(advisory.published),
    ghsa: compact({ id: advisory.id, severity, published: advisory.published, modified: advisory.modified, withdrawn: advisory.withdrawn,
      ecosystems: [...new Set((advisory.affected ?? []).map((a) => a.package?.ecosystem).filter(Boolean))], packages: [...new Set((advisory.affected ?? []).map((a) => a.package?.name).filter(Boolean))].slice(0, 50), cwes: advisory.database_specific?.cwe_ids }),
  };
  const withdrawn = advisory.withdrawn ? `> This advisory was withdrawn on ${inlineMarkdown(advisory.withdrawn, `${advisory.id} withdrawn`)}. It is kept for reference and should not be treated as a current vulnerability.\n\n` : '';
  return { markdown: `${front(metadata)}# ${inlineMarkdown(heading, `${advisory.id} summary`)}\n\n${withdrawn}${table(rows)}\n\n${sections.filter(Boolean).join('\n\n')}\n`, coverage };
}

// Every reviewed advisory, or only the months the window touches. Years are
// listed recursively; a year too large for one listing is listed by month.
async function reviewedAdvisories(repo, cutoff, now, all) {
  const entries = [];
  const keep = (listing) => { for (const entry of listing ?? []) if (entry.type === 'blob' && MONTH.test(entry.path)) entries.push(entry); };
  if (!all) {
    for (const month of months(cutoff, now)) {
      const listing = await repo.listAll(`advisories/github-reviewed/${month}`);
      if (listing === null) throw new Error(`advisories/github-reviewed/${month}: listing truncated`);
      keep(listing);
    }
    return entries;
  }
  for (const year of ((await repo.list('advisories/github-reviewed')) ?? []).filter((e) => e.type === 'tree' && /\/\d{4}$/.test(e.path))) {
    const listing = await repo.listAll(year.path);
    if (listing) { keep(listing); continue; }
    for (const month of ((await repo.list(year.path)) ?? []).filter((e) => e.type === 'tree')) {
      const monthly = await repo.listAll(month.path);
      if (monthly === null) throw new Error(`${month.path}: listing truncated`);
      keep(monthly);
    }
  }
  return entries;
}

export async function advisoriesFeed(feed, { repo, output, context, now, log }) {
  const cutoff = new Date(now.getTime() - feed.days * 86400000);
  const candidates = await reviewedAdvisories(repo, cutoff, now, feed.packagePages);
  log(`${candidates.length} reviewed advisories ${feed.packagePages ? 'in total' : `published since ${cutoff.toISOString().slice(0, 7)}`}`);
  const files = await repo.readMany(candidates, (done, all) => log(`fetched ${done}/${all}`));
  const kev = context['cisa-kev']?.cves;
  const severities = new Set(feed.severities);
  const folders = new Set(); let selected = 0;
  const advisories = [];
  output.topic(`${feed.path}/_topic.yaml`, { name: 'GitHub security advisories', description: `GitHub-reviewed advisories for open source packages: full pages for those published in the last ${feed.days} days${feed.severities.length ? ` (${feed.severities.join(', ').toLowerCase()} severity)` : ''}${feed.packagePages ? ', and a page per package listing every reviewed advisory' : ''}.`, order: 2 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder name and description for GitHub-reviewed advisories' });
  for (const file of files) {
    let advisory;
    try { advisory = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(file.bytes)); } catch (error) { throw new Error(`${file.path}: not UTF-8 JSON (${error.message})`, { cause: error }); }
    const [, year, month, id] = MONTH.exec(file.path);
    if (advisory?.id !== id || typeof advisory.published !== 'string' || advisory.published.slice(0, 7) !== `${year}-${month}`) throw new Error(`${file.path}: advisory ID or publication month disagrees with its path`);
    const inWindow = new Date(advisory.published) >= cutoff && (!severities.size || severities.has(advisory.database_specific?.severity));
    const path = advisoryPath(feed.path, advisory);
    advisories.push({ advisory, path: inWindow ? path : undefined });
    if (!inWindow) continue;
    const kevLinks = (advisory.aliases ?? []).filter((alias) => kev?.has(alias)).map((alias) => `${alias} is in the CISA Known Exploited Vulnerabilities catalog: ${relativeLink(path, kev.get(alias), 'KEV entry')}`);
    const { markdown, coverage } = await fromSource(file.path, () => renderAdvisory(advisory, { kevLinks }));
    output.add(path, markdown, { url: file.url, sourceSha256: sha256(file.bytes), transformation: `OSV advisory rendered to Markdown; all ${coverage.values} source values emitted; details Markdown normalized with images omitted and headings demoted two levels; other text literal, escaped, and verified` });
    folders.add(`${year}/${month}`);
    selected++;
  }
  const packages = feed.packagePages ? packagePages(advisories, { folder: `${feed.path}/packages`, repo, output, kev }) : 0;
  for (const year of new Set([...folders].map((f) => f.slice(0, 4)))) {
    output.topic(`${feed.path}/${year}/_topic.yaml`, { name: `Published in ${year}`, order: 10000 - Number(year) }, { url: `https://github.com/${repo.repository}/tree/${repo.revision}/advisories/github-reviewed/${year}`, transformation: `Folder for advisories published in ${year}` });
  }
  for (const folder of folders) {
    const [year, month] = folder.split('/');
    output.topic(`${feed.path}/${folder}/_topic.yaml`, { name: `${year}-${month}`, order: 100 - Number(month) }, { url: `https://github.com/${repo.repository}/tree/${repo.revision}/advisories/github-reviewed/${folder}`, transformation: `Folder for advisories published in ${year}-${month}, newest first` });
  }
  log(`${selected} advisories selected${feed.packagePages ? `; ${packages} package pages from ${advisories.length} advisories` : ''}`);
  return { evidence: { days: feed.days, severities: feed.severities, advisories: selected, ...(feed.packagePages ? { reviewed: advisories.length, packages } : {}) } };
}

// One page per (ecosystem, package): every reviewed advisory that affects it,
// newest first. The page title is the package name, so a keyword lookup for a
// library lands on its security history; full records are one link away.
const ECOSYSTEM_SLUG = (ecosystem) => ecosystem.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/;
const PURL_TYPE = { npm: 'npm', PyPI: 'pypi', Maven: 'maven', Go: 'golang', NuGet: 'nuget', RubyGems: 'gem', 'crates.io': 'cargo', Packagist: 'composer', Pub: 'pub', Hex: 'hex', SwiftURL: 'swift', 'GitHub Actions': 'github', Erlang: 'hex' };
function purl(ecosystem, name) {
  const type = PURL_TYPE[ecosystem];
  if (!type) return undefined;
  if (type === 'maven' && name.includes(':')) return `pkg:maven/${name.split(':').map(encodeURIComponent).join('/')}`;
  return `pkg:${type}/${name.split('/').map((p) => encodeURIComponent(p).replace('%40', '@')).join('/')}`;
}
function shortNames(ecosystem, name) {
  if (ecosystem === 'Maven' && name.includes(':')) return [name.split(':').pop()];
  if (['Go', 'Packagist', 'GitHub Actions', 'SwiftURL'].includes(ecosystem)) {
    const parts = name.split('/').filter((p) => !/^v\d+$/.test(p));
    return parts.length > 1 ? [parts.at(-1)] : [];
  }
  return [];
}
const severityRank = { CRITICAL: 0, HIGH: 1, MODERATE: 2, LOW: 3 };

function packagePages(entries, { folder, repo, output, kev }) {
  const packages = new Map();
  for (const { advisory, path } of entries) {
    for (const affected of advisory.affected ?? []) {
      const { ecosystem, name } = affected.package ?? {};
      if (typeof ecosystem !== 'string' || typeof name !== 'string' || !ecosystem.trim() || !name.trim()) continue;
      const key = `${ecosystem}\u0000${name}`;
      if (!packages.has(key)) packages.set(key, { ecosystem, name, rows: [] });
      const ranges = (affected.ranges ?? []).map((range) => (range.events ?? []).flatMap((event) => Object.entries(event).map(([kind, version]) => `${kind} ${version}`)).join(', ')).filter(Boolean);
      if (affected.versions?.length) ranges.push(`versions ${affected.versions.join(', ')}`);
      const fixed = [...new Set((affected.ranges ?? []).flatMap((range) => (range.events ?? []).map((e) => e.fixed).filter(Boolean)))];
      packages.get(key).rows.push({
        id: advisory.id, path, severity: advisory.database_specific?.severity ?? '', summary: advisory.summary ?? '', published: advisory.published, withdrawn: advisory.withdrawn,
        cves: (advisory.aliases ?? []).filter((a) => /^CVE-\d{4}-\d+$/.test(a)), ranges: ranges.join('; '), fixed: fixed.join(', '), last: affected.database_specific?.last_known_affected_version_range ?? '',
      });
    }
  }
  const used = new Set(); const ecosystems = new Map();
  for (const pkg of [...packages.values()].sort((a, b) => `${a.ecosystem}/${a.name}`.localeCompare(`${b.ecosystem}/${b.name}`))) {
    const eco = ECOSYSTEM_SLUG(pkg.ecosystem) || 'other';
    let base = pkg.name.toLowerCase().replace(/^@/, '').replace(/[^a-z0-9._-]+/g, '-').replace(/[.-]+$/, '').replace(/^[.-]+/, '').slice(0, 100) || 'package';
    if (RESERVED.test(base.split('.')[0])) base = `pkg-${base}`;
    let slug = base;
    if (used.has(`${eco}/${slug}`)) slug = `${base}-${sha256(pkg.name).slice(0, 8)}`;
    used.add(`${eco}/${slug}`);
    const path = `${folder}/${eco}/${slug}.md`;
    ecosystems.set(eco, { name: pkg.ecosystem, count: (ecosystems.get(eco)?.count ?? 0) + 1 });
    output.add(path, renderPackagePage(pkg, { path, eco, slug, kev }), { url: `https://github.com/${repo.repository}/tree/${repo.revision}/advisories/github-reviewed`, sourceSha256: digest(pkg.rows.map((r) => ({ ...r, path: r.path ?? null }))), transformation: 'Advisory index for one package built from the GitHub-reviewed advisories that affect it: ID, CVE aliases, severity, summary, affected ranges, fixed versions, and publication date; text escaped and verified' });
  }
  output.topic(`${folder}/_topic.yaml`, { name: 'Advisories by package', description: 'One page per package with every GitHub-reviewed advisory that affects it.', order: 0 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder for package advisory pages' });
  for (const [eco, { name, count }] of ecosystems) output.topic(`${folder}/${eco}/_topic.yaml`, { name, description: `${count.toLocaleString('en-US')} packages` }, { url: `https://github.com/${repo.repository}`, transformation: `Folder for ${name} package advisory pages` });
  return packages.size;
}

export function renderPackagePage(pkg, { path, eco, slug, kev }) {
  const rows = [...pkg.rows].sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id));
  const counts = {};
  for (const row of rows) counts[row.severity || 'UNKNOWN'] = (counts[row.severity || 'UNKNOWN'] ?? 0) + 1;
  const breakdown = Object.entries(counts).sort(([a], [b]) => (severityRank[a] ?? 9) - (severityRank[b] ?? 9)).map(([s, n]) => `${n} ${s.toLowerCase()}`).join(', ');
  const name = inlineMarkdown(pkg.name, `${pkg.ecosystem} package`);
  const ecosystem = inlineMarkdown(pkg.ecosystem, 'ecosystem');
  const cell = (text, label) => (String(text).trim() ? inlineMarkdown(String(text).replace(/\s+/g, ' '), label) : '');
  const link = (row) => (row.path ? relativeLink(path, row.path, row.id) : `[${row.id}](https://github.com/advisories/${row.id})`);
  const exploited = (row) => row.cves.filter((cve) => kev?.has(cve)).map((cve) => ` (known exploited: ${relativeLink(path, kev.get(cve), cve)})`).join('');
  const table = [
    '| Advisory | Severity | Summary | Affected versions | Fixed in | Published |', '| --- | --- | --- | --- | --- | --- |',
    ...rows.map((row) => `| ${link(row)}${row.cves.length ? ` (${row.cves.join(', ')})` : ''}${exploited(row)}${row.withdrawn ? ' (withdrawn)' : ''} | ${cell(row.severity, 'severity')} | ${cell(row.summary, `${row.id} summary`)} | ${cell(row.ranges || row.last, `${row.id} ranges`)} | ${cell(row.fixed, `${row.id} fixed`)} | ${row.published.slice(0, 10)} |`),
  ].join('\n');
  const osv = `https://osv.dev/list?ecosystem=${encodeURIComponent(pkg.ecosystem)}&q=${encodeURIComponent(pkg.name)}`;
  const identifier = purl(pkg.ecosystem, pkg.name);
  const metadata = {
    id: `ghsa-package-${eco}-${slug}`, title: pkg.name, aliases: [...new Set([`${pkg.ecosystem}/${pkg.name}`, `${pkg.name} (${pkg.ecosystem})`, ...(identifier ? [identifier] : []), ...shortNames(pkg.ecosystem, pkg.name)])],
    ghsaPackage: { ecosystem: pkg.ecosystem, name: pkg.name, advisories: rows.length, ...Object.fromEntries(Object.entries(counts).map(([s, n]) => [s.toLowerCase(), n])), latest: rows[0].published.slice(0, 10) },
  };
  return `${front(metadata)}# ${name}\n\nSecurity advisories reviewed by GitHub for the ${ecosystem} package ${name}: ${rows.length} ${rows.length === 1 ? 'advisory' : 'advisories'} (${breakdown}), most recently published ${rows[0].published.slice(0, 10)}. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <${osv}>.\n\n${table}\n`;
}
