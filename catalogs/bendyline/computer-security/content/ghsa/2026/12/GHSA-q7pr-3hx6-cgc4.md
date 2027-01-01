---
id: "ghsa-q7pr-3hx6-cgc4"
title: "GHSA-q7pr-3hx6-cgc4: SmallVec: Safe Cow::Owned conversion leaves SmallVec owning freed memory"
aliases:
  - "GHSA-q7pr-3hx6-cgc4"
  - "CVE-2026-161201"
order: 79738770
ghsa:
  id: "GHSA-q7pr-3hx6-cgc4"
  severity: "HIGH"
  published: "2026-12-29T17:56:59Z"
  modified: "2026-12-29T17:57:00Z"
  ecosystems:
    - "crates.io"
  packages:
    - "smallvec"
  cwes:
    - "CWE-415"
    - "CWE-416"
---

# GHSA-q7pr-3hx6-cgc4: SmallVec: Safe Cow:\:Owned conversion leaves SmallVec owning freed memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-q7pr-3hx6-cgc4 |
| Aliases | CVE-2026-161201 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-415](https://cwe.mitre.org/data/definitions/415.html), [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-29T17:56:59Z |
| Modified | 2026-12-29T17:57:00Z |
| Reviewed by GitHub | 2026-12-29T17:56:59Z |
| Published by NVD | 2026-12-28T19:18:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | smallvec | introduced 2.0.0-beta.5, fixed 2.0.0-rc.1; versions 2.0.0-beta.5 |  |

## Details

#### Details

`From<Cow<'_, [Item]>> for SmallVec<Item, INLINE, Global>` adopts the pointer, length, and capacity of the `Cow::Owned` Vec, then returns. It does not stop that Vec from being dropped. The Vec frees the allocation and drops its elements before the returned SmallVec can be used or dropped. Ordinary use of the returned SmallVec can read freed memory; dropping it can free the same allocation again.

Affected source in the published tag: https://github.com/smallvec/smallvec/blob/v2.0.0-beta.5/src/conversions.rs#L333-L351

The existing `From<Vec<Item>> for SmallVec<Item, INLINE>` implementation handles ownership transfer and capacity invariants. Changing the owned arm to `Cow::Owned(vector) => vector.into()` made the saved test pass. This is a suggested direction, not a complete upstream fix review.

#### Reproduction

Add this as `tests/cow_owned_transfer.rs` to the unmodified `v2.0.0-beta.5` source, then run `cargo test --test cow_owned_transfer -- --nocapture`. The test uses `ManuallyDrop` so it can observe the premature element drops without deliberately dropping the dangling returned vector on the failure path.

```rust
use smallvec::SmallVec;
use std::borrow::Cow;
use std::mem::ManuallyDrop;
use std::sync::{Arc, atomic::{AtomicUsize, Ordering}};

#[derive(Clone)]
struct Witness(Arc<AtomicUsize>);

impl Drop for Witness {
    fn drop(&mut self) {
        self.0.fetch_add(1, Ordering::SeqCst);
    }
}

#[test]
fn owned_cow_transfers_elements_once() {
    let drops = Arc::new(AtomicUsize::new(0));
    let mut vec = Vec::with_capacity(8);
    for _ in 0..3 {
        vec.push(Witness(Arc::clone(&drops)));
    }
    let mut converted = ManuallyDrop::new(SmallVec::<Witness, 4>::from(Cow::Owned(vec)));
    assert_eq!(drops.load(Ordering::SeqCst), 0, "Cow::Owned elements dropped during conversion");
    unsafe { ManuallyDrop::drop(&mut converted) };
    assert_eq!(drops.load(Ordering::SeqCst), 3);
}
```

On the affected source, the saved run exited 101 and observed all three `Witness` destructors before the returned `SmallVec` was dropped. With the one-line ownership-transfer change, the same assertion passed.

#### Impact and limits

Any safe caller converting an owned `Cow<[T]>` to `SmallVec<T, N>` can receive a dangling vector. This can cause memory corruption, a crash, or unintended reads when the value is used or dropped. The saved proof establishes premature destruction and the ownership error; it does not execute a second free or show a remote exploit. The researcher found no public issue or advisory covering this conversion in a targeted search, but a private report may already exist.


Research credit: Aaron Elijah Mars of Aeon. Please credit both @aeonframework and @aaronjmars on publication.

## References

- WEB: <https://github.com/smallvec/smallvec/security/advisories/GHSA-q7pr-3hx6-cgc4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161201>
- WEB: <https://github.com/smallvec/smallvec/pull/918>
- WEB: <https://github.com/smallvec/smallvec/commit/efce337f20845ccd3ef0932e9e1e5651b81c810b>
- PACKAGE: <https://github.com/smallvec/smallvec>
- WEB: <https://github.com/smallvec/smallvec/blob/v2.0.0-beta.5/src/conversions.rs#L333-L351>
- WEB: <https://github.com/smallvec/smallvec/releases/tag/v2.0.0-rc.1>
