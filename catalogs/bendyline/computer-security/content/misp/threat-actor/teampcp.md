---
id: "misp-d3682137-2845-424f-be8a-9112d23f4f58"
title: "TeamPCP"
aliases:
  - "TeamPCP"
  - "Altered Spider"
  - "PCPcat"
  - "ShellForce"
  - "DeadCatx3"
  - "CanisterWorm"
misp:
  cluster: "threat-actor"
  uuid: "d3682137-2845-424f-be8a-9112d23f4f58"
---

# TeamPCP

TeamPCP is a threat actor that has executed a coordinated series of supply chain attacks, compromising widely-used open source tools such as Trivy, KICS, and LiteLLM to deploy credential-stealing malware. They employed techniques like credential harvesting, lateral movement within Kubernetes environments, and audio steganography to evade detection. The group has demonstrated the ability to leverage stolen credentials to propagate attacks across multiple ecosystems, including npm and PyPI, using a self-propagating worm known as CanisterWorm. Their operations have included the use of AES-256 encryption and RSA-4096 for exfiltration of sensitive data.

| Field | Value |
| --- | --- |
| UUID | d3682137-2845-424f-be8a-9112d23f4f58 |
| Galaxy cluster | threat-actor |

## Also known as

- Altered Spider
- PCPcat
- ShellForce
- DeadCatx3
- CanisterWorm

## Name attributed by

- TeamPCP:3ac8f6fc-9c04-4ebd-bda2-788cc02fe4ed
- Altered Spider\:f9eb432f-2293-48b7-bca4-cc78beb50df0

## References

- <https://www.trendmicro.com/en_us/research/26/c/teampcp-telnyx-attack-marks-a-shift-in-tactics.html>
- <https://www.trendmicro.com/en_us/research/26/c/inside-litellm-supply-chain-compromise.html>
- <https://tracebit.com/blog/detecting-cicd-supply-chain-attacks-with-canary-credentials>
- <https://www.crowdstrike.com/en-us/adversaries/altered-spider/>
- <https://www.ic3.gov/CSA/2026/260702.pdf>
- <https://flare.io/learn/resources/blog/teampcp-cloud-native-ransomware>
- <https://cstromblad.com/posts/threat-actor-profile-teampcp/>
