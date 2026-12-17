---
id: "eol-intel-processors"
title: "Intel Processors end-of-life and support dates"
aliases:
  - "Intel Processors"
  - "intel-processors"
eol:
  product: "intel-processors"
  category: "device"
---

# Intel Processors end-of-life and support dates

> Intel designs CPUs for the consumer and commercial space that are named after lakes, which are
> supported on Microsoft Windows, Linux and macOS.

## Support exceptions

- Intel Compute Support can be found [here](https://github.com/intel/compute-runtime#supported-platforms),
  with quality expectations per platform found [in the release notes](https://github.com/intel/compute-runtime/releases).
- While a CPU may be under security support, it may not be supported on a specific Windows release.
  More information on this can be found [here](https://www.intel.com/content/www/us/en/support/articles/000032181/processors/intel-core-processors.html).
- A CPU's iGPU may not be supported by the latest GPU driver branch even if the CPU is still supported.

## Determining product classification

One can run the following command depending on your operating system to see which product series
your CPU belongs on:

- Windows: `Get-CimInstance Win32_Processor` on PowerShell
- Linux: `cat /proc/cpuinfo`
- macOS: `sysctl -n machdep.cpu.brand_string`
- FreeBSD/OpenBSD: `sysctl -n hw.model`

Then check product classification on <https://ark.intel.com/>.

Intel announces notifications via [Product Change Notifications](https://www.intel.com/content/www/us/en/collections/content-type/pcns.html).
An third-party [PSN RSS/API Feed](https://intel.pcn.captnemo.in/) is available to subscribe to the same.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active Support | Discontinued | Changelog |
| --- | --- | --- | --- | --- | --- |
| panther-lake | Panther Lake | 2026-01-06 | No | No | <https://www.intel.com/content/www/us/en/ark/products/codename/237132/products-formerly-panther-lake.html> |
| arrow-lake | Arrow Lake | 2024-10-24 | No | No | <https://www.intel.com/content/www/us/en/ark/products/codename/225837/products-formerly-arrow-lake.html> |
| lunar-lake | Lunar Lake | 2024-09-24 | No | No | <https://www.intel.com/content/www/us/en/ark/products/codename/213792/products-formerly-lunar-lake.html> |
| meteor-lake | Meteor Lake | 2023-12-14 | No | No | <https://www.intel.com/content/www/us/en/ark/products/codename/90353/products-formerly-meteor-lake.html> |
| raptor-lake | Raptor Lake | 2022-10-20 | No | No | <https://ark.intel.com/content/www/us/en/ark/products/codename/215599/products-formerly-raptor-lake.html> |
| alder-lake | Alder Lake | 2021-11-04 | No | No | <https://ark.intel.com/content/www/us/en/ark/products/codename/147470/products-formerly-alder-lake.html> |
| rocket-lake | Rocket Lake | 2021-03-30 | No | 2024-02-23 | <https://ark.intel.com/content/www/us/en/ark/products/codename/192985/products-formerly-rocket-lake.html> |
| jasper-lake | Jasper Lake | 2021-01-11 | No | No | <https://ark.intel.com/content/www/us/en/ark/products/codename/128823/products-formerly-jasper-lake.html> |
| elkhart-lake | Elkhart Lake | 2020-09-23 | No | No | <https://ark.intel.com/content/www/us/en/ark/products/codename/128825/products-formerly-elkhart-lake.html> |
| tiger-lake | Tiger Lake | 2020-09-02 | No | 2024-01-26 | <https://ark.intel.com/content/www/us/en/ark/products/codename/88759/products-formerly-tiger-lake.html> |
| lakefield | Lakefield | 2020-06-19 | 2023-06-30 | 2021-07-07 | <https://ark.intel.com/content/www/us/en/ark/products/codename/81657/products-formerly-lakefield.html> |
| ice-lake | Ice Lake | 2019-09-01 | 2026-12-31 | No | <https://ark.intel.com/content/www/us/en/ark/products/codename/74979/products-formerly-ice-lake.html> |
| comet-lake | Comet Lake | 2019-08-21 | 2027-06-30 | 2022-09-30 | <https://ark.intel.com/content/www/us/en/ark/products/codename/90354/products-formerly-comet-lake.html> |
| cannon-lake | Cannon Lake | 2018-05-01 | 2021-09-30 | 2020-02-28 | None |
| gemini-lake | Gemini Lake | 2017-12-11 | 2024-12-31 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/83915/products-formerly-gemini-lake.html> |
| coffee-lake | Coffee Lake | 2017-10-05 | 2025-06-30 | 2021-12-24 | <https://ark.intel.com/content/www/us/en/ark/products/codename/97787/products-formerly-coffee-lake.html> |
| apollo-lake | Apollo Lake | 2016-08-30 | 2023-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/80644/products-formerly-apollo-lake.html> |
| kaby-lake | Kaby Lake | 2015-08-30 | 2024-03-31 | 2020-10-09 | <https://ark.intel.com/content/www/us/en/ark/products/codename/82879/products-formerly-kaby-lake.html> |
| skylake | Skylake | 2015-08-05 | 2022-09-30 | 2019-03-04 | <https://ark.intel.com/content/www/us/en/ark/products/codename/37572/products-formerly-skylake.html> |
| braswell | Braswell | 2015-03-01 | 2022-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/66094/products-formerly-braswell.html> |
| broadwell | Broadwell | 2014-10-27 | 2021-06-30 | 2018-11-01 | <https://ark.intel.com/content/www/us/en/ark/products/codename/38530/products-formerly-broadwell.html> |
| broadwell-xeon | Broadwell (Xeon E7v4/E7v4) | 2014-10-27 | 2022-06-30 | 2018-11-01 | None |
| broadwell-de | Broadwell DE | 2014-10-27 | 2022-12-31 | 2018-11-01 | None |
| devils-canyon | Devil's Canyon | 2014-06-02 | 2021-06-30 | 2017-07-14 | <https://ark.intel.com/content/www/us/en/ark/products/codename/81246/products-formerly-devils-canyon.html> |
| bay-trail | Bay Trail | 2013-09-11 | 2021-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/55844/products-formerly-bay-trail.html> |
| avoton | Avoton | 2013-07-01 | 2021-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/54859/products-formerly-avoton.html> |
| haswell | Haswell | 2013-06-04 | 2021-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/42174/products-formerly-haswell.html> |
| haswell-xeon | Haswell (Xeon E5v3/E7v3) | 2013-06-04 | 2021-12-31 | Yes | None |
| crystal-well | Crystal Well | 2013-06-02 | 2021-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/51802/products-formerly-crystal-well.html> |
| briarwood | Briarwood | 2013-04-01 | 2021-06-30 | Yes | None |
| cherry-trail | Cherry Trail | 2013-03-02 | 2022-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/46629/products-formerly-cherry-trail.html> |
| centerton | Centerton | 2012-12-11 | 2021-06-30 | Yes | <https://ark.intel.com/content/www/us/en/ark/products/codename/60105/products-formerly-centerton.html> |
| ivy-bridge | Ivy Bridge | 2012-04-29 | 2019-12-31 | 2015-06-05 | <https://ark.intel.com/content/www/us/en/ark/products/codename/29902/products-formerly-ivy-bridge.html> |
| ivy-bridge-xeon | Ivy Bridge (Xeon E5v2/E7v2) | 2012-04-29 | 2020-06-30 | 2015-06-05 | None |

## Product details

- **addedAt**: 2022-08-25
- **category**: device
- **iconSlug**: intel
- **permalink**: /intel-processors
- **releasePolicyLink**: <https://www.intel.com/content/www/us/en/support/articles/000022396/processors.html>
- **latestColumn**: false
- **eolColumn**: Active Support
- **discontinuedColumn**: true
- **staleReleaseThresholdDays**: 2555
