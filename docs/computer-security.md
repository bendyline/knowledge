# Computer security catalog

`bendyline/computer-security` assembles current computer security knowledge
from open public data into one searchable catalog, aimed at people and agents
defending codebases and systems. It uses the `security` source type: a list of
feeds, each rendering into its own top-level folder with its own license
record, rights evidence, and provenance. No language model writes catalog text.

```sh
GH_TOKEN=... npm run sync -- --catalog bendyline/computer-security
GH_TOKEN=... npm run sync -- --catalog bendyline/computer-security --apply
npm run build -- --catalog bendyline/computer-security --version 2026.12.5
npm run verify -- --catalog bendyline/computer-security --version 2026.12.5 --semantic
```

Set `GH_TOKEN` for local syncs: listing the Vulnrichment, advisory, and CodeQL
trees takes more GitHub API requests than the unauthenticated hourly limit
allows. The first sync reads every reviewed advisory (about 38,600 files);
later syncs reuse the blob cache and download only changed files.

## How agents find things

Gezk searches document titles, summaries, and aliases (an exact title match
ranks first), chunk text, and embeddings. The catalog is shaped for the
lookups an agent makes while working on code:

| Lookup | Lands on |
| --- | --- |
| A package name (`lodash`, `log4j-core`, `pkg:npm/lodash`) | `ghsa/packages/<ecosystem>/<name>.md`: every reviewed advisory for that package, with fixed versions; and `malicious/` if it was recently reported as malicious |
| A CVE ID | Its KEV entry and Vulnrichment record (SSVC, CVSS, affected versions) |
| A weakness (`CWE-79`, `XSS`, `SQL injection`) | The CWE entry, plus CodeQL query help in each language tagged with it |
| A technology (`Node.js`, `Django`, `Docker`, `GitHub Actions`) | OWASP cheat sheets, CodeQL help for that language, endoflife.date support dates |
| A practice (evaluating a dependency, hardening compilers, AI code assistants) | OpenSSF guides |
| LLM application risks (prompt injection, excessive agency) | The OWASP Top 10 for LLM Applications |
| A threat actor or alias (`APT28`, `Fancy Bear`) | MISP galaxy threat actors |

Exact, current answers for a specific version belong to live services rather
than a daily archive: OSV (`https://api.osv.dev/v1/query` with an ecosystem,
package, and version) covers advisories and malicious packages, and deps.dev
covers dependency graphs and OpenSSF Scorecard. Package pages link to OSV for
this.

## Storage

The catalog uses Git storage, so the nightly sync proposes changes like other
checked-in catalogs. The feeds follow moving branches and two windows depend
on the sync date, so a later download cannot reproduce an accepted snapshot;
the checked-in Markdown is the reproducible build input, as for the Wikipedia
news catalog. Builds therefore need no network access or token. The nightly
workflow caches downloaded files by Git blob hash between runs.

Provenance is commit-pinned per file, and a file keeps its record while its
output and source checksum are unchanged: that commit still produces the same
bytes. Folder metadata is checksummed by the values it shows. A sync diff
therefore lists only files that actually changed, each with one provenance
line. On 2026-12-13, one day of upstream changes to the first five feeds
touched 28 documents and 28 provenance lines (4,930 lines before this rule).

Move to `contentStorage: workspace` if the catalog grows by another order of
magnitude, for example with the full CVE List. Check in the pins instead of
the content (each feed's commit and each window's cutoff) so preparation
rebuilds the exact snapshot, and give the build job a `GH_TOKEN`.

## Feeds

