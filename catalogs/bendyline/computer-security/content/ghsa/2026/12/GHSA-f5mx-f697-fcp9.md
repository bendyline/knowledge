---
id: "ghsa-f5mx-f697-fcp9"
title: "GHSA-f5mx-f697-fcp9: ESPHome: XSS via malformed SSID in the captive portal"
aliases:
  - "GHSA-f5mx-f697-fcp9"
  - "CVE-2026-110781"
order: 79738791
ghsa:
  id: "GHSA-f5mx-f697-fcp9"
  severity: "HIGH"
  published: "2026-12-08T20:34:22Z"
  modified: "2026-12-08T20:34:23Z"
  ecosystems:
    - "PyPI"
  packages:
    - "esphome"
  cwes:
    - "CWE-116"
    - "CWE-79"
---

# GHSA-f5mx-f697-fcp9: ESPHome: XSS via malformed SSID in the captive portal

| Field | Value |
| --- | --- |
| Advisory | GHSA-f5mx-f697-fcp9 |
| Aliases | CVE-2026-110781 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:A/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-12-08T20:34:22Z |
| Modified | 2026-12-08T20:34:23Z |
| Reviewed by GitHub | 2026-12-08T20:34:22Z |
| Published by NVD | 2026-12-07T18:17:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | esphome | introduced 0, fixed 2026.7.3 |  |

## Details

