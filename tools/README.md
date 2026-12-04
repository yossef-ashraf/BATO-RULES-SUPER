# Tools / أدوات

Third-party tools copied into BATO as they are, so a skill can run them without downloading anything first.
They keep their own license; BATO's scripts skip this folder (`scripts/check-links.mjs` lists it as vendored,
and `scripts/build-catalog.mjs` only reads `core/`, `commands/` and `domains/`).

أدوات من برّه متنسخة جوه BATO زي ما هي، عشان أي skill يقدر يشغّلها من غير ما ينزّل حاجة الأول.
كل أداة بترخيصها هي؛ وسكريبتات BATO بتعدّي الفولدر ده.

| Tool | Source | Version | License | Used by |
|---|---|---|---|---|
| [`google-maps-scraper-kit/`](google-maps-scraper-kit/) | [Mahanaicoach/google-maps-scraper-kit](https://github.com/Mahanaicoach/google-maps-scraper-kit) | commit `4775385` (2026-11-30) | AGPL-3.0 (see its `LICENSE` and `COMMERCIAL.md`) | [`maps-lead-scraping`](../domains/ai-and-automation/skills/maps-lead-scraping.md) |

## google-maps-scraper-kit

Business type + place → a CSV of local businesses (name, phone, email, website, socials, address, rating).
It runs only on your machine, with Python 3.9+ and Google Chrome; Docker is not needed.
On Windows, tick **Add python.exe to PATH** when installing Python and type `py` where the kit's docs say `python3`.

```bash
cd tools/google-maps-scraper-kit
py --version                                    # 3.9 or newer
py scripts/engine.py start                      # local API on http://127.0.0.1:8080
py scripts/scrape.py "dentists in Cairo, Egypt" --city "Cairo, Egypt" --depth 5
```

- Read `SETUP.md` in the kit folder for the full setup. `requirements-browser.txt` (Playwright) is optional, only for rendering websites.
- Scraping Google Maps is against Google's terms: keep runs small and never resell the data.
- Orbit's client search can read from the running engine (lead source `gmaps_kit`).
- To update: copy the new release over this folder (without its `.git`) and change the commit above.
- AGPL-3.0: if you change the kit and let other people use your version, publish your changes under AGPL-3.0.
