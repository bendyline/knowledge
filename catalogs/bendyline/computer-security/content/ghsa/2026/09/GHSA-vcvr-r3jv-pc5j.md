---
id: "ghsa-vcvr-r3jv-pc5j"
title: "GHSA-vcvr-r3jv-pc5j: Next.js: Remote Code Execution in next/og ImageResponse"
aliases:
  - "GHSA-vcvr-r3jv-pc5j"
order: 79739069
ghsa:
  id: "GHSA-vcvr-r3jv-pc5j"
  severity: "CRITICAL"
  published: "2026-09-30T14:48:30Z"
  modified: "2026-09-30T14:48:30Z"
  ecosystems:
    - "npm"
  packages:
    - "next"
  cwes:
    - "CWE-1395"
---

# GHSA-vcvr-r3jv-pc5j: Next.js: Remote Code Execution in next/og ImageResponse

| Field | Value |
| --- | --- |
| Advisory | GHSA-vcvr-r3jv-pc5j |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html) |
| Published | 2026-09-30T14:48:30Z |
| Modified | 2026-09-30T14:48:30Z |
| Reviewed by GitHub | 2026-09-30T14:48:30Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | next | introduced 16.2.0, fixed 16.3.6 |  |

## Details

#### Impact

The Node.js `ImageResponse` implementation from `next/og` is affected by an upstream vulnerability. This can lead to remote code execution.

Affected applications pass attacker-controlled values into SVG content, attributes, or styles during image generation:

```tsx
import { ImageResponse } from 'next/og'

export async function GET(request: Request) {
  const value = new URL(request.url).searchParams.get('value') ?? ''

  return new ImageResponse(
    <svg width="1200" height="630">
      <title>{value}</title>
    </svg>
  )
}
```

Applications using the Edge `ImageResponse` implementation, or applications that do not pass attacker-controlled values into SVG content, attributes, or styles, are not affected.

#### Workaround

If upgrading is not immediately possible, do not pass attacker-controlled values into SVG content, attributes, or styles rendered by the Node.js `ImageResponse` implementation from `next/og`.

## References

- WEB: <https://github.com/vercel/next.js/security/advisories/GHSA-vcvr-r3jv-pc5j>
- WEB: <https://github.com/vercel/satori/security/advisories/GHSA-wx4j-mvgx-mqwp>
- WEB: <https://github.com/vercel/next.js/commit/868fad38690d72088868f299fa2bef339b26838e>
- PACKAGE: <https://github.com/vercel/next.js>
- WEB: <https://github.com/vercel/next.js/releases/tag/v16.3.6>

## Additional data

- **aliases**: (none)
