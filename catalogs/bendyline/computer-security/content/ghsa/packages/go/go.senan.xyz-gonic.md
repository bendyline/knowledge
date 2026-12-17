---
id: "ghsa-package-go-go.senan.xyz-gonic"
title: "go.senan.xyz/gonic"
aliases:
  - "Go/go.senan.xyz/gonic"
  - "go.senan.xyz/gonic (Go)"
  - "pkg:golang/go.senan.xyz/gonic"
  - "gonic"
ghsaPackage:
  ecosystem: "Go"
  name: "go.senan.xyz/gonic"
  advisories: 3
  high: 3
  latest: "2026-06-26"
---

# go.senan.xyz/gonic

Security advisories reviewed by GitHub for the Go package go.senan.xyz/gonic: 3 advisories (3 high), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.senan.xyz%2Fgonic>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hmgp-w9jm-vp95](https://github.com/advisories/GHSA-hmgp-w9jm-vp95) (CVE-2026-49338) | HIGH | Subsonic API: any authenticated user can delete or read any other user's playlist (IDOR) | introduced 0, fixed 0.21.0 | 0.21.0 | 2026-06-26 |
| [GHSA-2fp4-5v5c-4448](https://github.com/advisories/GHSA-2fp4-5v5c-4448) (CVE-2026-49339) | HIGH | gonic: Path Traversal in playlist \`id\` bypasses ownership check, enabling any user to read/delete other users' playlists | introduced 0, fixed 0.21.0 | 0.21.0 | 2026-06-26 |
| [GHSA-4gxv-p5g5-j7w7](https://github.com/advisories/GHSA-4gxv-p5g5-j7w7) (CVE-2026-49340) | HIGH | gonic has arbitrary file write in createPlaylist: any authenticated user can write playlist M3U content to attacker-controlled path on the host | introduced 0, fixed 0.21.0 | 0.21.0 | 2026-06-26 |
