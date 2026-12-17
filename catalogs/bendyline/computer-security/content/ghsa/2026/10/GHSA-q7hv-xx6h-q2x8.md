---
id: "ghsa-q7hv-xx6h-q2x8"
title: "GHSA-q7hv-xx6h-q2x8: External Secrets Operator: label enforcement bypass in webhook generator enables secret exfiltration"
aliases:
  - "GHSA-q7hv-xx6h-q2x8"
  - "CVE-2026-26287"
order: 79738993
ghsa:
  id: "GHSA-q7hv-xx6h-q2x8"
  severity: "HIGH"
  published: "2026-10-06T15:29:25Z"
  modified: "2026-10-06T15:29:25Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/external-secrets/external-secrets"
  cwes:
    - "CWE-696"
---

# GHSA-q7hv-xx6h-q2x8: External Secrets Operator: label enforcement bypass in webhook generator enables secret exfiltration

| Field | Value |
| --- | --- |
| Advisory | GHSA-q7hv-xx6h-q2x8 |
| Aliases | CVE-2026-26287 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-696](https://cwe.mitre.org/data/definitions/696.html) |
| Published | 2026-10-06T15:29:25Z |
| Modified | 2026-10-06T15:29:25Z |
| Reviewed by GitHub | 2026-10-06T15:29:25Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/external-secrets/external-secrets | introduced 0.10.0, fixed 1.3.2 |  |

## Details

#### Summary
A bug in the `webhook` generator initialization order incorrectly cleared the label-enforcement flag (`EnforceLabels`) after it was set, resulting in the provider-side check for `external-secrets.io/type=webhook` being skipped (and the operation to succeed while it should have failed with `secret does not contain needed label 'external-secrets.io/type: webhook'. Update secret label to use it with webhook`.

#### Impact
A user with the permission to create webhook generator can set the webhook generator to a victim' secret (which was not previously labelled for webhook's use), and exfiltrate it to a malicious URL.

#### Mitigations
Until you upgrade, you can reduce risk by:
- disabling webhook generators if not needed (or denying `generators.external-secrets.io/v1alpha1` `Webhook` via an admission policy);
- restricting RBAC: limit who can create generators of kind `Webhook`;
- enforcing an admission policy (OPA Gatekeeper / Kyverno) requiring referenced secrets to be labeled `external-secrets.io/type=webhook`;
- restricting egress from external-secrets controller pods to an allowlist (kubernetes `NetworkPolicy` / service mesh egress policy).

#### References
- PR #5901 (fix: webhook initialization order)

## References

- WEB: <https://github.com/external-secrets/external-secrets/security/advisories/GHSA-q7hv-xx6h-q2x8>
- WEB: <https://github.com/external-secrets/external-secrets/pull/5901>
- WEB: <https://github.com/external-secrets/external-secrets/commit/25aa09275861e3ed6fc5d2a1a60b9ac3df4a93ba>
- PACKAGE: <https://github.com/external-secrets/external-secrets>
- WEB: <https://github.com/external-secrets/external-secrets/releases/tag/v1.3.2>
