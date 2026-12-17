---
id: "ghsa-h8xp-g5cq-35xw"
title: "GHSA-h8xp-g5cq-35xw: Braintrust: Claude Agent SDK instrumentation may record API keys in Braintrust trace metadata"
aliases:
  - "GHSA-h8xp-g5cq-35xw"
  - "CVE-2026-85273"
order: 79738788
ghsa:
  id: "GHSA-h8xp-g5cq-35xw"
  severity: "HIGH"
  published: "2026-12-11T00:35:49Z"
  modified: "2026-12-11T00:35:49Z"
  ecosystems:
    - "npm"
  packages:
    - "braintrust"
  cwes:
    - "CWE-532"
---

# GHSA-h8xp-g5cq-35xw: Braintrust: Claude Agent SDK instrumentation may record API keys in Braintrust trace metadata

| Field | Value |
| --- | --- |
| Advisory | GHSA-h8xp-g5cq-35xw |
| Aliases | CVE-2026-85273 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-12-11T00:35:49Z |
| Modified | 2026-12-11T00:35:49Z |
| Reviewed by GitHub | 2026-12-11T00:35:49Z |
| Published by NVD | 2026-12-10T20:21:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | braintrust | introduced 0.4.0, fixed 3.23.1 |  |

## Details

##### Impact

An implementation bug in Braintrust-maintained Claude Agent SDK instrumentation caused API keys passed directly through `query({ options: { apiKey } })` to be included in Braintrust span metadata. This was not the result of a supply chain attack or a compromise of the npm package, build, or publishing process.

The affected API keys were transmitted to Braintrust and stored in customer traces, where users with access to the affected project may have been able to view them.

The affected behavior was present when `wrapClaudeAgentSDK()` was first released in `braintrust` version `0.4.0` on October 2, 2025 to npm.

A deployment is affected when all of the following are true:

1. It uses the `braintrust` JavaScript SDK within: `>=0.4.0, <3.23.1`.
2. It instruments the Anthropic Claude Agent SDK through either:
   - `wrapClaudeAgentSDK()`, available beginning in `braintrust@0.4.0`; or
   - Braintrust auto-instrumentation through a bundler plugin or Node.js import hook, available beginning in `braintrust@3.2.0`.
3. It passes an API key directly to the Claude Agent SDK when calling `query`:

   ```ts
   claudeAgentSDK.query({
     options: {
       apiKey: "...",
     },
   });
   ```

Note: `apiKey` is not a documented Claude Agent SDK `query()` option, but can still be passed in as an as a part of the options object.

API keys supplied through `process.env.ANTHROPIC_API_KEY` were not captured by this issue. Values supplied through `options.env`, such as the following, were also not captured because the `env` option was not included in span metadata:

```ts
claudeAgentSDK.query({
  options: {
    env: {
      ...process.env,
      ANTHROPIC_API_KEY: "...",
    },
  },
});
```

The patched release prevents `apiKey` from being recorded in new traces. Upgrading does not remove these fields from traces that were previously stored.

Braintrust recommends that affected customers upgrade to a patched version and rotate API keys that may have been recorded. If need be, customers can also review and remove affected trace metadata, but rotating the secrets should ensure no further issues. Rotating potentially exposed credentials should be prioritized even if affected traces are subsequently deleted.

###### Check for affected traces

Run the following in the Braintrust SQL sandbox for each project. It identifies affected traces without returning API key values. Replace `<PROJECT_ID>` with the ID of the Braintrust project containing your Claude Agent SDK traces.

```sql
SELECT
  created,
  root_span_id,
  id AS span_id,
  metadata.apiKey IS NOT NULL AS contains_api_key,
FROM project_logs('<PROJECT_ID>', shape => 'spans')
WHERE created >= '2025-10-02'
  AND span_attributes.name = 'Claude Agent'
  AND metadata.apiKey IS NOT NULL
ORDER BY created DESC
LIMIT 1000
```

A result where `contains_api_key` is `true` confirms that an API key was stored.

##### Fixed Versions

The issue is fixed in `braintrust` version `3.23.1` and later.

The fix excludes credential-related Claude Agent SDK options from span metadata.

##### Workaround

Braintrust strongly recommends upgrading to a patched version. If upgrading is not immediately possible, use one of the following workarounds.

###### Configure a masking function

Configure the masking function before initializing the Braintrust logger:

```ts
import { initLogger, setMaskingFunction } from "braintrust";

setMaskingFunction((value) => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }

  const masked = { ...(value as Record<string, unknown>) };
  delete masked.apiKey;
  return masked;
});

initLogger({
  // ...
});
```

This prevents the top-level `apiKey` field from being sent in logged inputs, outputs, or metadata.

###### Supply the key through the process environment

```sh
ANTHROPIC_API_KEY="..." node app.js
```

The Claude Agent SDK reads `ANTHROPIC_API_KEY` without requiring it to be passed through `options.apiKey`.

###### Supply the key through `options.env`

```ts
claudeAgentSDK.query({
  options: {
    env: {
      ...process.env,
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    },
  },
});
```

Alternatively, disable Claude Agent SDK instrumentation until the package can be upgraded.

## References

- WEB: <https://github.com/braintrustdata/braintrust-sdk-javascript/security/advisories/GHSA-h8xp-g5cq-35xw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85273>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-javascript/pull/2240>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-javascript/commit/6e7aef5b4b4c6cf84ce51a4d8b947eda306a26b5>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-javascript/commit/c5413bff4bb55fed8a7e665954922290576b6848>
- PACKAGE: <https://github.com/braintrustdata/braintrust-sdk-javascript>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-javascript/releases/tag/braintrust@3.23.1>
