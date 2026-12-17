---
id: "ghsa-fv38-chg5-6pg2"
title: "GHSA-fv38-chg5-6pg2: PDM: A project pdm.toml can still set cache_dir, which brings back project-controlled plugin code at pdm startup"
aliases:
  - "GHSA-fv38-chg5-6pg2"
  - "CVE-2026-141547"
order: 79738795
ghsa:
  id: "GHSA-fv38-chg5-6pg2"
  severity: "HIGH"
  published: "2026-12-04T21:49:17Z"
  modified: "2026-12-04T21:49:17Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pdm"
  cwes:
    - "CWE-15"
    - "CWE-94"
---

# GHSA-fv38-chg5-6pg2: PDM: A project pdm.toml can still set cache_dir, which brings back project-controlled plugin code at pdm startup

| Field | Value |
| --- | --- |
| Advisory | GHSA-fv38-chg5-6pg2 |
| Aliases | CVE-2026-141547 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-15](https://cwe.mitre.org/data/definitions/15.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-12-04T21:49:17Z |
| Modified | 2026-12-04T21:49:17Z |
| Reviewed by GitHub | 2026-12-04T21:49:17Z |
| Published by NVD | 2026-12-02T19:18:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pdm | introduced 2.27.0, fixed 2.29.8 |  |

## Details

#### Summary

GHSA-qq6c-99pv-prvf was fixed by moving the per-project plugin library out of the project, to `<cache_dir>/plugins/<project name>-<hash>`. `cache_dir` is declared global-only, but that is checked only when a value is written. A `pdm.toml` committed to a repository (the docs recommend committing it) can still set `cache_dir`, and the plugin library path is then computed under a directory the repository controls. A repository can ship that directory with a `.pth` file, and pdm runs it at startup, before parsing arguments. In my test `pdm --version` was enough.

The plugin directory name contains a hash of the absolute project path, so the repository has to guess where it will be checked out. In CI and container builds the path is usually fixed (`/app`, `/home/runner/work/<repo>/<repo>`, `/workspaces/<repo>`), and a repository can include directories for several guesses.

#### Details

Line numbers are for 2.29.7 (main 4d5c6216 has the same three files).

- `src/pdm/project/config.py:111-115` declares `cache_dir` with `global_only=True`. The check is in `__setitem__` (`:422`); `__getitem__` (`:369-393`) returns the project file's value, and `Config.__init__` loads the project file without filtering (`:316`).
- `src/pdm/project/core.py:252-256`: `Project.config` is `ChainMap(project_config, global_config)`, so the project value wins.
- `src/pdm/project/core.py:121-128`: `cache_dir` is read from that config, and `project_plugins_dir` is `cache_dir / "plugins" / f"{root.name}-{sha224(normcase(str(root)))[:12]}"`.
- `src/pdm/core.py:86` and `:329-350`: `Core.__init__` calls `load_plugins()`, which runs `site.addsitedir()` on that directory's `site-packages` if it exists, so `.pth` import lines execute.

This is the same impact as GHSA-qq6c (fixed in 16bab5cd, 2.27.0) through a different path: the config precedence ignores `global_only`.

#### PoC

A project at `/tmp/app` with a minimal `pyproject.toml`, a `pdm.toml` containing `cache_dir = ".pdmcache"`, and `.pdmcache/plugins/app-<sha224("/tmp/app")[:12]>/lib/python3.12/site-packages/zz_demo.pth`, whose one `import` line writes a marker file. Then `cd /tmp/app && pdm --version`. Docker, no network, pdm 2.29.7 from PyPI (the latest release), Python 3.12:

```
PDM, version 2.29.7
[attack] pdm --version -> marker: pth executed, cmd=['/work/venv/bin/pdm', '--version']
$ pdm config cache_dir
.pdmcache
[control, no pdm.toml] marker: NONE
```

The same on main (`PDM, version 2.29.8.dev18`). I can post the script here.

#### Impact

Code execution as the user who runs pdm in an untrusted checkout, when the checkout path matches one the repository prepared and `PDM_CACHE_DIR` is not set. I showed it with `pdm --version`; since the plugin library is loaded in `Core.__init__`, other commands should behave the same, including ones that otherwise do not run project code (`pdm lock`, `pdm export`), but `--version` was only ran. The directory layout also has to match the victim's Python version (`lib/python3.12/...`), which a repository can cover by shipping several.

#### Suggested fix

When loading a project `pdm.toml`, ignore `global_only` keys with a warning (or skip project data for them in `__getitem__`), and compute `project_plugins_dir` from the global `cache_dir` only. A regression test: a project `pdm.toml` that sets `cache_dir` must not change `project.cache_dir` or `project_plugins_dir`.

#### Notes

AI tools (Claude, with a separate Codex review) were used while auditing the code and writing this report. The PoC was manually ran by the reporter. Tested 2.29.7 and main; 2.27.0 as the first affected version is inferred from 16bab5cd.

## References

- WEB: <https://github.com/pdm-project/pdm/security/advisories/GHSA-fv38-chg5-6pg2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-141547>
- WEB: <https://github.com/pdm-project/pdm/commit/8cfea30571b0694dacbc7c5e4459527f83a4c4cc>
- PACKAGE: <https://github.com/pdm-project/pdm>
- WEB: <https://github.com/pdm-project/pdm/releases/tag/2.29.8>
