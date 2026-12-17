---
id: "ghsa-cc7c-9jff-58wj"
title: "GHSA-cc7c-9jff-58wj: djust: Client mass-assignment of arbitrary view attributes via the default dj-model update_model handler"
aliases:
  - "GHSA-cc7c-9jff-58wj"
  - "CVE-2026-61598"
order: 79739083
ghsa:
  id: "GHSA-cc7c-9jff-58wj"
  severity: "HIGH"
  published: "2026-09-16T13:55:48Z"
  modified: "2026-09-16T13:55:48Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-915"
---

# GHSA-cc7c-9jff-58wj: djust: Client mass-assignment of arbitrary view attributes via the default dj-model update_model handler

| Field | Value |
| --- | --- |
| Advisory | GHSA-cc7c-9jff-58wj |
| Aliases | CVE-2026-61598 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-09-16T13:55:48Z |
| Modified | 2026-09-16T13:55:48Z |
| Reviewed by GitHub | 2026-09-16T13:55:48Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | djust | introduced 0, fixed 1.0.7 |  |

## Details

##### Impact
`djust.mixins.model_binding.ModelBindingMixin` provides a default `update_model` event handler and is part of the **LiveView base MRO**, so every LiveView exposes it. It `setattr`s a view attribute whose **name is client-supplied** (`field`), gated only by: reject `_`-prefixed names; reject a **14-entry denylist** of framework internals (`FORBIDDEN_MODEL_FIELDS`); optional `allowed_model_fields` which **defaults to None = allow all**; and `hasattr` existence.

Result: a client can set **any public, existing view attribute — not just the fields actually bound with `dj-model=` in the rendered template**. The denylist covers framework plumbing but nothing about developer business/authz state, and the allowlist is opt-in (off by default). A developer who binds one `dj-model="search"` input and also keeps `self.account_id` / `self.is_admin` / `self.total_price` as view state does not realize a client can set ALL of them via `{type:event, event:"update_model", params:{field, value}}` over the WebSocket. Type coercion matches the target attribute's type (so `"true"` -> bool True), aiding the attacker.

**Severity High** for apps that hold authorization/ownership/business state in public view attributes (the normal djust pattern) -> state tampering / IDOR / authz-flag manipulation; Low otherwise. Default-on across every LiveView. For a public (no-login) view an anonymous client can mass-assign; for an authenticated view a logged-in user can tamper their own session's view state (the IDOR/authz vector when downstream handlers act on it without re-authorizing).

Reproduced: a view with `account_id/is_admin/total_price` (none bound with dj-model) had all three set via `update_model` calls.

##### Patches
Restrict the default handler to fields actually exposed via `dj-model=`: have the template renderer record the bound-field set per render and reject any `field` outside it (preferred, secure + zero-config); or make `allowed_model_fields` fail-closed (required). Keep `FORBIDDEN_MODEL_FIELDS` only as defense-in-depth. Add a regression that a non-`dj-model` public attribute (e.g. `is_admin`) is rejected while a bound field still updates.

##### Workarounds
Set `allowed_model_fields` explicitly on every view using dj-model (or subclassing LiveView) to the minimal list of bindable fields; do not keep authorization/ownership state in public view attributes that share the view with dj-model bindings.

##### References
Reproducer + finding writeup retained privately by the maintainer.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-cc7c-9jff-58wj>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
