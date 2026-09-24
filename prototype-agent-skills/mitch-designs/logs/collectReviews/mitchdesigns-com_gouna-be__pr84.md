# mitchdesigns-com/gouna-be #84 — Hotfix/catering about field names update

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/gouna-be/pull/84
- **اتعمل:** 2025-09-24T16:49:51Z · **آخر تحديث:** 2025-09-25T09:41:19Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 1 في المحادثة
- **المراجعين:** yossef-ashraf-MD

---

## كومنتات المحادثة

### yossef-ashraf-MD · 2025-09-24T16:52:16Z
plz run 

-- 🏷️ gouna_catering_about_page
ALTER TABLE `gouna_catering_about_page`
  CHANGE `hero_img` `hero_image` VARCHAR(255) NULL,
  CHANGE `mobile_hero_image` `hero_image_mobile` VARCHAR(255) NULL,
  CHANGE `seo_twitter_image` `twitter_og_image` VARCHAR(255) NULL;

-- 🏷️ gouna_catering_about_page_details
ALTER TABLE `gouna_catering_about_page_details`
  ADD COLUMN `seo_title` VARCHAR(255) NULL AFTER `body_headline`,
  ADD COLUMN `seo_description` TEXT NULL AFTER `seo_title`,
  CHANGE `seo_twitter_keyword` `twitter_og_title` VARCHAR(255) NULL,
  CHANGE `seo_twitter_description` `twitter_og_description` TEXT NULL;
