---
id: "codeql-py-url-redirection"
title: "URL redirection from remote source (Python)"
aliases:
  - "py/url-redirection"
  - "CWE-601"
codeql:
  id: "py/url-redirection"
  language: "python"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 6.1
  precision: "high"
  cwes:
    - "CWE-601"
---

# URL redirection from remote source

URL redirection based on unvalidated user input may cause redirection to malicious web sites.

| Field | Value |
| --- | --- |
| Query | `py/url-redirection` |
| Language | Python |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 6.1 |
| Precision | high |
| Weaknesses | [CWE-601](https://cwe.mitre.org/data/definitions/601.html) |
| Tags | `security` |

## Overview

Directly incorporating user input into a URL redirect request without validating the input can facilitate phishing attacks. In these attacks, unsuspecting users can be redirected to a malicious site that looks very similar to the real site they intend to visit, but which is controlled by the attacker.

## Recommendation

To guard against untrusted URL redirection, it is advisable to avoid putting user input directly into a redirect URL. Instead, maintain a list of authorized redirects on the server; then choose from that list based on the user input provided.

If this is not possible, then the user input should be validated in some other way, using a maintained framework helper that accounts for how browsers interpret URLs.

## Example

The following example shows an HTTP request parameter being used directly in a URL redirect without validating the input, which facilitates phishing attacks:

```python
from flask import Flask, request, redirect

app = Flask(__name__)

@app.route('/')
def hello():
    target = request.args.get('target', '')
    return redirect(target, code=302)
```

If you know the set of valid redirect targets, you can maintain a list of them on the server and check that the user input is in that list:

```python
from flask import Flask, request, redirect

VALID_REDIRECT = "http://cwe.mitre.org/data/definitions/601.html"

app = Flask(__name__)

@app.route('/')
def hello():
    target = request.args.get('target', '')
    if target == VALID_REDIRECT:
        return redirect(target, code=302)
    else:
        # ignore the target and redirect to the home page
        return redirect('/', code=302)
```

If an allowlist is not practical, use a maintained framework helper to validate the redirect target. For Django applications, `url_has_allowed_host_and_scheme` checks whether a URL is safe to redirect to:

```python
from django.http import HttpResponseRedirect
from django.shortcuts import redirect
from django.utils.http import url_has_allowed_host_and_scheme
from django.views import View

class RedirectView(View):
    def get(self, request, *args, **kwargs):
        target = request.GET.get('target', '')
        if url_has_allowed_host_and_scheme(target, allowed_hosts=None):
            return HttpResponseRedirect(target)
        else:
            # ignore the target and redirect to the home page
            return redirect('/')
```

Note that `url_has_allowed_host_and_scheme` handles backslashes correctly, so no additional processing is required.

Do not rely on `urlparse` or `urlsplit` alone to validate redirect targets. These functions do not interpret all URLs in the same way as browsers:

- Many browsers accept backslash characters (`\`) as equivalent to forward slash characters (`/`) in URLs, but these parsers do not.
- Mistyped URLs such as `https:/example.com` or `https:///example.com` are parsed as having an empty `netloc` attribute, while browsers will still redirect to the correct site.
- URLs such as `///example.com` and `////example.com` are parsed as having both an empty `netloc` and an empty `scheme`, but browsers interpret them as URLs with a host name.

Hand-written validation must also account for whitespace and control characters that browsers may ignore. Validate the same normalized value that is used in the redirect.

## References

- OWASP: [XSS Unvalidated Redirects and Forwards Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html).
- Python standard library: [urllib.parse](https://docs.python.org/3/library/urllib.parse.html).
