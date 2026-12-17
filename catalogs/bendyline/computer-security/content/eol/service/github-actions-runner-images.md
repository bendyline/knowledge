---
id: "eol-github-actions-runner-images"
title: "GitHub Actions Runner Images end-of-life and support dates"
aliases:
  - "GitHub Actions Runner Images"
  - "github-actions-runner-images"
eol:
  product: "github-actions-runner-images"
  category: "service"
---

# GitHub Actions Runner Images end-of-life and support dates

> [GitHub Actions Runner Images](https://github.com/actions/runner-images) are pre-configured
> virtual machine images used by GitHub-hosted runners in GitHub Actions and Azure DevOps.

GitHub supports [at most two GA images per OS family](https://github.com/actions/runner-images/blob/main/README.md#software-and-image-support) at a time.
The deprecation process of the oldest image label begins once the newest OS image label is released to GA.
Deprecation follows a series of brownout windows (temporary 24-hour unavailability periods) before full removal.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | Active support | Deprecated support | Changelog | staleReleaseThresholdDays |
| --- | --- | --- | --- | --- | --- | --- |
| xcode-27 | Xcode 27 | 2026-10-15 | No | No | <https://github.com/actions/runner-images/blob/main/images/macos/xcode-27-arm64-Readme.md> |  |
| ubuntu-26.04-arm64 | Ubuntu 26.04 Arm64 | 2026-09-17 | No | No | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Arm64-Readme.md> |  |
| ubuntu-26.04 | Ubuntu 26.04 | 2026-09-17 | No | No | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md> |  |
| windows-11-vs2026-arm64 | Windows 11 Arm64 with Visual Studio 2026 | 2026-08-20 | No | No | <https://github.com/actions/runner-images/blob/main/images/windows/Windows11-VS2026-Arm64-Readme.md> |  |
| windows-11-arm64 | Windows 11 Arm64 | 2026-08-20 | No | No | <https://github.com/actions/runner-images/blob/main/images/windows/Windows11-Arm64-Readme.md> |  |
| windows-2025-vs2026 | Windows Server 2025 | 2026-05-07 | No | No | <https://github.com/actions/runner-images/blob/main/images/windows/Windows2025-VS2026-Readme.md> |  |
| macos-26 | macOS 26 | 2026-02-26 | No | No | <https://github.com/actions/runner-images/blob/main/images/macos/macos-26-Readme.md> |  |
| macos-26-arm64 | macOS 26 Arm64 | 2026-02-26 | No | No | <https://github.com/actions/runner-images/blob/main/images/macos/macos-26-arm64-Readme.md> |  |
| ubuntu-slim | Ubuntu Slim | 2026-01-22 | No | No | <https://github.com/actions/runner-images/blob/main/images/ubuntu-slim/ubuntu-slim-Readme.md> |  |
| windows-2025 | Windows Server 2025 | 2025-04-10 | No | No | <https://github.com/actions/runner-images/blob/main/images/windows/Windows2025-Readme.md> |  |
| macos-15-arm64 | macOS 15 Arm64 | 2025-04-10 | No | No | <https://github.com/actions/runner-images/blob/main/images/macos/macos-15-arm64-Readme.md> |  |
| macos-15 | macOS 15 | 2025-04-10 | No | No | <https://github.com/actions/runner-images/blob/main/images/macos/macos-15-Readme.md> |  |
| ubuntu-22.04-arm64 | Ubuntu 22.04 Arm64 | 2024-09-03 | 2026-09-17 | 2027-04-17 | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2204-Arm64-Readme.md> |  |
| ubuntu-24.04-arm64 | Ubuntu 24.04 Arm64 | 2024-06-24 | No | No | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Arm64-Readme.md> | 1085 |
| ubuntu-24.04 | Ubuntu 24.04 | 2024-05-14 | No | No | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md> | 1085 |
| macos-14-arm64 | macOS 14 Arm64 | 2024-04-01 | 2026-07-06 | 2026-11-02 | <https://github.com/actions/runner-images/blob/7dda6f932943bf359ccb3b9f51a1cb0215ad4d52/images/macos/macos-14-arm64-Readme.md> |  |
| macos-14 | macOS 14 | 2024-04-01 | 2026-07-06 | 2026-11-02 | <https://github.com/actions/runner-images/blob/0c2111e0614b2b18d4670f48702aafa180a02247/images/macos/macos-14-Readme.md> |  |
| macos-13 | macOS 13 | 2023-04-24 | 2025-09-19 | 2025-12-04 | <https://github.com/actions/runner-images/blob/c7e4bb37d17f5b535294d7abf8a523e2c8767d7e/images/macos/macos-13-Readme.md> |  |
| ubuntu-22.04 | Ubuntu 22.04 | 2022-08-09 | 2026-09-17 | 2027-04-17 | <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2204-Readme.md> |  |
| macos-12 | macOS 12 | 2022-06-13 | 2024-10-07 | 2024-12-03 | <https://github.com/actions/runner-images/blob/bd90e1a113d6ff9984c00e6db6405d03baead9e8/images/macos/macos-12-Readme.md> |  |
| windows-2022 | Windows Server 2022 | 2021-11-16 | No | No | <https://github.com/actions/runner-images/blob/main/images/windows/Windows2022-Readme.md> | 1825 |
| ubuntu-20.04 | Ubuntu 20.04 | 2020-06-02 | 2025-01-15 | 2025-04-15 | <https://github.com/actions/runner-images/blob/e82adb8a25d915d5a4598ced53814bdacac218cc/images/ubuntu/Ubuntu2004-Readme.md> |  |

## Product details

- **addedAt**: 2026-04-18
- **category**: service
- **tags**: github
- **iconSlug**: githubactions
- **permalink**: /github-actions-runner-images
- **eoasColumn**: Active support
- **eolColumn**: Deprecated support
- **latestColumn**: false
- **staleReleaseThresholdDays**: 720

### Auto

- **methods**:
  - release_table: <https://collected.press/github/actions/runner-images/README.md>
    - **fields**:
      - **releaseCycle**:
        - **column**: Included Software
        - **regex**: `^(?P<value>.+)$`
      - **releaseLabel**: Image
