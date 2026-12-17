---
id: "eol-vmware-photon"
title: "VMware Photon end-of-life and support dates"
aliases:
  - "VMware Photon"
  - "vmware-photon"
  - "vmwarephoton"
eol:
  product: "vmware-photon"
  category: "os"
---

# VMware Photon end-of-life and support dates

> VMWare [Photon OS](https://vmware.github.io/photon/) is an open source Linux container host
> optimized for cloud-native applications, cloud platforms, and VMware infrastructure.

The EOL dates for the 3.0 and 4.0 release cycles are aligned with vSphere 
[7.x/8.x support timelines](https://endoflife.date/vcenter) on this page
[as per VMWare employees](https://github.com/endoflife-date/endoflife.date/pull/9025), but is not yet documented
on the Photon OS website.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Security Support | Changelog | kernelVersion |
| --- | --- | --- | --- | --- |
| 5.0 | 2023-05-02 | No | <https://blogs.vmware.com/cloud-foundation/2023/05/02/announcing-photon-os-5-0-general-availability/> | 6.1 |
| 4.0 | 2021-02-25 | 2027-10-11 | <https://web.archive.org/web/20210226195912/https://blogs.vmware.com/vsphere/2021/02/photon-os-4-0-release-announcement.html> | 5.10 |
| 3.0 | 2019-02-08 | 2025-10-02 | <https://vmware.github.io/photon/assets/files/html/3.0/What-is-New-in-Photon-OS-3.0.html> | 4.19 |
| 2.0 | 2017-11-01 | 2022-12-01 | <https://web.archive.org/web/20221224152228/https://blogs.vmware.com/cloudnative/2017/11/01/version-2-0-project-photon-os/> | 4.9 |
| 1.0 | 2016-06-16 | 2022-02-28 | <https://web.archive.org/web/20220628122239/https://blogs.vmware.com/cloudnative/2016/06/16/vmwares-photon-os-1-0-now-available/> | 4.4 |

## Product details

- **addedAt**: 2022-12-31
- **category**: os
- **tags**: vmware
- **iconSlug**: vmware
- **permalink**: /photon
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://blogs.vmware.com/cloud-foundation/2023/05/02/announcing-photon-os-5-0-general-availability/>
- **latestColumn**: false
- **eolColumn**: Security Support
- **staleReleaseThresholdDays**: 1460

### Alternate urls

- /vmware-photon
- /vmwarephoton

### Custom fields

- **name**: kernelVersion; **display**: after-release-column; **label**: Kernel Version; **description**: Linux Kernel Version

### Identifiers

- **cpe**: `cpe:2.3:o:vmware:photon_os`
- **cpe**: `cpe:/o:vmware:photon_os`
