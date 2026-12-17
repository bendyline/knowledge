---
id: "eol-nvidia-gpu"
title: "NVIDIA GPUs end-of-life and support dates"
aliases:
  - "NVIDIA GPUs"
  - "nvidia-gpu"
  - "nvidia-products"
  - "nvidia-gpus"
eol:
  product: "nvidia-gpu"
  category: "device"
---

# NVIDIA GPUs end-of-life and support dates

> Nvidia designs Graphics Processing Unit (GPUs) for the gaming and professional markets, as well
> as System on a Chip units (SoCs) for the mobile computing and automotive market. This page tracks
> Nvidia GPUs, which provide support for their various GPU lineups and are [available for Windows,
> Linux, Solaris, and FreeBSD](https://www.nvidia.com/drivers/).

## Naming scheme

- Professional cards include cards under their `NVS`, `Quadro`, `Quadro RTX`, `GRID`, and `Tesla`
  lineups.
- Consumer cards include their `GeForce` and `Titan` lineups.

## Common misconceptions

There are multiple GPUs with the same name but part of a different architecture (therefore
different support status length), and there are other cases to be careful of:

### Desktop

- `GT730`: Has a `GF108` (Fermi) and a `GK208` (Kepler) variant.
- `GT625`: Has a `GF108` (Fermi) and a `GK107`/`GK208` (Kepler) variant.
- `GT640`: Has a `GF116` (Fermi) and a `GK107`/`GK208` (Kepler) variant.
- `GT645/620` is a Fermi card, even though all other 600 series are Kepler variants (except the above)
- `GT705` has a `GF119` (Fermi) and a `GK208` (Kepler) variant.
- `GTX745`, `GTX750` and `GTX750 Ti` are Maxwell, even though all other `700` series are Kepler
  variant (except the above)
- `GT1030`: Has a `GK107` (Kepler) and a `GP108` (Pascal) variant.
- All-in-one **desktops** are known to feature Mobile GPUs, which would make them fall under a
  different (and often shorter) support cycle.

### Laptop

- `GT810M`/`GT820M` are Fermi cards.
- `GT825M`/`GT870M`/`GT880M` are Kepler cards.
- `GT920M` is a Kepler card.
- Most cards in the `800M` series have multiple variant with varying architectures (A card in this
  series can be Fermi, Kepler, or Maxwell).

## Identifying your GPU

Due to this confusing naming scheme, one should not look at just the model name when seeing their
support status, but instead their architecture.

### Windows

1. [Download and run GPU-Z](https://www.techpowerup.com/gpuz/).
2. First, identify if you have a consumer or a professional card. See the "Naming scheme" section
   above.
3. Next, identify the card architecture. This will be the GPU textbox. You can cross-reference this
   with the support table at the top of this page.

### Linux

1. Install the `lshw` package from your distribution's repositories.
2. Run the command `sudo lshw -C display`, your GPU code is the `product` column.
3. Next, identify the card architecture. This will be the GPU textbox. You can cross-reference this
   with the support table at the top of this page.

This GPU Code follows a similar pattern for most cards, for example we have `GA102`:

- `G`: This means generation
- `A`: This means it belongs to the **Ampere** generation.

Most GPU codes follow this same pattern, with the exceptions of `TUxxx` which means Turing
architecture, and `AD1xx` which means Ada Lovelace architecture.

## Driver Support Exceptions

- GKxxx ("Kepler") Desktop GPUs are supported on Windows and Linux via the `R470` [legacy driver
  series](https://nvidia.custhelp.com/app/answers/detail/a_id/5202/kw/kepler%20support) until
  September 2024.
- Consumer `GF1xx` ("Fermi") GPUs are supported on Linux via the `R390` [legacy driver series](https://nvidia.custhelp.com/app/answers/detail/a_id/3142/~/support-timeframes-for-unix-legacy-gpu-releases)
  until the end of 2022.
- Not all Professional Fermi (`GF1xx`) GPUs are still supported on Windows, see the [official GPU
  support list](https://us.download.nvidia.com/Windows/Quadro_Certified/392.67/392.67-win10-quadro-release-notes.pdf)
  for specific models. On Linux there support is for all Fermi GPUs.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support ends | End of life | Discontinued |
| --- | --- | --- | --- | --- | --- |
| mobile-professional-blackwell | Mobile Professional Blackwell (GB20x) | 2025-01-30 | No | No | No |
| professional-blackwell | Professional Blackwell (GB20x) | 2025-01-30 | No | No | No |
| mobile-consumer-blackwell | Mobile Consumer Blackwell (GB20x) | 2025-01-30 | No | No | No |
| consumer-blackwell | Consumer Blackwell (GB20x) | 2025-01-30 | No | No | No |
| mobile-professional-ada-lovelace | Mobile Professional Ada Lovelace (AD10x) | 2023-03-21 | No | No | No |
| mobile-consumer-ada-lovelace | Mobile Consumer Ada Lovelace (AD10x) | 2023-02-08 | No | No | No |
| professional-ada-lovelace | Professional Ada Lovelace (AD1xx) | 2022-10-13 | No | No | No |
| consumer-ada-lovelace | Consumer Ada Lovelace (AD1xx) | 2022-09-20 | No | No | No |
| mobile-professional-ampere | Mobile Professional Ampere (GA10x) | 2021-04-12 | No | No | No |
| mobile-consumer-ampere | Mobile Consumer Ampere (GA10x) | 2021-01-12 | No | No | No |
| professional-ampere | Professional Ampere (GA10x) | 2020-10-05 | No | No | No |
| consumer-ampere | Consumer Ampere (GA10x) | 2020-09-01 | No | No | No |
| mobile-professional-turing | Mobile Professional Turing (TU1xX) | 2019-05-27 | No | No | No |
| mobile-consumer-turing | Mobile Consumer Turing (TU1xX) | 2019-01-29 | No | No | No |
| consumer-turing | Consumer Turing (TU1xX) | 2018-09-20 | No | No | No |
| professional-turing | Professional Turing (TU1xX) | 2018-08-13 | No | No | No |
| professional-volta | Professional Volta (GV100) | 2017-12-07 | 2025-10-31 | 2028-10-31 | Yes |
| mobile-professional-pascal | Mobile Professional Pascal (GP10x) | 2017-02-06 | 2025-10-31 | 2028-10-31 | Yes |
| mobile-consumer-pascal | Mobile Consumer Pascal (GP10x) | 2016-08-15 | 2025-10-31 | 2028-10-31 | Yes |
| consumer-pascal | Consumer Pascal (GP10x) | 2016-05-27 | 2025-10-31 | 2028-10-31 | Yes |
| professional-pascal | Professional Pascal (GP10x) | 2016-04-05 | 2025-10-31 | 2028-10-31 | Yes |
| mobile-professional-maxwell | Mobile Professional Maxwell (GMxxx) | 2015-08-18 | 2025-10-31 | 2028-10-31 | Yes |
| professional-maxwell | Professional Maxwell (GMxxx) | 2015-06-29 | 2025-10-31 | 2028-10-31 | Yes |
| mobile-consumer-maxwell | Mobile Consumer Maxwell (GMxxx) | 2014-10-07 | 2025-10-31 | 2028-10-31 | Yes |
| consumer-maxwell | Consumer Maxwell (GMxxx) | 2014-09-19 | 2025-10-31 | 2028-10-31 | Yes |
| professional-kepler | Professional Kepler (GKxxx) | 2013-03-01 | 2021-09-20 | 2024-09-01 | Yes |
| consumer-kepler | Consumer Kepler (GKxxx) | 2012-03-22 | 2021-09-20 | 2024-09-30 | Yes |
| mobile-professional-kepler | Mobile Professional Kepler (GKxxx) | 2012-03-22 | 2019-04-23 | 2022-03-01 | Yes |
| mobile-consumer-kepler | Mobile Consumer Kepler (GKxxx) | 2012-03-22 | 2019-03-11 | 2020-04-30 | Yes |
| professional-fermi | Professional Fermi (GF1xx)\*\* | 2010-07-23 | 2018-07-31 | 2022-12-31 | Yes |
| consumer-fermi | Consumer Fermi (GF1xx)\* | 2010-03-26 | 2018-03-10 | 2019-01-31 | Yes |
| consumer-tesla | Consumer Tesla (Cxx, G8x, G9x, GT2xx, ION) | 2006-11-08 | 2016-04-01 | 2016-12-14 | Yes |
| consumer-curie | Consumer Curie (NV4x, G7x) | 2004-04-14 | 2013-02-25 | 2015-02-24 | Yes |
| consumer-rankine | Consumer Rankine (NV3x) | 2003-01-27 | 2008-06-23 | 2008-06-23 | Yes |
| consumer-kelvin | Consumer Kelvin (NV1x, NV2x) | 2001-02-27 | 2006-11-02 | 2006-11-02 | Yes |
| consumer-celsius | Consumer Celsius (NV1x) | 1999-10-11 | 2005-04-14 | 2005-04-14 | Yes |
| consumer-fahrenheit | Consumer Fahrenheit (NVx) | 1998-06-15 | 2005-03-11 | 2005-03-11 | Yes |

## Product details

- **addedAt**: 2021-09-27
- **category**: device
- **tags**: nvidia
- **iconSlug**: nvidia
- **permalink**: /nvidia-gpu
- **releasePolicyLink**: <https://www.nvidia.com/en-us/geforce/graphics-cards/>
- **latestColumn**: false
- **discontinuedColumn**: true
- **eoasColumn**: true
- **staleReleaseThresholdDays**: 2920

### Alternate urls

- /nvidia-products
- /nvidia-gpus
