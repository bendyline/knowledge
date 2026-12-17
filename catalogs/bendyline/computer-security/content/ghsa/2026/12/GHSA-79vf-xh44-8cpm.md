---
id: "ghsa-79vf-xh44-8cpm"
title: "GHSA-79vf-xh44-8cpm: django CMS allows staff users to disclose restricted plugin content via an unscoped parent lookup"
aliases:
  - "GHSA-79vf-xh44-8cpm"
order: 79738790
ghsa:
  id: "GHSA-79vf-xh44-8cpm"
  severity: "HIGH"
  published: "2026-12-09T00:34:22Z"
  modified: "2026-12-09T00:34:24Z"
  ecosystems:
    - "PyPI"
  packages:
    - "django-cms"
  cwes:
    - "CWE-200"
    - "CWE-639"
    - "CWE-863"
---

# GHSA-79vf-xh44-8cpm: django CMS allows staff users to disclose restricted plugin content via an unscoped parent lookup

| Field | Value |
| --- | --- |
| Advisory | GHSA-79vf-xh44-8cpm |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-09T00:34:22Z |
| Modified | 2026-12-09T00:34:24Z |
| Reviewed by GitHub | 2026-12-09T00:34:22Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | django-cms | introduced 5.0.0a1, fixed 5.0.12 |  |
| PyPI | django-cms | introduced 5.1.0.dev1, fixed 5.1.3 |  |

## Details

##### Summary

A staff user with permission to edit a single placeholder can read the rendered content of any plugin in the installation, including plugins on pages and in clipboards they have no permission for. The same request also creates a plugin whose parent lies outside its own placeholder, corrupting the plugin tree.

##### Details

The `move-plugin` admin endpoint accepts a client-supplied `plugin_parent`. That id was resolved against the target placeholder only on the *move* path; the *paste* (`move_a_copy`) and *cut* paths fell through to an unscoped lookup:

```python
if move_a_plugin:
    target_parent = get_object_or_404(
        CMSPlugin, pk=parent_id, language=target_language, placeholder=target_pl,
    )
else:
    target_parent = get_object_or_404(CMSPlugin, pk=parent_id)  # any plugin
```

`_paste_plugin()` checks the source placeholder, the target placeholder and `target_placeholder.check_source()`. None of these covers the *parent's* placeholder, and `check_source()` is not a page-permission gate in any case: `PageContent.placeholders` is declared as a plain `PlaceholderRelationField()` with no checks, so it returns `True` for every page placeholder.

`copy_plugins_to_placeholder()` then writes the copy with `placeholder = <target>` but `parent = <attacker-supplied plugin>`. The view finishes by rendering the response from the new plugin's parent: 
```python
root = (new_plugin.parent or new_plugin)
new_plugins = [root] + list(root.get_descendants())
data = get_plugin_tree(request, new_plugins, target_plugin=new_plugins[0])
```

so the foreign parent and its entire subtree are rendered and returned to the caller with HTTP 200.

The `add-plugin` endpoint validates the parent correctly (`PluginAddValidationForm.clean` rejects a parent in another placeholder or language); `move-plugin` was the outlier.

##### Impact

An authenticated staff user needs plugin add/change permissions and change permission on one placeholder they legitimately control — the ordinary editor role. From there:

* **Disclosure.** `plugin_parent` accepts any `CMSPlugin` primary key, and ids are sequential integers, so the attacker can walk the whole table and have each subtree rendered back. This reaches pages they have no permission for, pages belonging to other sites in a multisite installation, and other users' clipboards.
* **Integrity.** The created plugin is parented outside its own placeholder.

The integrity impact is contained: the render path groups children by parent_id` within a single placeholder's plugin list, so the injected plugin never attaches to the victim's tree and does not appear on the victim's page. It is an orphan in the attacker's own placeholder. This is **not** content injection into restricted pages.

There is no anonymous vector.

##### Patches

The parent lookup is now scoped to the target placeholder and language on all paths. A neighbouring case was fixed at the same time: when a plugin moved to a different placeholder and `plugin_parent` named its existing parent, that parent was carried along, producing the same cross-placeholder link without the permission bypass.

```python
if parent_id and plugin.parent_id != parent_id:
    target_pl = placeholder or plugin.placeholder
    target_parent = get_object_or_404(
        CMSPlugin, pk=parent_id, language=target_language, placeholder=target_pl,
    )
elif parent_id and placeholder is None:
    target_parent = plugin.parent
else:
    target_parent = None
```

Upgrade to 5.0.12 or 5.1.3.

Releases before 5.0 are affected by the same flaw, which has been present since 3.0. Those lines are out of support and will not receive a patch; if you are running one, upgrade to a supported release.

##### Workarounds

None at configuration level; the endpoint cannot be disabled without breaking the structure board. Until you can upgrade, limit staff accounts with plugin permissions to trusted users.

## References

- WEB: <https://github.com/django-cms/django-cms/security/advisories/GHSA-79vf-xh44-8cpm>
- WEB: <https://github.com/django-cms/django-cms/pull/8849>
- WEB: <https://github.com/django-cms/django-cms/pull/8873>
- WEB: <https://github.com/django-cms/django-cms/pull/8880>
- WEB: <https://github.com/django-cms/django-cms/commit/79d1843060f099fb7141dbe157633a9c69fc8594>
- WEB: <https://github.com/django-cms/django-cms/commit/aae42ed6a23dc488ba7d30860e1ab00c42d96948>
- WEB: <https://github.com/django-cms/django-cms/commit/c1267c1d80f3886a03a519f1e534517f3c003c6f>
- PACKAGE: <https://github.com/django-cms/django-cms>
- WEB: <https://github.com/django-cms/django-cms/releases/tag/5.0.12>
- WEB: <https://github.com/django-cms/django-cms/releases/tag/5.1.3>

## Additional data

- **aliases**: (none)
