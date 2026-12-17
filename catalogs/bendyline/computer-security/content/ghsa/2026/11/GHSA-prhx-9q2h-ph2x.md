---
id: "ghsa-prhx-9q2h-ph2x"
title: "GHSA-prhx-9q2h-ph2x: Paymenter: Unauthenticated arbitrary method invocation in Livewire components"
aliases:
  - "GHSA-prhx-9q2h-ph2x"
  - "CVE-2026-103026"
order: 79738879
ghsa:
  id: "GHSA-prhx-9q2h-ph2x"
  severity: "HIGH"
  published: "2026-11-20T14:56:03Z"
  modified: "2026-11-20T14:56:03Z"
  ecosystems:
    - "Packagist"
  packages:
    - "paymenter/paymenter"
  cwes:
    - "CWE-470"
    - "CWE-749"
    - "CWE-915"
---

# GHSA-prhx-9q2h-ph2x: Paymenter: Unauthenticated arbitrary method invocation in Livewire components

| Field | Value |
| --- | --- |
| Advisory | GHSA-prhx-9q2h-ph2x |
| Aliases | CVE-2026-103026 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-470](https://cwe.mitre.org/data/definitions/470.html), [CWE-749](https://cwe.mitre.org/data/definitions/749.html), [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-11-20T14:56:03Z |
| Modified | 2026-11-20T14:56:03Z |
| Reviewed by GitHub | 2026-11-20T14:56:03Z |
| Published by NVD | 2026-11-19T19:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | paymenter/paymenter | introduced 0, fixed 1.5.7 | \<= 1.5.6 |

## Details

##### Summary

A Livewire function allowed attackers to call any public function, allowing attackers to call any public method on the component. Because an attacker can call any function, they can also overwrite locked data.

##### Technical Details

`app/Livewire/Traits/HasConfirmation.php` exposed a public Livewire action that dispatches to any method that exists on the component:

```php
public function executeConfirmedAction($action, $parameters = [])
{
    if (method_exists($this, $action)) {
        return $this->{$action}(...$parameters);
    }
    throw new \Exception("Method {$action} does not exist");
}
```

The trait is applied on the base component, `app/Livewire/Component.php` (`use Disabled, HasConfirmation, HasNotifications;`), so it is present on all 36 client-facing components. 
`executeConfirmedAction` is itself invocable, and because it only checks `method_exists` it re-admits the whole inherited framework API. The most important is `InteractsWithProperties::fill()`, which uses data_set() and therefore writes any public property, including properties marked `#[Locked]`, and supports dotted paths that reach into hydrated Eloquent models.
This was a piece of dead code and has been removed

##### Impact
An unauthenticated attacker could invoke arbitrary public methods exposed by any client-facing Livewire component through the `executeConfirmedAction` action.

Depending on the properties and methods exposed by an individual component, this could allow an attacker to bypass intended authorization and data-integrity protections and modify server-side state that was intended to be immutable or protected from client-side manipulation.

## References

- WEB: <https://github.com/Paymenter/Paymenter/security/advisories/GHSA-prhx-9q2h-ph2x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103026>
- WEB: <https://github.com/Paymenter/Paymenter/commit/e0c04af1707a65d8fb91879883aa7eae3292cedc>
- PACKAGE: <https://github.com/Paymenter/Paymenter>
- WEB: <https://github.com/Paymenter/Paymenter/releases/tag/v1.5.7>
