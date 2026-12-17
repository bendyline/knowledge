---
id: "ghsa-package-packagist-pocketmine-pocketmine-mp"
title: "pocketmine/pocketmine-mp"
aliases:
  - "Packagist/pocketmine/pocketmine-mp"
  - "pocketmine/pocketmine-mp (Packagist)"
  - "pkg:composer/pocketmine/pocketmine-mp"
  - "pocketmine-mp"
ghsaPackage:
  ecosystem: "Packagist"
  name: "pocketmine/pocketmine-mp"
  advisories: 36
  low: 3
  moderate: 9
  high: 24
  latest: "2026-10-29"
---

# pocketmine/pocketmine-mp

Security advisories reviewed by GitHub for the Packagist package pocketmine/pocketmine-mp: 36 advisories (24 high, 9 moderate, 3 low), most recently published 2026-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=pocketmine%2Fpocketmine-mp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pg53-p7qp-65cv](https://github.com/advisories/GHSA-pg53-p7qp-65cv) | LOW | PocketMine-MP has potential memory/network vulnerability from repeated ResourcePackClientResponsePacket packets | introduced 0, fixed 5.44.2 | 5.44.2 | 2026-10-29 |
| [GHSA-xp4f-g2cm-rhg7](https://github.com/advisories/GHSA-xp4f-g2cm-rhg7) | MODERATE | PocketMine-MP has LogDoS by many junk properties in client data JWT in LoginPacket | introduced 0, fixed 5.42.1 | 5.42.1 | 2026-04-15 |
| [GHSA-f9jp-856v-8642](https://github.com/advisories/GHSA-f9jp-856v-8642) | LOW | PocketMine-MP: Player entities can still die and drop items in flaggedForDespawn state | introduced 0, fixed 5.39.2 | 5.39.2 | 2026-04-06 |
| [GHSA-7hmv-4j2j-pp6f](https://github.com/advisories/GHSA-7hmv-4j2j-pp6f) | MODERATE | PocketMine-MP: Network amplification vulnerability with \`ActorEventPacket\` | introduced 0, fixed 5.39.2 | 5.39.2 | 2026-04-06 |
| [GHSA-788v-5pfp-93ff](https://github.com/advisories/GHSA-788v-5pfp-93ff) | HIGH | PocketMine-MP: JSON decoding of unlimited size large arrays/objects in ModalFormResponse Handling | introduced 0, fixed 5.39.2 | 5.39.2 | 2026-04-06 |
| [GHSA-h6rj-3m53-887h](https://github.com/advisories/GHSA-h6rj-3m53-887h) | HIGH | PocketMine-MP: LogDoS by large complex unknown property logging in clientData in LoginPacket | introduced 0, fixed 5.41.1 | 5.41.1 | 2026-04-06 |
| [GHSA-fqqv-56h5-f57g](https://github.com/advisories/GHSA-fqqv-56h5-f57g) | HIGH | PocketMine-MP \`ResourcePackDataInfoPacket\` amplification vulnerability due to lack of resource pack sequence status checking | introduced 0, fixed 5.32.1 | 5.32.1 | 2025-09-02 |
| [GHSA-g274-c6jj-h78p](https://github.com/advisories/GHSA-g274-c6jj-h78p) | MODERATE | PocketMine-MP allows malicious client data to waste server resources due to lack of limits for explode() | introduced 0, fixed 5.25.2 | 5.25.2 | 2025-03-10 |
| [GHSA-h6j3-j35f-v2x7](https://github.com/advisories/GHSA-h6j3-j35f-v2x7) | HIGH | PocketMine-MP server crash with certain invalid JSON payloads in \`LoginPacket\` due to dependency vulnerability (3rd time) | introduced 0, fixed 5.11.1 | 5.11.1 | 2024-03-06 |
| [GHSA-xc7j-wj36-qjfr](https://github.com/advisories/GHSA-xc7j-wj36-qjfr) | HIGH | PocketMine-MP BookEditPacket crash when inventory slot in the packet is invalid | introduced 0, fixed 5.11.2 | 5.11.2 | 2024-03-06 |
| [GHSA-92jh-gwch-jq38](https://github.com/advisories/GHSA-92jh-gwch-jq38) | HIGH | PocketMine-MP server crash with certain invalid JSON payloads in \`LoginPacket\` due to dependency vulnerability (again) | introduced 5.0.0, fixed 5.3.1 | 5.3.1 | 2023-09-14 |
| [GHSA-92jh-gwch-jq38](https://github.com/advisories/GHSA-92jh-gwch-jq38) | HIGH | PocketMine-MP server crash with certain invalid JSON payloads in \`LoginPacket\` due to dependency vulnerability (again) | introduced 0, fixed 4.23.1 | 4.23.1 | 2023-09-14 |
| [GHSA-79rc-jjh6-rc89](https://github.com/advisories/GHSA-79rc-jjh6-rc89) | HIGH | PocketMine-MP server crash due to incorrect EC curve used for LoginPacket identityPublicKey | introduced 5.2.0, fixed 5.3.1 | 5.3.1 | 2023-09-14 |
| [GHSA-7wrv-6h42-w54f](https://github.com/advisories/GHSA-7wrv-6h42-w54f) | HIGH | PocketMine-MP vulnerable to server crash using badly formatted sign NBT in BlockActorDataPacket | introduced 4.20.0, fixed 4.22.3 | 4.22.3 | 2023-07-14 |
| [GHSA-7wrv-6h42-w54f](https://github.com/advisories/GHSA-7wrv-6h42-w54f) | HIGH | PocketMine-MP vulnerable to server crash using badly formatted sign NBT in BlockActorDataPacket | introduced 5.0.0, fixed 5.2.1 | 5.2.1 | 2023-07-14 |
| [GHSA-h87r-f4vc-mchv](https://github.com/advisories/GHSA-h87r-f4vc-mchv) (CVE-2023-7332) | HIGH | PocketMine-MP vulnerable to improperly checked dropped item count leading to server crash | introduced 0, fixed 4.18.1 | 4.18.1 | 2023-06-06 |
| [GHSA-pqp3-8rrw-g8vm](https://github.com/advisories/GHSA-pqp3-8rrw-g8vm) | HIGH | PocketMine-MP vulnerable to server crash with certain invalid JSON payloads in \`LoginPacket\` due to vulnerable dependency | introduced 0, fixed 4.20.5 | 4.20.5 | 2023-06-06 |
| [GHSA-pqp3-8rrw-g8vm](https://github.com/advisories/GHSA-pqp3-8rrw-g8vm) | HIGH | PocketMine-MP vulnerable to server crash with certain invalid JSON payloads in \`LoginPacket\` due to vulnerable dependency | introduced 4.21.0, fixed 4.21.1 | 4.21.1 | 2023-06-06 |
| [GHSA-42qm-8v8m-m78c](https://github.com/advisories/GHSA-42qm-8v8m-m78c) | MODERATE | PocketMine MP vulnerable to uncontrolled resource consumption via mismatched type of 'InventoryTransactionPacket' | introduced 0, fixed 4.18.0-ALPHA2 | 4.18.0-ALPHA2 | 2023-06-01 |
| [GHSA-7m9r-rq9j-wmmh](https://github.com/advisories/GHSA-7m9r-rq9j-wmmh) | MODERATE | PocketMine-MP vulnerable to denial-of-service by sending large modal form responses | introduced 0, fixed 4.12.5 | 4.12.5 | 2023-01-10 |
| [GHSA-wqqv-jcfr-9f5g](https://github.com/advisories/GHSA-wqqv-jcfr-9f5g) | HIGH | PocketMine-MP has improperly handled dye colour IDs in banner NBT, leading to server crash | introduced 0, fixed 4.8.1 | 4.8.1 | 2023-01-09 |
| [GHSA-8cwq-4cmf-px73](https://github.com/advisories/GHSA-8cwq-4cmf-px73) | HIGH | PocketMine-MP invalid skin geometry JSON data leading to server crash | introduced 0, fixed 4.7.2 | 4.7.2 | 2022-08-18 |
| [GHSA-fqx3-r75h-vc89](https://github.com/advisories/GHSA-fqx3-r75h-vc89) | HIGH | Improperly checked IDs on itemstacks received from the client leading to server crash in PocketMine-MP | introduced 4.0.0-BETA5, fixed 4.4.2 | 4.4.2 | 2022-06-07 |
| [GHSA-gj94-v4p9-w672](https://github.com/advisories/GHSA-gj94-v4p9-w672) | MODERATE | Denial-of-service vulnerability processing large chat messages containing many newlines | introduced 0, fixed 4.2.10 | 4.2.10 | 2022-05-25 |
| [GHSA-g5rr-p69h-7v3g](https://github.com/advisories/GHSA-g5rr-p69h-7v3g) | HIGH | Insufficient type validation in pocketmine/pocketmine-mp | introduced 0, fixed 4.2.9 | 4.2.9 | 2022-04-22 |
| [GHSA-46c5-pfj8-fv65](https://github.com/advisories/GHSA-46c5-pfj8-fv65) | HIGH | Improperly checked metadata on tools/armour itemstacks received from the client | introduced 0, fixed 4.2.4 | 4.2.4 | 2022-03-18 |
| [GHSA-fm35-jgg3-3grx](https://github.com/advisories/GHSA-fm35-jgg3-3grx) | HIGH | NaN/INF in serverbound movement packets can crash clients and servers | introduced 0, fixed 3.18.1 | 3.18.1 | 2022-03-18 |
| [GHSA-h79x-98r2-g6qc](https://github.com/advisories/GHSA-h79x-98r2-g6qc) | MODERATE | Impersonation of other users (passing XBOX Live authentication) by theft of logins in PocketMine-MP | introduced 3.0.0, fixed 4.0.0 | 4.0.0 | 2022-01-21 |
| [GHSA-wjfq-88q2-r34j](https://github.com/advisories/GHSA-wjfq-88q2-r34j) | HIGH | Unhandled exception when decoding form response JSON | introduced 4.0.0, fixed 4.0.7 | 4.0.7 | 2022-01-21 |
| [GHSA-xh99-hw7h-wf63](https://github.com/advisories/GHSA-xh99-hw7h-wf63) | HIGH | Unchecked validity of Facing values in PlayerActionPacket | introduced 0, fixed 4.0.6 | 4.0.6 | 2022-01-13 |
| [GHSA-c6fg-99pr-25m9](https://github.com/advisories/GHSA-c6fg-99pr-25m9) | HIGH | Uncapped length of skin data fields submitted by players | introduced 0, fixed 3.26.5 | 3.26.5 | 2022-01-06 |
| [GHSA-c6fg-99pr-25m9](https://github.com/advisories/GHSA-c6fg-99pr-25m9) | HIGH | Uncapped length of skin data fields submitted by players | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2022-01-06 |
| [GHSA-p62j-hrxm-xcxf](https://github.com/advisories/GHSA-p62j-hrxm-xcxf) | MODERATE | Book page text, count, and author/title length is not limited in PocketMine-MP | introduced 0, fixed 3.26.5 | 3.26.5 | 2022-01-06 |
| [GHSA-p62j-hrxm-xcxf](https://github.com/advisories/GHSA-p62j-hrxm-xcxf) | MODERATE | Book page text, count, and author/title length is not limited in PocketMine-MP | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2022-01-06 |
| [GHSA-j5qg-w9jg-3wg3](https://github.com/advisories/GHSA-j5qg-w9jg-3wg3) | LOW | Inability to de-op players if listed in ops.txt with non-lowercase letters | introduced 0, fixed 4.0.3 | 4.0.3 | 2021-12-16 |
| [GHSA-8jq6-w5cg-wm45](https://github.com/advisories/GHSA-8jq6-w5cg-wm45) | HIGH | Exploitable inventory component chaining in PocketMine-MP | introduced 0, fixed 3.15.4 | 3.15.4 | 2020-11-11 |
