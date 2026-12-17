---
id: "ghsa-6966-vjj6-99xv"
title: "GHSA-6966-vjj6-99xv: JupyterLab: Cross-site scripting (XSS) in JupyterLab via notebook cells pasted from the system clipboard"
aliases:
  - "GHSA-6966-vjj6-99xv"
  - "CVE-2026-102831"
order: 79738998
ghsa:
  id: "GHSA-6966-vjj6-99xv"
  severity: "HIGH"
  published: "2026-10-01T15:20:41Z"
  modified: "2026-12-11T22:24:45Z"
  ecosystems:
    - "PyPI"
  packages:
    - "jupyterlab"
    - "jupyterlite"
    - "jupyterlite-core"
    - "notebook"
  cwes:
    - "CWE-345"
    - "CWE-79"
---

# GHSA-6966-vjj6-99xv: JupyterLab: Cross-site scripting (XSS) in JupyterLab via notebook cells pasted from the system clipboard

| Field | Value |
| --- | --- |
| Advisory | GHSA-6966-vjj6-99xv |
| Aliases | CVE-2026-102831 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-01T15:20:41Z |
| Modified | 2026-12-11T22:24:45Z |
| Reviewed by GitHub | 2026-10-01T15:20:41Z |
| Published by NVD | 2026-09-29T19:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | jupyterlab | introduced 4.6.0, fixed 4.6.4 | \<= 4.6.3 |
| PyPI | jupyterlab | introduced 4.5.0, fixed 4.5.11 | \<= 4.5.10 |
| PyPI | jupyterlite | introduced 0.7.0, fixed 0.8.4 | \<= 0.8.3 |
| PyPI | jupyterlite-core | introduced 0.7.0, fixed 0.8.4 | \<= 0.8.3 |
| PyPI | notebook | introduced 7.6.0, fixed 7.6.3 | \<= 7.6.2 |
| PyPI | notebook | introduced 7.5.0, fixed 7.5.8 | \<= 7.5.7 |

## Details

#### Description

JupyterLab 4.5.0 enabled copying and pasing cells through the system clipboard. The paste path parses clipboard text as cell JSON and inserts the cells without clearing `metadata.trusted`, so a payload can declare its own output as trusted. JupyterLab does not sanitize a trusted output and evaluates the `<script>` elements it contains, so pasting the cell runs attacker's JavaScript in the JupyterLab origin. The same payload with `"trusted": false` is sanitized.

```json
[
  {
    "cell_type": "code",
    "execution_count": null,
    "source": "",
    "metadata": { "trusted": true },
    "outputs": [
      {
        "output_type": "display_data",
        "metadata": {},
        "data": { "text/html": "<script>/* runs on paste */</script>" }
      }
    ]
  }
]
```

Users are affected if all of the following are true:

- they run JupyterLab 4.5.0 through 4.6.3, or an application that bundles it such as Notebook 7.5+;
- if running 4.5.2 or newer, `useSystemClipboardForCells` is enabled - it is off by default in 4.5.2+, and always enabled on 4.5.0 and 4.5.1 with no opt-out
- they run a Paste Cells command (e.g. from context menu, command palette, shortcut) while attacker-controlled text is in the clipboard; and
- `pasteCodeCellsWithoutOutput` is off, the default, so the pasted cell keeps its outputs


##### Impact

The script runs in the JupyterLab page, in the same origin and session as the authenticated user, so it can call the Jupyter Server REST API as that user: read and write any file under the server root, start a kernel and run code in it, and open a terminal where terminals are enabled. It runs on paste, without the user executing anything.

