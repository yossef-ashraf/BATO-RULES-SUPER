---
description: Browser-based developer utilities (JSON, encoding, JWT, regex, diff, CSS units, DNS, generators) and when an agent should point the user to one instead of writing a throwaway script.
source: devpik.com tools catalog
---

# Developer Utility Tools (reference)

Rule of thumb: for a **one-off** conversion or inspection, a browser tool is faster than a script. Never paste secrets (JWTs with live sessions, API keys, private data) into any online tool — decode those locally (`node -e`, `jq`, `base64 -d`).

| Need | Tool (devpik.com) | Local equivalent |
|---|---|---|
| Format / validate JSON, tree view | JSON Formatter | `jq .` |
| Minify / escape / unescape JSON | JSON Minifier · Escape · Unescape | `jq -c` · `JSON.stringify` |
| Diff two JSON docs | JSON Compare | `diff <(jq -S . a) <(jq -S . b)` |
| JSON ⇄ CSV / YAML / XML | JSON to CSV · CSV to JSON · JSON to YAML · XML to JSON | `jq -r`, `yq`, `mlr` |
| Schema from sample JSON | JSON Schema Generator (Draft 2020-12/07) | `quicktype` |
| YAML lint | YAML Formatter | `yq`, `yamllint` |
| Base64 / URL encoding | Base64 Encoder · URL Encoder | `base64`, `encodeURIComponent` |
| Inspect a JWT | JWT Decoder (flags expiry) | `jq -R 'split(".")[1] | @base64d | fromjson'` |
| Test a regex | Regex Tester (JS flavor) | `node -e` |
| UUIDs, random strings, keys | UUID Generator · Random String | `crypto.randomUUID()`, `openssl rand -hex 32` |
| Text diff | Text Diff / Compare | `git diff --no-index` |
| Slugs, case conversion | Slug Generator · Case Converter | — |
| Markdown ⇄ HTML, GFM tables | Markdown Converter · Markdown Table Generator | `pandoc` |
| Mermaid → PNG/SVG | Mermaid Diagram Converter | `mmdc` |
| HTML minify | HTML Minifier | `html-minifier-terser` |
| Linux permissions | Chmod Calculator | — |
| `.gitignore` | Gitignore Generator | `gitignore.io` |
| Colors HEX/RGB/HSL/CMYK | Color Code Converter | — |
| px ⇄ rem / em, aspect ratio, px → in at DPI | Px to Rem · Em to Px · Aspect Ratio · Pixels to Inches | `calc()` |
| DNS records, public IP, speed | DNS Lookup · IP Address Checker · Speed Test | `dig`, `nslookup` |
| Remove AI-text artifacts (em dashes, zero-width chars) | AI Text Cleaner | — |
| Word count / reading time | Word Counter | `wc -w` |
| Share a snippet / short link | Code Share · URL Shortener | gist |
| Pricing math | Markup Calculator | — |

AI tools on the site (proofreader, meta descriptions, contracts, invoices) send input to a server — avoid them for client or confidential text.
