import { githubApi, request } from '../http.mjs';
import { portablePath, sha256 } from '../files.mjs';
import { licenseFor } from '../catalogs.mjs';
import { feedTermsEvidence, securityLegal } from '../licensing.mjs';
import { feedPolicy, SECURITY_NORMALIZER } from '../security-policy.mjs';
import { pinnedRepository } from './pinned-github.mjs';
import { yaml } from './record-markdown.mjs';
import { kevFeed } from './kev.mjs';
import { vulnrichmentFeed } from './vulnrichment.mjs';
import { advisoriesFeed } from './github-advisories.mjs';
import { mispGalaxyFeed } from './misp-galaxy.mjs';
import { endoflifeFeed } from './endoflife.mjs';
import { codeqlFeed } from './codeql.mjs';
import { markdownFeed } from './markdown-feed.mjs';
import { maliciousPackagesFeed } from './malicious-packages.mjs';
import { cweFeed } from './cwe.mjs';

const RENDERERS = {
  'cisa-kev': kevFeed, 'cisa-vulnrichment': vulnrichmentFeed, 'github-advisories': advisoriesFeed, 'misp-galaxy': mispGalaxyFeed, 'endoflife-date': endoflifeFeed,
  'codeql-query-help': codeqlFeed, 'github-markdown': markdownFeed, 'ossf-malicious-packages': maliciousPackagesFeed, 'mitre-cwe': cweFeed,
};

// Feeds run in manifest order. A feed may use what earlier feeds export (for
// example, Vulnrichment selects the CVEs that the KEV feed listed).
export async function securitySnapshot(catalog, { api = githubApi, download = request, now = new Date() } = {}) {
  const m = catalog.manifest;
  let total = 0;
  const spend = (bytes) => { total += bytes; if (total > m.sync.maxTotalBytes) throw new Error('Security sources exceed the catalog byte budget'); };
  const files = []; const sources = []; const upstream = new Map(); const revisions = []; const context = {}; const seen = new Set();
  for (const feed of m.source.feeds) {
    const known = feedPolicy(feed);
    const repo = await pinnedRepository(catalog, feed.repository, feed.ref, { api, download, spend });
    const terms = await repo.read(known.terms.path);
    feedTermsEvidence(m, feed, terms.bytes);
    upstream.set(feed.path, terms.bytes);
    const license = m.licensing.licenses.find((l) => l.id === feed.license);
    const output = {
      // `revision` overrides the repository commit for data published elsewhere (CWE's catalog version).
      add(path, markdown, { url, sourceSha256, transformation, revision = repo.revision }) {
        portablePath(path);
        if (!path.startsWith(`${feed.path}/`)) throw new Error(`${path}: ${feed.type} output must stay inside ${feed.path}/`);
        if (seen.has(path.toLowerCase())) throw new Error(`${path}: written twice`);
        seen.add(path.toLowerCase());
        if (licenseFor(m, path).id !== feed.license) throw new Error(`${path}: license rules must assign ${feed.path}/ to ${feed.license}`);
        const bytes = Buffer.from(markdown);
        spend(bytes.length);
        files.push({ path, bytes, provenance: { path, sha256: sha256(bytes), sourceSha256, sourceUrl: url, sourceRevision: revision,
          license: license.id, attribution: license.attribution, transformation: `security-feed ${feed.type}=${known.renderer}; ${transformation}` } });
      },
      // Folder metadata is generated from the values it shows, so its checksum
      // covers only those values and does not change with every feed update.
      topic(path, data, { url, transformation }) {
        const text = yaml(data);
        this.add(path, text, { url, sourceSha256: sha256(text), transformation });
      },
    };
    const log = (message) => console.error(`[Security] ${feed.path}: ${message}`);
    let result;
    try { result = await RENDERERS[feed.type](feed, { repo, output, context, now, log, catalog, download, spend }); } catch (error) { throw new Error(`${feed.path} (${feed.repository}): ${error.message}`, { cause: error }); }
    context[feed.type] = result.exports ?? {};
    // Commit IDs stay out of the rights evidence so unchanged feeds do not churn it.
    sources.push({ path: feed.path, type: feed.type, repository: feed.repository, ref: feed.ref, license: feed.license, renderer: known.renderer,
      licenseFile: { path: known.terms.path, sha256: sha256(terms.bytes) }, ...result.evidence });
    revisions.push(`${feed.path}=${feed.repository}@${repo.revision}`);
  }
  const selection = { schemaVersion: 1, normalizer: SECURITY_NORMALIZER, feeds: sources };
  return { files, legal: securityLegal(m, selection, upstream), revision: revisions.join(' '), stableProvenance: true };
}
