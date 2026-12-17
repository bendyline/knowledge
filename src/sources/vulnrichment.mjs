import { posix } from 'node:path';
import { sha256 } from '../files.mjs';
import { fromSource, yaml } from './record-markdown.mjs';
import { cveRecordPath, relativeLink, renderCveRecord } from './cve-record.mjs';

// CISA Vulnrichment adds SSVC decisions, CVSS, CWE, and CPE data to CVE
// records. The feed selects the CVEs that an earlier KEV feed listed and
// renders each enriched record losslessly.
export async function vulnrichmentFeed(feed, { repo, output, context, log }) {
  const kev = context['cisa-kev']?.cves;
  if (feed.select === 'kev' && !kev) throw new Error(`${feed.path}: select "kev" needs a cisa-kev feed listed before it`);
  const wanted = [...kev.keys()].sort();
  const byYear = new Map();
  for (const id of wanted) byYear.set(id.slice(4, 8), [...(byYear.get(id.slice(4, 8)) ?? []), id]);
  const entries = new Map();
  for (const [year, ids] of byYear) {
    const all = await repo.listAll(year);
    if (all === undefined) continue;
    if (all) { for (const e of all) if (e.type === 'blob') entries.set(e.path, e); continue; }
    // Recent years exceed GitHub's recursive listing limit; list needed buckets.
    for (const bucket of new Set(ids.map((id) => posix.dirname(cveRecordPath(id))))) for (const e of (await repo.list(bucket)) ?? []) entries.set(e.path, e);
  }
  const found = wanted.filter((id) => entries.has(cveRecordPath(id)));
  log(`${found.length}/${wanted.length} selected CVEs have Vulnrichment records`);
  const files = await repo.readMany(found.map((id) => entries.get(cveRecordPath(id))), (done, all) => log(`fetched ${done}/${all}`));
  output.topic(`${feed.path}/_topic.yaml`, { name: 'CISA Vulnrichment', description: 'CVE records with CISA SSVC decisions, CVSS scores, weaknesses, and affected products.', order: 1 }, { url: `https://github.com/${repo.repository}`, transformation: 'Folder name and description for CISA Vulnrichment records' });
  const years = new Set();
  let equivalent = 0;
  for (const [index, id] of found.entries()) {
    const file = files[index];
    let record;
    try { record = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(file.bytes)); } catch (error) { throw new Error(`${file.path}: not UTF-8 JSON (${error.message})`, { cause: error }); }
    if (record?.dataType !== 'CVE_RECORD' || record.cveMetadata?.cveId !== id || typeof record.containers?.cna !== 'object') throw new Error(`${file.path}: not the CVE record for ${id}`);
    const path = `${feed.path}/${id.slice(4, 8)}/${id}.md`;
    years.add(id.slice(4, 8));
    const { markdown, coverage } = await fromSource(file.path, () => renderCveRecord(record, { relatedLinks: [`Also in this catalog: ${relativeLink(path, kev.get(id), `CISA KEV entry for ${id}`)}`] }));
    equivalent += coverage.equivalent;
    output.add(path, markdown, { url: file.url, sourceSha256: sha256(file.bytes), transformation: `CVE JSON 5 record rendered to Markdown; all ${coverage.values} source values emitted or shown equivalent (${coverage.equivalent} equivalences: English language tags, CWE type labels, SSVC/KEV type labels, and HTML copies of displayed text with their links kept); literal text escaped and verified; line-edge whitespace normalized` });
  }
  for (const year of years) output.topic(`${feed.path}/${year}/_topic.yaml`, { name: `CVEs from ${year}`, order: 10000 - Number(year) }, { url: `https://github.com/${repo.repository}/tree/${repo.revision}/${year}`, transformation: `Folder for ${year} CVE IDs, newest published first` });
  return { evidence: { select: feed.select, selected: wanted.length, records: found.length, equivalentValues: equivalent }, exports: { cves: new Map(found.map((id) => [id, `${feed.path}/${id.slice(4, 8)}/${id}.md`])) } };
}
