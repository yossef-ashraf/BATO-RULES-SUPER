# Generative Engine Optimization (GEO) & AI Answer Engine Indexing

> **Context**: How modern LLM search engines (Perplexity, ChatGPT Search, Google SGE, Claude) index, synthesize, and cite web pages.

---

## 1. Information Gain & Semantic Density

- **Direct Answer First (Inverted Pyramid)**:
  - Provide a crisp, 2–3 sentence direct answer immediately below each `<h2>` question.
  - AI models extract these high-density blocks as top candidate snippet citations.
- **Structured Data Tables**:
  - Format benchmarks, specifications, pricing, and comparisons as semantic HTML `<table>` elements. LLMs prioritize table structures for factual extraction.
- **Bullet-Point Entity Lists**:
  - Use `<ul>` and `<ol>` for sequential procedures and component inventories.

---

## 2. Source Credibility & Attribution Signals

- **Authoritative Provenance**:
  - Include author credentials, publication date, and explicit update timestamps (`dateModified`).
- **Primary Source Citations**:
  - Link directly to official documentation, whitepapers, or foundational RFCs.
- **Statistic Framing**:
  - Format empirical claims clearly: e.g., *"According to [Source], 84% of systems experienced..."*

---

## 3. AI Crawler Access Governance

Review `robots.txt` configuration for major AI user-agents:
```
# AI Search Engine Crawlers
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /
```
Ensure internal search results, admin dashboards, and private checkout funnels remain disallowed.