> **Who should care:** This is a targeted, close range attack that most operators will never face. Every outcome, including the theft of the home WiFi credentials, requires an attacker physically within WiFi range of one specific device for the whole attack: in range to broadcast the fake networks that carry the payload, and in range as a client on the device's fallback access point to receive anything the payload captures. There is no remote or scalable path and nothing is exposed to the internet. The highest impact, firmware takeover, adds two further requirements on top: the attacker must run a WiFi network the device can join, and the operator must have skipped ESPHome's [security best practices](https://esphome.io/guides/security_best_practices/); a device with an OTA password and API encryption cannot be reflashed this way and is limited to the credential theft. The realistic concern is high value targets and shared radio environments such as apartments and offices. It is rated High for the worst case capability, not because it is easy or likely. See the severity rationale for detail.

#### Summary

The captive portal lists nearby WiFi networks. The name of each network came straight from over the air beacon frames and was written into the page as HTML with no encoding, so anyone within WiFi range can broadcast a network whose name is a fragment of HTML and have it run as JavaScript in the browser of whoever opens the portal. The portal is served without authentication by design, so this happens even on devices that set a `web_server` password, and from there the script can drive the device's unauthenticated endpoints to steal the home WiFi credentials and, on a device that has not followed ESPHome's security best practices, take the device over. The victim clicks nothing: the payload arrives in beacon frames, and the operating system opens the portal on its own once the victim joins the device's fallback hotspot.

#### Details

The portal frontend built each scan result as an HTML string and assigned it to `innerHTML`, interpolating the network name directly (`${ap.ssid}` in `packages/captive-portal/src/main.ts` in `esphome-webserver`). The `html()` wrapper it passed through is `h.join("")` and encodes nothing. That code is compiled into `captive_index.h` and the portal always serves the bundled copy, so no configuration produces a safer page.

The firmware had a related defect. `handle_config` in `captive_portal.cpp` wrote the network name into `/config.json` without escaping, so a name containing a quote or a backslash could break out of the JSON string and inject arbitrary structure into the response.

Authentication does not limit either one. The portal handler is registered with `add_handler_without_auth`, so the page and `/config.json` are served with no credentials even when `web_server` has `auth` configured. The OTA endpoint is likewise always present: `captive_portal` auto loads `ota.web_server`, so every device with a portal serves `POST /update`, and `web_server: ota: false` does not remove it because it continues to be served while the portal is active. `/update` does sit behind the auth middleware when `web_server: auth:` is set, though a device using the captive portal commonly has no `web_server` section at all.

A network name is capped at 32 octets by IEEE 802.11. This does not limit the attack, because the portal renders every network name into the same page and a payload can be split across several broadcast networks and reassembled there.

#### Impact

The injected script runs on the portal page served by the device, unauthenticated, with no victim interaction beyond joining the hotspot. It can call the device's endpoints as that page. During the fallback the device is its own access point with no upstream, and the auto opened captive portal browser is bound to that network, so the script cannot reach the internet: it cannot fetch a firmware image, and it cannot send anything it captures to the attacker unless the attacker is also a client on the fallback access point, which requires that access point to be open.

The most reliable action is theft of the home WiFi credentials. The station form submits as `GET /wifisave?ssid=...&psk=...`, and `/wifisave` is unauthenticated, so the script can read the home network name and password as the operator submits them, subject to the egress limit above.

Firmware takeover is possible but conditional, and does not happen in a single upload. The firmware image is far too large to carry in the beacon split payload and cannot be fetched offline, so the path is to reprovision the device: the script calls `GET /wifisave` with an attacker network the device then joins. This requires the attacker to run a WiFi network within range for the device to associate to. Once the device leaves the fallback state, the captive portal is torn down and, with it, the HTTP server it started, so `/update` survives into normal operation only when `web_server:` is also configured. On the attacker's network the device can then be reflashed only through a channel the operator left unprotected: web OTA (`/update`) reachable and without a `web_server` password, native OTA (`ota:`) without a password, or the API (`api:`) with encryption disabled. A device that follows ESPHome's [security best practices](https://esphome.io/guides/security_best_practices/), with an OTA password and API encryption, cannot be reflashed this way; the attack then reduces to relocating the device onto the attacker's network and the credential theft floor above. The device's own web, OTA, and API secrets are never exposed by this issue.

#### Severity rationale

**The practical risk to most installations is well below what 8.8 suggests.** The score reflects what an attacker gains, which is full firmware replacement, rather than how likely they are to be in a position to try. Exploitation requires being physically within WiFi range of one specific device, or leaving a small battery powered board near it, and waiting for a window in which that device is in its fallback portal. Nothing here is reachable from the internet and there is no way to sweep for victims remotely. For a detached home with no untrusted parties nearby, this is a targeted attack that most operators will never face. The exposure is meaningful for apartment buildings, shared offices, and anywhere someone untrusted sits within radio range for long stretches.

The score is anchored to the firmware takeover, which is the reasonable worst case rather than the common one. It requires the attacker to run a WiFi network in range for the device to be reprovisioned onto, and it requires the operator to have left a flashing channel unprotected: web OTA without a `web_server` password, native OTA without a password, or the API with encryption disabled. A device that follows the security best practices is not reflashable through this issue, and the impact reduces to the credential theft floor. The base score reflects the unprotected configuration, as CVSS prescribes; operators who followed the hardening guidance should read their own exposure as the lower floor.

The portal state that the attack depends on is reached in normal use. A device that has just been flashed, or that has never been given working credentials, comes up in the fallback portal as its ordinary provisioning path, and that is the same moment the operator types their home WiFi password into the form. A device that is already connected can be knocked off the network with a deauthentication frame, which ESP32 and ESP8266 devices do not defend against by default.

#### Patches

Fixed in 2026.7.3. The frontend now creates the element and assigns the network name with `textContent`, so it cannot be parsed as markup, and the firmware escapes the name through the shared `json_escape_into_buffer` helper before writing it into the JSON.

Because the page is compiled into the firmware image, devices must be rebuilt with 2026.7.3 or newer and reflashed. Upgrading the ESPHome installation alone does not protect devices already in the field.

#### Workarounds

Remove `captive_portal:` from the configuration and rebuild. This removes both the vulnerable page and the `/update` endpoint the component auto loads.

`web_server: ota: false` is not a workaround, as the OTA endpoint is still served while the captive portal is active. `web_server: auth:` is not a workaround for the scripting either, since the portal is served without authentication by design; it does gate `POST /update`, which removes the firmware takeover but leaves the theft of the WiFi password.

Network level controls do not apply here. The attacker only broadcasts beacon frames and never joins the device's access point or the operator's network, so a password on the fallback access point, MAC filtering and network segmentation make no difference.

## References

- WEB: <https://github.com/esphome/esphome/security/advisories/GHSA-f5mx-f697-fcp9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-110781>
- WEB: <https://github.com/esphome/esphome-webserver/pull/216>
- WEB: <https://github.com/esphome/esphome/pull/17872>
- WEB: <https://github.com/esphome/esphome/pull/17899>
- WEB: <https://github.com/esphome/esphome-webserver/commit/e9b398929aceae3ba83b274f1a64d456a1868604>
- WEB: <https://github.com/esphome/esphome/commit/56512abb7ed62734f3a7299c6acdc45b3f5a2fde>
- WEB: <https://github.com/esphome/esphome/commit/a930baab7c88f2c8ab5c2bbdae917ee071c3c7e0>
- WEB: <https://github.com/esphome/esphome/commit/d93772fed694d662913047ab6a79e9c7c0a55c91>
- PACKAGE: <https://github.com/esphome/esphome>
- WEB: <https://github.com/esphome/esphome/releases/tag/2026.7.3>
