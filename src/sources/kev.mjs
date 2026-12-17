import { z } from 'zod';
import { canonical, sha256 } from '../files.mjs';
import { inlineMarkdown } from './markdown-text.mjs';
import { cweLink, front, newestFirst, table } from './record-markdown.mjs';

export const KEV_FEED_PATH = 'known_exploited_vulnerabilities.json';
const CATALOG_URL = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog';
const text = z.string().refine((v) => v.trim() && !/[\0-\x08\x0b\x0c\x0e-\x1f]/.test(v), 'Expected non-empty single-line text');
const date = z.iso.date();
// Unknown fields fail the sync instead of disappearing from the catalog.
export const KevEntry = z.object({
  cveID: z.string().regex(/^CVE-\d{4}-\d{4,19}$/),
  vendorProject: text, product: text, vulnerabilityName: text, dateAdded: date,
  shortDescription: text, requiredAction: text, dueDate: date,
  knownRansomwareCampaignUse: z.enum(['Known', 'Unknown']).optional(),
  forensicTriage: z.enum(['Yes', 'No']).optional(),
  notes: z.string().optional(),
  cwes: z.array(z.string().regex(/^CWE-\d+$/)).optional(),
}).strict();
export const KevFeed = z.object({
  title: z.string().min(1), catalogVersion: z.string().min(1),
  dateReleased: z.string().refine((v) => Number.isFinite(Date.parse(v)), 'Invalid release time'),
  count: z.number().int().positive(), vulnerabilities: z.array(KevEntry).min(1),
}).strict();

export function parseKevFeed(bytes) {
  let data;
  try { data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); } catch (error) { throw new Error(`KEV feed is not UTF-8 JSON: ${error.message}`, { cause: error }); }
  const parsed = KevFeed.safeParse(data);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new Error(`KEV feed format changed at ${issue.path.join('.') || 'root'}: ${issue.message}; update the KEV renderer before importing`);
  }
  const feed = parsed.data;
  if (feed.count !== feed.vulnerabilities.length) throw new Error(`KEV feed count ${feed.count} disagrees with ${feed.vulnerabilities.length} entries`);
  if (new Set(feed.vulnerabilities.map((v) => v.cveID)).size !== feed.vulnerabilities.length) throw new Error('KEV feed repeats a CVE ID');
  return feed;
}

export const kevEntryPath = (folder, entry) => `${folder}/${entry.dateAdded.slice(0, 4)}/${entry.cveID}.md`;
const noteParts = (notes) => (notes ?? '').split(/\s+;\s+|^\s*;\s+|\s+;\s*$/).map((part) => part.trim()).filter(Boolean);

export function renderKevEntry(entry) {
  const label = entry.cveID;
  const t = (value, field) => inlineMarkdown(value, `${label} ${field}`);
  const title = `${entry.cveID}: ${entry.vulnerabilityName.trim()}`;
  const rows = [
    ['CVE', entry.cveID],
    ['Vendor or project', t(entry.vendorProject, 'vendorProject')],
    ['Product', t(entry.product, 'product')],
    ['Date added to KEV', entry.dateAdded],
    ['Remediation due date (U.S. federal agencies)', entry.dueDate],
    ...(entry.knownRansomwareCampaignUse ? [['Known ransomware campaign use', entry.knownRansomwareCampaignUse]] : []),
    ...(entry.forensicTriage ? [['Forensic triage required', entry.forensicTriage]] : []),
    ...(entry.cwes?.length ? [['Weaknesses', entry.cwes.map(cweLink).join(', ')]] : []),
  ];
  const notes = noteParts(entry.notes);
  const metadata = {
    id: `kev-${entry.cveID.toLowerCase()}`, title, aliases: [entry.cveID], order: newestFirst(entry.dateAdded),
    kev: Object.fromEntries(Object.entries({ cveID: entry.cveID, vendorProject: entry.vendorProject.trim(), product: entry.product.trim(), dateAdded: entry.dateAdded, dueDate: entry.dueDate,
      knownRansomwareCampaignUse: entry.knownRansomwareCampaignUse, forensicTriage: entry.forensicTriage, cwes: entry.cwes?.length ? entry.cwes : undefined }).filter(([, v]) => v !== undefined)),
  };
  return front(metadata) + [
    `# ${t(title, 'vulnerabilityName')}`,
    t(entry.shortDescription, 'shortDescription'),
    `CISA lists this vulnerability in its Known Exploited Vulnerabilities (KEV) catalog, which includes vulnerabilities with reliable evidence of active exploitation. It was added on ${entry.dateAdded}.`,
    table(rows),
    '## Required action',
    t(entry.requiredAction, 'requiredAction'),
    ...(notes.length ? ['## Notes and references', notes.map((part, i) => `- ${t(part, `notes[${i}]`)}`).join('\n')] : []),
    '## Related records',
    `- CVE record: <https://www.cve.org/CVERecord?id=${entry.cveID}>`,
  ].join('\n\n') + '\n';
}

