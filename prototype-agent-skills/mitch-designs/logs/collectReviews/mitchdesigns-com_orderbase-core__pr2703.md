# mitchdesigns-com/orderbase-core #2703 — Scope blog slug uniqueness to country and enhance print styles

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/orderbase-core/pull/2703
- **اتعمل:** 2026-08-02T08:37:33Z · **آخر تحديث:** 2026-08-02T08:49:42Z
- **الكومنتات:** 1 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** ezzatmakar, qodo-code-review[bot]

---

## ملخّصات المراجعات

### ezzatmakar — `APPROVED` · 2026-08-02T08:38:13Z

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-08-02T08:38:58Z
<h3>PR Summary by Qodo</h3>

Scope blog slug uniqueness by country and improve RTL-safe order PDF/print

<code>🐞 Bug fix</code> <code>✨ Enhancement</code> <code>🕐 20-40 Minutes</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<details>
<summary>AI Description</summary>

<dl>
<dd>
<br/>

><pre>
>• Change blogs DB uniqueness to <b><i>(slug, country_id)</i></b> to allow same slug across countries.
>• Trim and RTL-wrap recipient full name in order PDF to avoid spacing/bidi issues.
>• Improve print typography with Arabic font fallbacks and <b><i>unicode-bidi: plaintext</i></b>.
></pre>

</dd>
</dl>

</details>

<details>
<summary>Diagram</summary>

<dl>
<dd>

<br/>

```mermaid
graph TD
  A["Blog migration"] --> B[("blogs table")] --> C["Unique (slug,country)"] --> D["Blog queries/API"]
  E["Order PDF view"] --> F{{"RTL helper?"}} --> G["PDF renderer"]
  H["Order print view"] --> I["Font+bidi CSS"] --> J["Browser print"]

  subgraph Legend
    direction LR
    _db[("Database")] ~~~ _mod["App module/file"] ~~~ _dec{{"Decision"}} ~~~ _ext["External renderer"]
  end
```

</dd>
</dl>

</details>




<details>
<summary>High-Level Assessment</summary>

<dl>
<dd>

<br/>

>The following are alternative approaches to this PR:

<details>
<summary><b>1. Scope app-level slug validation + lookups by country_id</b></summary>

<dl>
<dd>

- ➕ Prevents confusing admin validation errors when the DB allows duplicates per country
- ➕ Avoids ambiguous `getBlogBySlug` results if multiple countries share the same slug
- ➖ Requires plumbing current country context into Filament forms and API queries
- ➖ May require API contract changes if country isn’t already implicit

</dd>
</dl>

</details>

<details>
<summary><b>2. Use globally-unique slug plus per-country alias table</b></summary>

<dl>
<dd>

- ➕ Keeps slug globally unique while allowing localized per-country URLs via aliases
- ➕ More flexible for future URL migrations
- ➖ Adds extra table and lookup complexity
- ➖ Higher implementation and operational overhead than a composite unique index

</dd>
</dl>

</details>

>**Recommendation:** Composite uniqueness `(slug, country_id)` is the right DB-level model given country-specific imports. Ensure the application layer matches it: admin slug validation and API slug lookups should be country-aware to avoid ambiguity once duplicates exist.

</dd>
</dl>

</details>

<details>
<summary> Files changed (3) <code> +5 / -3 </code> · 1 not counted </summary>

<dl>
<dd>

<br/>

<details>
<summary>Enhancement (1) <code> +2 / -2 </code></summary>

<dl>
<dd>

<details>
<summary>print.blade.php<code>Improve Arabic font fallbacks and bidi handling in print view</code> <code>+2/-2</code></summary>

<br/>

>Improve Arabic font fallbacks and bidi handling in print view
>
><pre>
>• Extends the body font-family stack to include common Arabic fonts for better glyph coverage across platforms. Adds &#x27;unicode-bidi: plaintext&#x27; to field values to improve mixed-direction text rendering.
></pre>
>
><a href='https://github.com/mitchdesigns-com/orderbase-core/pull/2703/files#diff-2ee5cd30aea6df246a0ca521b42b88ced0cb23f2a60e6f1c90061d2468eb5b16'>resources/views/order/print.blade.php</a>

</details>

</dd>
</dl>

</details>

<details>
<summary>Bug fix (1) <code> +3 / -1 </code></summary>

<dl>
<dd>

<details>
<summary>pdf.blade.php<code>Trim and optionally RTL-wrap recipient full name</code> <code>+3/-1</code></summary>

<br/>

>Trim and optionally RTL-wrap recipient full name
>
><pre>
>• Replaces direct name concatenation with a trimmed full-name expression. When an RTL helper is available, the full name is passed through it to improve Arabic/RTL rendering in generated PDFs.
></pre>
>
><a href='https://github.com/mitchdesigns-com/orderbase-core/pull/2703/files#diff-11eb488494418bd608f99b0eac7576c25fefbca3d226904934640430b924fe55'>resources/views/order/pdf.blade.php</a>

</details>

</dd>
</dl>

</details>

<details>
<summary>Other (1)</summary>

<dl>
<dd>

<details>
<summary>2026_07_30_000000_make_blogs_slug_unique_with_country.php<code>Make blog slug unique per country_id</code> <sub>not counted</sub></summary>

<br/>

>Make blog slug unique per country_id
>
><pre>
>• Updates the blogs table uniqueness from &#x27;slug&#x27; to a composite unique index on &#x27;slug&#x27; and &#x27;country_id&#x27;, allowing the same slug across different countries. The down migration restores the original global slug uniqueness.
></pre>
>
><a href='https://github.com/mitchdesigns-com/orderbase-core/pull/2703/files#diff-edf8757fbf06f619bf73013af2dd5bff4144b41eb5282a685bd28f1b274797e1'>database/migrations/2026_07_30_000000_make_blogs_slug_unique_with_country.php</a>

</details>

</dd>
</dl>

</details>

</dd>
</dl>

</details>

### qodo-code-review[bot] · 2026-08-02T08:39:17Z
<h3>Code Review by Qodo</h3>
<code>🐞 Bugs (0)</code>  <code>📘 Rule violations (0)</code>  <code>📎 Requirement gaps (0)</code>

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">

<img src="https://www.qodo.ai/wp-content/uploads/2025/06/qodo-anteater.svg" width="20%">

<h3>Great, no issues found!</h3>
Qodo reviewed your code and found no material issues that require review

<img src="https://www.qodo.ai/wp-content/uploads/2025/11/light-grey-line.svg" height="10%" alt="Grey Divider">



<sub>To customize comments, go to the [Qodo configuration screen](https://app.qodo.ai/configurations), or learn more in the [docs](https://docs.qodo.ai/install-and-configure/configuration-overview/portal-configuration).</sub> <!-- qodo-configuration-page-footer -->


<!-- https://github.com/mitchdesigns-com/orderbase-core/commit/436f2392dc401640e46ff5a59853795903dc7bf4 -->

<a href="https://www.qodo.ai"><img src="https://www.qodo.ai/wp-content/uploads/2025/03/qodo-logo.svg" width="80" alt="Qodo Logo"></a>
