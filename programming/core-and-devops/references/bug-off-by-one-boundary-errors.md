---
name: bug-off-by-one-boundary-errors
description: Prevent, detect, and test off-by-one, boundary, rounding, date/time-zone, and floating-point errors. Use when loops skip or repeat an item, pagination misses rows, dates are wrong across time zones/DST, money totals are off by cents, or array index out-of-bounds occurs.
---

# Common Bug #5: Off-by-One & Boundary Errors

## Where they hide
- Loops and slices: `<` vs `<=`, inclusive/exclusive end, zero vs one-based index.
- Pagination: page start/offset math, last page, empty page.
- Ranges: date ranges "from-to" inclusive?, week/month/year edges, **time zones and DST**, leap years.
- Floating-point: `0.1 + 0.2 != 0.3`; money rounding.
- String/array length vs last index, Unicode (characters vs bytes vs code points; Arabic combining marks, emoji).
- Integer overflow/underflow, division by zero, empty input.

## Prevention
- Use **half-open intervals** `[start, end)` consistently and document them.
- Prefer iterators/`for..of`/`map`/slicing helpers over manual index math; use `range()`/`.length - 1` carefully.
- **Money**: integers in minor units (cents/piasters) or Decimal types; define rounding mode (banker's vs half-up) once.
- **Time**: store UTC, convert at the edges, use a proper library (`Temporal`, `java.time`, `luxon`, `pendulum`); never do manual 24h math across DST; compare dates, not timestamps, for "day" logic.
- Name boundaries explicitly (`MAX_PAGE_SIZE`), validate inputs and clamp.
- Unicode-aware string APIs (`Intl.Segmenter`, grapheme libs).

## Tests: the boundary checklist
For any limit N test: **0, 1, N-1, N, N+1**, empty collection, single item, max/min values, negative values, first/last page, leap day (Feb 29), month-end (Jan 31 + 1 month), DST changes, midnight, UTC offsets, very long strings, emoji/Arabic text.
```py
@pytest.mark.parametrize("n,expected", [(0,[]),(1,[1]),(5,[1,2,3,4,5])])
def test_range_inclusive(n, expected): assert make_range(n) == expected
```
Add property-based tests (Hypothesis, fast-check) to explore edges automatically.