| Folder | Feed type | Source | License |
| --- | --- | --- | --- |
| `kev/` | `cisa-kev` | [cisagov/kev-data](https://github.com/cisagov/kev-data) | CC0-1.0 behind a pinned CISA statement |
| `vulnrichment/` | `cisa-vulnrichment` | [cisagov/vulnrichment](https://github.com/cisagov/vulnrichment) | CC0-1.0 |
| `ghsa/` | `github-advisories` | [github/advisory-database](https://github.com/github/advisory-database) | CC-BY-4.0 |
| `malicious/` | `ossf-malicious-packages` | [ossf/malicious-packages](https://github.com/ossf/malicious-packages) | Apache-2.0 |
| `codeql/` | `codeql-query-help` | [github/codeql](https://github.com/github/codeql) | MIT |
| `cwe/` | `mitre-cwe` | [cwe.mitre.org](https://cwe.mitre.org/data/xml/), terms from [CWE-CAPEC](https://github.com/CWE-CAPEC/CWE-Content-Development-Repository) | CWE Terms of Use (notice and attribution) |
| `owasp-cheat-sheets/` | `github-markdown` | [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | CC-BY-SA-4.0 (reviewed Markdown rendering) |
| `owasp-llm-top-10/` | `github-markdown` | [OWASP Top 10 for LLM Applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | CC-BY-SA-4.0, declared by name and pinned |
| `openssf-guides/` | `github-markdown` | [ossf/wg-best-practices-os-developers](https://github.com/ossf/wg-best-practices-os-developers) | CC-BY-4.0 (documentation) |
| `misp/` | `misp-galaxy` | [MISP/misp-galaxy](https://github.com/MISP/misp-galaxy) | CC0-1.0 option of a dual license, pinned |
| `eol/` | `endoflife-date` | [endoflife-date/endoflife.date](https://github.com/endoflife-date/endoflife.date) | MIT |

## Rendering

**Structured records (JSON, YAML).** `src/sources/record-markdown.mjs`
provides `RecordView`. A renderer reads values by JSON pointer (`text`,
`block`, `list`), which records each value as written. After laying out the
fields a reader needs, it calls `rest()`, which lists every value not yet
written under "Additional data" with its original key, and `verify()`, which
fails the sync if any scalar or empty container of the source record was not
written. `same(pointer, reason)` declares a value equivalent to text already
shown; it is used narrowly (English language tags, type labels implied by an
identifier, HTML copies of displayed text, identical repeated entries). KEV is
the exception: its flat, fixed schema is validated strictly instead.

**XML (CWE, CodeQL query help).** `src/sources/xml.mjs` is a small strict
parser: it rejects DTD internal subsets and never resolves external entities;
HTML named entities are decoded only for formats whose DTD declares them.
`src/sources/markup-markdown.mjs` renders XHTML-like markup (paragraphs,
lists, links, emphasis, code, tables) with all text escaped. The CWE renderer
lays out known structures and renders every other element by name, so schema
additions (CWE 5.0 added `Technical_Nuance` and `Dimensions`) appear without
code changes.

**Markdown (OWASP, OpenSSF, CodeQL's Markdown help, advisory details).**
Normalized like other imported Markdown, then `protectExtensionSyntax` escapes
exactly the delimiters that Squisq would read as a text directive or math
(`iam:PassRole`, prices), re-parsing to confirm none remain.

**Literal text.** `src/sources/markdown-text.mjs` escapes text so it cannot
become Markdown, HTML, or Squisq syntax, and parses each field back to prove
it. URLs become explicit autolinks; identifier-like tokens (CPEs, purls)
become inline code.

## Feed notes

- **KEV.** Reads `known_exploited_vulnerabilities.json` from `develop`. Entry
  documents change only when their own entry changes.
- **Vulnrichment.** `select: "kev"` joins the KEV feed listed before it.
  Years too large for GitHub's recursive listing are listed by the 1,000-ID
  buckets that hold selected CVEs. Records that repeat identical entries or
  CPE lists are shown once with the repeat count.
- **GitHub advisories.** `days` and `severities` choose the advisories that
  get full pages. With `packagePages`, every reviewed advisory is read and
  each affected package gets a page titled by its name, with its purl,
  `ecosystem/name`, and (for Maven, Go, Packagist, and Actions) its short
  name as aliases.
- **Malicious packages.** The npm folder exceeds the trees API limit, so the
  feed reads the commit-pinned repository archive (about 360 MB; only the
  current commit's archive is kept) and keeps records published within
  `days`. Indicators of compromise are shown as inline code, not links.
- **CodeQL query help.** Security queries in ten languages, excluding
  experimental ones. `.qhelp` includes are expanded and example files inlined;
  GitHub Actions help is Markdown. Pages are named by query ID.
- **CWE.** Downloads `cwec_latest.xml.zip` after checking robots.txt. Observed
  CVEs link to Vulnrichment or KEV pages in the catalog. Every page ends with
  MITRE's copyright designation and a link to the terms.
- **Markdown guidance.** The `github-markdown` feed type accepts only the
  repositories whose terms the policy records. `root`, `include`, and
  `exclude` select documents; `name`, `description`, and `order` describe the
  folder.
- **MISP galaxy.** `clusters` names the clusters. MITRE-, Tidal-, and
  Sigma-derived clusters are rejected by the schema. `ransomware` is not
  configured: it includes leak-site addresses and full ransom-note texts.
- **endoflife.date.** Booleans become Yes/No; changelog link placeholders are
  filled as on the site, while Liquid expressions are shown as written.

Files are read from one pinned commit per repository, checked against Git
blob hashes (archive entries excepted), and cached by blob hash under
`.work/source-cache/git-blob/`.

## Antivirus alerts

Advisories quote working exploits. Antivirus software compares content, not
file types, so it can take an advisory's JSON or Markdown for malware. On
2026-12-18 Microsoft Defender reported 15 of about 43,000 cached files, some of
them, such as GHSA-88xg-v53p-fpvf, as a PHP backdoor. They are text, and nothing
here runs them. The cache is compressed for this reason, and a cached file that was
removed is downloaded again. Do not exclude the folder from scanning.

The published Markdown and the built archive had no such alerts, so the
catalog keeps code samples as they are: agents need the exact text. An archive
is no protection in itself, since a `.gezk` stores its passages as plain text.
Signatures change, so scan a release on Windows before packing it into an app:

```powershell
& "$env:ProgramFiles\Windows Defender\MpCmdRun.exe" -Scan -ScanType 3 -DisableRemediation -File <folder>
```

## The smaller edition

`bendyline/security-reference` holds only the feeds that change slowly: CWE, the
OWASP cheat sheets and LLM Top 10, the OpenSSF guides and CodeQL's query help.
It is for apps that carry a reference with them, such as Linie, and is about
75 MB. The rest goes stale within days. Its text is generated from the same
sources by the same code, so it uses workspace storage and adds nothing to Git:

```sh
GH_TOKEN=... npm run prepare-content -- --catalog bendyline/security-reference
npm run build -- --catalog bendyline/security-reference --version 2026.12.2
npm run verify -- --catalog bendyline/security-reference --version 2026.12.2 --semantic
```

Linie takes an update only if it is signed, so build a release for it with
`--sign-key`. A change to a feed's manifest entry here belongs there too.

## Adding a feed

1. Add the feed type, or a repository to an existing type, in
   `SECURITY_FEEDS` (`src/security-policy.mjs`) with its license file and any
   pinned statement. A license outside the standard set needs a reviewed
   entry in `policy/license-references.json` (see CONTENT-LICENSES.md).
2. Add its manifest schema to `securityFeed` in `src/schema.mjs`.
3. Write a renderer under `src/sources/` and register it in
   `src/sources/security.mjs`. Use `RecordView` for records,
   `markup-markdown.mjs` for markup, and `protectExtensionSyntax` for imported
   Markdown. Earlier feeds' `exports` are available in `context`.
4. Add a license record, a `rules` entry for the folder, and the feed to the
   manifest. Cover the renderer in `test/security-feeds.test.mjs`.

A feed's terms are checked before any of its content is fetched. Each
document comes from exactly one feed; related records in different feeds link
to each other and share aliases rather than being merged.

## Further candidates

| Source | Content | Status |
| --- | --- | --- |
| MISP galaxy `tool`, `rmm-tool` | Attacker tools, abused remote-management tools | ✅ CC0 option; add to `clusters` |
| [canonical/ubuntu-security-notices](https://github.com/canonical/ubuntu-security-notices) | Ubuntu notices (`osv/` only; the repository is about 40 GB) | ✅ CC-BY-SA-4.0 |
| [OWASP/ASVS](https://github.com/OWASP/ASVS) | Verification requirements for code review | ✅ CC-BY-SA-4.0 |
| [CVEProject/cvelistV5](https://github.com/CVEProject/cvelistV5) | Every CVE record (the CVE renderer handles the format) | ⚠️ CVE Terms of Use; size calls for workspace storage |
| MITRE CAPEC, ATT&CK | Attack patterns, adversary techniques | ⚠️ MITRE notice terms, similar to CWE's; assess each |
| MISP galaxy `ransomware` | Ransomware families, extensions, notes | ⚠️ needs an editorial decision on leak-site links and ransom notes |
| [SigmaHQ/sigma](https://github.com/SigmaHQ/sigma), [semgrep-rules](https://github.com/semgrep/semgrep-rules) | Detection and code-scanning rules | ❌ Detection Rule License; Semgrep Rules License |

Reference only: Cloudflare Radar (CC BY-NC), RIPE Atlas and RIPEstat,
RouteViews, CAIDA, IODA, OONI, PeeringDB, Shadowserver, SANS ISC, abuse.ch,
Spamhaus, OpenPhish, vendor status pages, and IETF RFCs. These have
noncommercial or usage-agreement terms, or are indicator and telemetry streams
that go stale within hours.