export function renderKevOverview(feed, folder, { recent = 25, vendors = 15 } = {}) {
  const entries = feed.vulnerabilities;
  const byYear = new Map();
  for (const v of entries) {
    const year = v.dateAdded.slice(0, 4);
    const row = byYear.get(year) ?? { total: 0, ransomware: 0 };
    row.total++; if (v.knownRansomwareCampaignUse === 'Known') row.ransomware++;
    byYear.set(year, row);
  }
  const vendorCounts = new Map();
  for (const v of entries) vendorCounts.set(v.vendorProject.trim(), (vendorCounts.get(v.vendorProject.trim()) ?? 0) + 1);
  const latest = [...entries].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.cveID.localeCompare(a.cveID, 'en', { numeric: true })).slice(0, recent);
  const link = (v) => `[${v.cveID}](${kevEntryPath('.', v).slice(2)}): ${inlineMarkdown(v.vulnerabilityName, `${v.cveID} vulnerabilityName`)} (added ${v.dateAdded})`;
  const ransomware = entries.filter((v) => v.knownRansomwareCampaignUse === 'Known').length;
  return front({ id: 'kev-overview', title: 'CISA Known Exploited Vulnerabilities catalog overview', order: 0 }) + [
    '# CISA Known Exploited Vulnerabilities catalog overview',
    'The Cybersecurity and Infrastructure Security Agency (CISA) maintains the Known Exploited Vulnerabilities (KEV) catalog. It lists vulnerabilities that have a CVE ID, reliable evidence of active exploitation, and clear remediation guidance. U.S. federal civilian executive branch agencies must remediate listed vulnerabilities by their due dates, and CISA urges every organization to prioritize them.',
    `This snapshot is KEV catalog version ${inlineMarkdown(feed.catalogVersion, 'catalogVersion')}, released ${inlineMarkdown(feed.dateReleased, 'dateReleased')}. It lists ${entries.length.toLocaleString('en-US')} vulnerabilities, ${ransomware.toLocaleString('en-US')} of them with known use in ransomware campaigns. Each vulnerability has its own document, filed by the year CISA added it.`,
    '## Vulnerabilities added by year',
    ['| Year added | Vulnerabilities | Known ransomware use |', '| --- | --- | --- |', ...[...byYear].sort(([a], [b]) => b.localeCompare(a)).map(([year, row]) => `| ${year} | ${row.total} | ${row.ransomware} |`)].join('\n'),
    '## Latest additions',
    latest.map((v) => `- ${link(v)}`).join('\n'),
    '## Most frequently listed vendors and projects',
    ['| Vendor or project | Vulnerabilities |', '| --- | --- |', ...[...vendorCounts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, vendors).map(([name, count]) => `| ${inlineMarkdown(name, 'vendorProject')} | ${count} |`)].join('\n'),
    '## Source',
    `- KEV catalog: <${CATALOG_URL}>\n- Data: <https://github.com/cisagov/kev-data>`,
  ].join('\n\n') + '\n';
}

/** Fetch the pinned KEV feed and render it into documents under the feed's folder. */
export async function kevFeed(feed, { repo, output }) {
  const source = await repo.read(KEV_FEED_PATH);
  const data = parseKevFeed(source.bytes);
  const add = (path, markdown, sourceBytes, transformation) => output.add(path, markdown, { url: source.url, sourceSha256: sha256(sourceBytes), transformation });
  add(`${feed.path}/overview.md`, renderKevOverview(data, feed.path), source.bytes, 'KEV catalog metadata and per-year, ransomware, and vendor counts rendered as a Markdown overview with links to the latest additions');
  output.topic(`${feed.path}/_topic.yaml`, { name: 'CISA Known Exploited Vulnerabilities', description: 'Vulnerabilities with reliable evidence of active exploitation, from the CISA KEV catalog.', order: 0 }, { url: source.url, transformation: 'Folder name and description for the KEV catalog' });
  for (const year of [...new Set(data.vulnerabilities.map((v) => v.dateAdded.slice(0, 4)))]) {
    output.topic(`${feed.path}/${year}/_topic.yaml`, { name: `Added in ${year}`, order: 10000 - Number(year) }, { url: source.url, transformation: `Folder for KEV entries added in ${year}, newest first` });
  }
  const cves = new Map();
  for (const entry of data.vulnerabilities) {
    // Each document changes only when its own entry changes, not with each feed release.
    add(kevEntryPath(feed.path, entry), renderKevEntry(entry), Buffer.from(canonical(entry)), 'One KEV entry rendered as Markdown from its JSON fields; literal text escaped and verified; surrounding whitespace trimmed; CVE and CWE reference links added; source checksum is of the entry\'s canonical JSON');
    cves.set(entry.cveID, kevEntryPath(feed.path, entry));
  }
  return {
    evidence: { catalogVersion: data.catalogVersion, dateReleased: data.dateReleased, entries: data.vulnerabilities.length, file: { path: KEV_FEED_PATH, sha256: sha256(source.bytes), bytes: source.bytes.length } },
    exports: { cves },
  };
}
