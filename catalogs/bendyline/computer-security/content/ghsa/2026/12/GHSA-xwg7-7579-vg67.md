---
id: "ghsa-xwg7-7579-vg67"
title: "GHSA-xwg7-7579-vg67: Braintrust: LiteLLM instrumentation may record provider credentials in Braintrust trace metadata"
aliases:
  - "GHSA-xwg7-7579-vg67"
  - "CVE-2026-85276"
order: 79738788
ghsa:
  id: "GHSA-xwg7-7579-vg67"
  severity: "HIGH"
  published: "2026-12-11T00:36:09Z"
  modified: "2026-12-11T00:36:10Z"
  ecosystems:
    - "PyPI"
  packages:
    - "braintrust"
  cwes:
    - "CWE-532"
---

# GHSA-xwg7-7579-vg67: Braintrust: LiteLLM instrumentation may record provider credentials in Braintrust trace metadata

| Field | Value |
| --- | --- |
| Advisory | GHSA-xwg7-7579-vg67 |
| Aliases | CVE-2026-85276 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-12-11T00:36:09Z |
| Modified | 2026-12-11T00:36:10Z |
| Reviewed by GitHub | 2026-12-11T00:36:09Z |
| Published by NVD | 2026-12-10T20:21:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | braintrust | introduced 0.2.0, fixed 0.28.0 |  |

## Details

##### Impact

An implementation bug in Braintrust-maintained LiteLLM instrumentation caused most keyword arguments passed directly to instrumented LiteLLM calls to be included in Braintrust span metadata.

This could include provider credentials and cloud secrets such as:

- `api_key`
- authorization and API-key headers
- Azure authentication tokens
- AWS access keys, secret keys, and session tokens
- Google Vertex AI credentials
- other provider-specific credential arguments

This was not the result of a supply chain attack or a compromise of the `braintrust` PyPI package, build, publishing process, LiteLLM, or Braintrust systems.

When affected traces were sent to Braintrust, these values were transmitted and stored in customer traces. Users with access to the affected Braintrust project and traces may have been able to view them.

The affected behavior was present when `wrap_litellm()` was first released in `braintrust` version `0.2.0` on July 25, 2025.

A deployment may be affected when all of the following are true:

1. It uses the `braintrust` Python package within: `>=0.2.0, <0.28.0`.
2. It instruments LiteLLM through one of the following:
   - `wrap_litellm()`, available beginning in `braintrust==0.2.0`;
   - `patch_litellm()`, available beginning in `braintrust==0.3.5`; or
   - `braintrust.auto_instrument()`, available beginning in `braintrust==0.5.2`.
3. It passes credentials directly as keyword arguments to an instrumented LiteLLM call.

For example:

```python
litellm.completion(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello"}],
    api_key="...",
)
```

Other potentially affected forms include:

```python
litellm.completion(
    model="azure/example",
    messages=[...],
    azure_ad_token="...",
)
```

```python
litellm.completion(
    model="bedrock/example",
    messages=[...],
    aws_access_key_id="...",
    aws_secret_access_key="...",
    aws_session_token="...",
)
```

```python
litellm.completion(
    model="vertex_ai/example",
    messages=[...],
    vertex_credentials="...",
)
```

Authorization values supplied through `headers` or `extra_headers` could also be recorded:

```python
litellm.completion(
    model="example",
    messages=[...],
    extra_headers={
        "Authorization": "Bearer ...",
        "x-api-key": "...",
    },
)
```

Credentials obtained by LiteLLM solely through environment variables, global LiteLLM configuration, or a cloud provider's default credential chain were not captured by this issue because they were not present in the instrumented call arguments. For example, this was not affected:

```bash
OPENAI_API_KEY="..." python app.py
```

The patched release records only an allowlist of known-safe LiteLLM request parameters. Credential fields, headers, transport configuration, and unknown provider-specific arguments are omitted from new span metadata by default.

Upgrading does not remove credential fields from traces that were previously stored.

We recommend that affected customers upgrade to a patched version and rotate API keys that may have been recorded. If need be, customers can also review and remove affected trace metadata, but rotating the secrets should ensure no further issues. Rotating potentially exposed credentials should be prioritized even if affected traces are subsequently deleted.

###### Check for affected traces

Run the following query in the Braintrust SQL sandbox for each project containing LiteLLM traces. Replace `<PROJECT_ID>` with the relevant Braintrust project ID.

The query identifies common confirmed credential fields without returning their values:

