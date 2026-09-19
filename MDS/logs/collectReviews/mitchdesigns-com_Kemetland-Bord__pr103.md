# mitchdesigns-com/Kemetland-Bord #103 — refactor(locations): Replace many-to-many display relations with direct foreign keys

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Kemetland-Bord/pull/103
- **اتعمل:** 2026-02-09T13:44:41Z · **آخر تحديث:** 2026-02-15T09:01:48Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2026-02-11T15:09:12Z
@nadermohamed1998 
plz run this after merge 

```

-- 1. Sync States to Display States
-- Insert display states for states that DON'T have a linked display_state_id
INSERT IGNORE INTO display_states (display_name, created_at, updated_at)
SELECT DISTINCT name, NOW(), NOW()
FROM states s
WHERE display_state_id IS NULL
AND name NOT IN (SELECT display_name FROM display_states);

-- Update display_state_id on states table
UPDATE states s
JOIN display_states ds ON s.name = ds.display_name
SET s.display_state_id = ds.id
WHERE s.display_state_id IS NULL;


-- 2. Sync Cities to Display Cities
-- Insert display cities for cities that DON'T have a linked display_city_id
INSERT IGNORE INTO display_cities (display_name, created_at, updated_at)
SELECT DISTINCT name, NOW(), NOW()
FROM cities c
WHERE display_city_id IS NULL
AND name NOT IN (SELECT display_name FROM display_cities);

-- Update display_city_id on cities table
UPDATE cities c
JOIN display_cities dc ON c.name = dc.display_name
SET c.display_city_id = dc.id
WHERE c.display_city_id IS NULL;
```

### yossef-ashraf-MD · 2026-02-12T09:42:28Z
@nadermohamed1998
Good morning, Nader.
The “Delete Action” for State and City has been added and is working well.