Only the output of a code cell can run a script this way. Markdown and raw cells are always sanitized, as the [trust documentation](https://jupyterlab.readthedocs.io/en/latest/user/notebook.html#trust) states.

The attacker needs no JupyterLab account and no access to the server, only the user's clipboard at the moment of the paste. A web page can replace the text you copy from it, or write the clipboard directly once you have given it permission. Both need you to click or press a key on that page first.

###### Scoring by version

On 4.5.0 and 4.5.1 no configuration stands between an attacker and the sink, giving the `AC:L` vector above. From 4.5.2 the non-default setting is a condition outside the attacker's control, so operators on 4.5.2 or later should rescore with `AC:H`, giving `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:N` and 6.8.

##### Patches

JupyterLab [`v4.6.4`](https://github.com/jupyterlab/jupyterlab/releases/tag/v4.6.4) and [`v4.5.11`](https://github.com/jupyterlab/jupyterlab/releases/tag/v4.5.11) contain the patch. Cells read from the system clipboard that cannot be traced to the current window no longer carry `metadata.trusted` into the notebook, so their outputs are sanitized like any other content of unknown origin.

Users of applications that depend on JupyterLab, such as Notebook v7+, should update `jupyterlab` package too.

##### Workarounds

On 4.5.2 and later, confirm that the system clipboard is not in use for cells. The setting is off by default; check Settings, Notebook, or the raw value:

```json
{
  "@jupyterlab/notebook-extension:tracker": {
    "useSystemClipboardForCells": false
  }
}
```

With that setting off, cell copy and paste use JupyterLab's in-application clipboard, which never leaves the page. The cost is that cells can no longer be copied between browser tabs or windows.

On 4.5.0 and 4.5.1 there is no such setting, and every paste reads the system clipboard and upgrade is highly recommended.

Pasting cells without their outputs also stops the script from running, at the cost of discarding outputs on every paste:

```json
{
  "@jupyterlab/notebook-extension:tracker": {
    "pasteCodeCellsWithoutOutput": true
  }
}
```

##### References

- https://jupyterlab.readthedocs.io/en/latest/user/notebook.html#trust
- https://jupyter-server.readthedocs.io/en/stable/operators/security.html#our-security-model
- https://github.com/jupyterlab/jupyterlab/pull/17445 - PR that added cell copy and paste through the system clipboard, in 4.5.0
- https://github.com/jupyterlab/jupyterlab/pull/18250 - made the system clipboard opt-in, released in 4.6.0 and backported to 4.5.2
- https://github.com/jupyterlab/jupyterlab/security/advisories/GHSA-mqcg-5x36-vfcg - script execution from untrusted notebook content through a different route
- patches:
  - main: 1a10a7da5ff655849b21581c2633b46483ae0be9
  - 4.6.4: cf6e89a8d315c4134cefa50c220bca296da466a7
  - 4.5.11: 7f9f29e29e0c83fb17b0f11da57d06b3c6a40d96

## References

- WEB: <https://github.com/jupyterlab/jupyterlab/security/advisories/GHSA-6966-vjj6-99xv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102831>
- WEB: <https://github.com/jupyter/notebook/issues/8078>
- WEB: <https://github.com/jupyter/notebook/commit/6b873583fe502821b46cd82770ce6a693f12cb8d>
- WEB: <https://github.com/jupyterlab/jupyterlab/commit/1a10a7da5ff655849b21581c2633b46483ae0be9>
- WEB: <https://github.com/jupyterlab/jupyterlab/commit/7f9f29e29e0c83fb17b0f11da57d06b3c6a40d96>
- WEB: <https://github.com/jupyterlab/jupyterlab/commit/cf6e89a8d315c4134cefa50c220bca296da466a7>
- WEB: <https://pypi.org/project/notebook>
- WEB: <https://pypi.org/project/jupyterlite-core>
- WEB: <https://pypi.org/project/jupyterlab>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/notebook/PYSEC-2026-4112.yaml>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/jupyterlite-core/PYSEC-2026-4060.yaml>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/jupyterlab/PYSEC-2026-4057.yaml>
- WEB: <https://github.com/jupyterlab/jupyterlab/releases/tag/v4.6.4>
- WEB: <https://github.com/jupyterlab/jupyterlab/releases/tag/v4.5.11>
- PACKAGE: <https://github.com/jupyterlab/jupyterlab>
- ADVISORY: <https://github.com/advisories/GHSA-6966-vjj6-99xv>