```sql
WITH candidate_spans AS (
  SELECT
    created,
    root_span_id,
    id AS span_id,
    metadata.api_key IS NOT NULL AS contains_api_key,
    metadata.authorization IS NOT NULL AS contains_authorization,
    (
      metadata.azure_ad_token IS NOT NULL
      OR metadata.aws_access_key_id IS NOT NULL
      OR metadata.aws_access_key IS NOT NULL
      OR metadata.aws_secret_access_key IS NOT NULL
      OR metadata.aws_secret_key IS NOT NULL
      OR metadata.aws_session_token IS NOT NULL
      OR metadata.vertex_credentials IS NOT NULL
      OR metadata.vertex_ai_credentials IS NOT NULL
      OR metadata.gcp_credentials IS NOT NULL
    ) AS contains_cloud_credentials,
    (
      metadata.headers IS NOT NULL
      OR metadata.extra_headers IS NOT NULL
    ) AS contains_headers
  FROM project_logs('<PROJECT_ID>', shape => 'spans')
  WHERE created >= '2025-07-25'
    AND metadata.provider = 'litellm'
)
SELECT *
FROM candidate_spans
WHERE contains_api_key
   OR contains_authorization
   OR contains_cloud_credentials
   OR contains_headers
ORDER BY created DESC
LIMIT 1000
```

A result where `contains_api_key`, `contains_authorization`, or `contains_cloud_credentials` is `true` confirms that a common credential field was stored.

`contains_headers` identifies traces requiring further review. Headers are not always sensitive, so this result alone does not confirm credential exposure. Review whether the application supplied authorization or API-key headers to the corresponding call.

Because LiteLLM supports arbitrary provider-specific keyword arguments, customers that used other credential argument names should extend the query accordingly. The absence of results does not rule out credentials passed through custom argument names.

##### Fixed Versions

The issue is fixed in `braintrust` version `0.28.0` and later.

The fix replaces broad LiteLLM argument capture with an allowlist of known-safe metadata fields. Credentials, headers, transport configuration, and unknown arguments are no longer recorded in new LiteLLM spans by default.

##### Workarounds

Braintrust strongly recommends upgrading to a patched version. If upgrading is not immediately possible, use one or more of the following workarounds.

###### Use environment-based authentication

Configure credentials through the environment or the provider's default credential chain instead of passing them directly to LiteLLM calls:

```sh
OPENAI_API_KEY="..." python app.py
```

Use the corresponding environment-based authentication mechanism for Azure, AWS, Google Cloud, or other providers.

###### Configure a masking function

`braintrust.set_masking_function()` is available beginning in `braintrust==0.2.5`.

Configure it before initializing the Braintrust logger. The following conservative example retains only the provider and model fields from LiteLLM span metadata:

```python
from typing import Any

import braintrust


SAFE_LITELLM_METADATA_KEYS = {"provider", "model"}


def masking_function(value: Any) -> Any:
    if isinstance(value, list):
        return [masking_function(item) for item in value]

    if not isinstance(value, dict):
        return value

    if value.get("provider") == "litellm":
        return {
            key: masking_function(item)
            for key, item in value.items()
            if key in SAFE_LITELLM_METADATA_KEYS
        }

    return {
        key: masking_function(item)
        for key, item in value.items()
    }


braintrust.set_masking_function(masking_function)

logger = braintrust.init_logger(
    # ...
)
```

Applications may extend `SAFE_LITELLM_METADATA_KEYS` with additional fields they have reviewed and determined are safe.

For `braintrust` versions earlier than `0.2.5`, use environment-based authentication, disable LiteLLM instrumentation, or upgrade.

###### Disable LiteLLM instrumentation

When using automatic instrumentation:

```python
braintrust.auto_instrument(litellm=False)
```

When using explicit instrumentation, do not call `wrap_litellm()` or `patch_litellm()` until the package can be upgraded. Restart processes that previously enabled instrumentation.

## References

- WEB: <https://github.com/braintrustdata/braintrust-sdk-python/security/advisories/GHSA-xwg7-7579-vg67>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85276>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-python/pull/578>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-python/commit/1f6d89cbd94daa79c89ba4bf80408b6d1444d7a5>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-python/commit/97d4988c8ccfb194a7d01d2c427e6796ed36c5e1>
- PACKAGE: <https://github.com/braintrustdata/braintrust-sdk-python>
- WEB: <https://github.com/braintrustdata/braintrust-sdk-python/releases/tag/py-sdk-v0.28.0>
