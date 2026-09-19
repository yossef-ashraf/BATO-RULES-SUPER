# mitchdesigns-com/Ecral-be #1401 — Add filter to exclude unavailable vehicles in rental bookings

- **الحالة:** closed
- **الرابط:** https://github.com/mitchdesigns-com/Ecral-be/pull/1401
- **اتعمل:** 2026-08-18T15:40:43Z · **آخر تحديث:** 2026-08-19T08:26:36Z
- **الكومنتات:** 0 ملخّص مراجعة، 0 على الكود، 2 في المحادثة
- **المراجعين:** qodo-code-review[bot], yossef-ashraf-MD

---

## كومنتات المحادثة

### qodo-code-review[bot] · 2026-08-18T15:40:50Z
### Qodo reviews are paused for this user.

Troubleshooting steps vary by plan [Learn more →](https://docs.qodo.ai/subscription-plans#what-you%E2%80%99ll-see-when-reviews-are-paused)


**On a Teams plan?**
Reviews resume once this user has a paid seat *and* their Git account is linked in Qodo.
[Link Git account →](https://docs.qodo.ai/subscription-plans#linking-a-git-account)

**Using GitHub Enterprise Server, GitLab Self-Managed, or Bitbucket Data Center?**
These require an Enterprise plan - Contact us
[Contact us →](https://docs.qodo.ai/qodo-support#support)

### yossef-ashraf-MD · 2026-08-18T15:50:16Z
@nadermohamed1998 

# Rental & Limo Vehicle Availability Logic

Worked examples showing how the system decides whether a Rental or Limo class is "available" for a given search period/date, after fixing the bug where classes with zero actually-available vehicles were still shown.

## Core idea

The system never asks "does this class have a booking?" — it asks: **"Does at least one specific vehicle in this class have no real conflicting booking during the search period?"**

- Any booking with an **actually assigned vehicle** whose dates overlap the search period → that specific vehicle is excluded.
- Any booking that **doesn't have a vehicle assigned yet** (`vehicle_id = NULL`) → completely ignored in the availability calculation, regardless of its status or dates.
- The total number of bookings on a class is irrelevant to the result — what matters is how many specific vehicles remain free.

---

# Example 1: Rental (continuous date range)

## Setup

- Class **SUV**: 3 vehicles (V1, V2, V3)
- Class **Sedan**: 1 vehicle only (S1)

## All bookings

| # | Class | From - To | Status | Vehicle assigned? |
|---|---|---|---|---|
| 1 | SUV | Aug 20 → Aug 25 | confirmed | Yes, V1 |
| 2 | SUV | Sep 13 → Sep 17 | confirmed | Yes, V2 |
| 3 | Sedan | Aug 20 → Aug 25 | confirmed | Yes, S1 |
| 4 | Sedan | Sep 13 → Sep 17 | in-review | No, not yet |
| 5 | SUV | Aug 18 → Aug 22 | confirmed | Yes, V1 |
| 6 | SUV | Aug 21 → Aug 23 | in-review | No, not yet |
| 7 | SUV | Jul 5 → Jul 10 | confirmed | Yes, V2 |
| 8 | Sedan | Aug 19 → Aug 24 | confirmed | Yes, S1 |
| 9 | Sedan | Jan 10 → Jan 12 | cancelled | Yes, S1 |

> **Side note:** bookings 1 and 5 both assign V1 to two overlapping windows (Aug 20-25 and Aug 18-22), and the same happens with bookings 3 and 8 on S1 (Aug 20-25 and Aug 19-24). This double-assignment wouldn't happen in a real system, but it doesn't change the outcome — the system only needs to know "V1 is busy" once, not how many times.

## Search 1: Aug 20 → Aug 25

### Class SUV

| Booking | Overlaps Aug 20-25? | Effect |
|---|---|---|
| 1 (Aug 20→25, V1) | ✅ | V1 excluded |
| 2 (Sep 13→17, V2) | ❌ | irrelevant |
| 5 (Aug 18→22, V1) | ✅ | V1 excluded again (same vehicle) |
| 6 (Aug 21→23, no vehicle) | ✅ | **fully ignored** (no vehicle_id) |
| 7 (Jul 5→10, V2) | ❌ | irrelevant |

**Result:** only V1 is excluded. V2 and V3 remain free → **SUV shows up**.

### Class Sedan

| Booking | Overlaps Aug 20-25? | Effect |
|---|---|---|
| 3 (Aug 20→25, S1) | ✅ | S1 excluded |
| 4 (Sep 13→17, no vehicle) | ❌ | irrelevant (different dates) |
| 8 (Aug 19→24, S1) | ✅ | S1 excluded again (same vehicle) |
| 9 (Jan 10→12, cancelled) | ❌ | irrelevant (cancelled + different dates) |

**Result:** the class's only vehicle (S1) is excluded → **Sedan does not show up**.

## Search 2: Sep 13 → Sep 17

### Class SUV

| Booking | Overlaps Sep 13-17? | Effect |
|---|---|---|
| 1 (Aug 20→25, V1) | ❌ | irrelevant |
| 2 (Sep 13→17, V2) | ✅ | V2 excluded |
| 5 (Aug 18→22, V1) | ❌ | irrelevant |
| 6 (Aug 21→23, no vehicle) | ❌ | irrelevant |
| 7 (Jul 5→10, V2) | ❌ | irrelevant |

**Result:** only V2 is excluded. V1 and V3 remain free → **SUV shows up**.

### Class Sedan

| Booking | Overlaps Sep 13-17? | Effect |
|---|---|---|
| 3 (Aug 20→25, S1) | ❌ | irrelevant |
| 4 (Sep 13→17, no vehicle) | ✅ | **fully ignored** (no vehicle_id) |
| 8 (Aug 19→24, S1) | ❌ | irrelevant |
| 9 (Jan 10→12, cancelled) | ❌ | irrelevant |

**Result:** nothing counts against S1 for this period (booking 4 was ignored since it has no vehicle). S1 is genuinely free → **Sedan shows up**.

## Summary

| Class | Search Aug 20-25 | Search Sep 13-17 |
|---|---|---|
| SUV | ✅ Shows (V2, V3 free) | ✅ Shows (V1, V3 free) |
| Sedan | ❌ Doesn't show (S1 busy) | ✅ Shows (S1 genuinely free) |

The same class (Sedan) shows or disappears depending on the exact search dates, not on "does it have a booking somewhere." Bookings from unrelated periods (July, January) or bookings without an assigned vehicle are ignored entirely as long as their dates don't overlap the requested search window, or they simply have no vehicle assigned yet.

---

# Example 2: Limo (single date per trip, not a continuous range)

## Setup

Limo class "Standard Limousine" (id=2) has 2 vehicles at the Nasr City office: **L1 (id=243)** and **L2 (id=244)**.

## Booking: a round trip — one booking, two trips

| Trip | Date | Status | Vehicle |
|---|---|---|---|
| Trip A (outbound) | May 10 | pending | L1 |
| Trip B (return) | May 15 | pending | L1 |

The same vehicle (L1) is assigned to both trips, since it's the same car doing the pickup and the drop-off.

## The key difference from Rental

Rental works on a **continuous date range**: a vehicle booked from the 20th to the 25th is considered "busy" every single day in between.

Limo is fundamentally different: each trip has **only one date** (a specific day), and the search itself is also for **a single date** — there's no "from - to" in Limo. The check happens **day by day**, not over a stretched-out range.

## Result across 3 different search dates (verified against real data)

| Search date | Free vehicles | Why |
|---|---|---|
| **May 10** (Trip A's day) | L2 only | L1 is busy with the outbound trip |
| **May 12** (a day with no trip at all) | **Both L1 and L2** | L1 has no trip on this specific day |
| **May 15** (Trip B's day) | L2 only | L1 is busy with the return trip |

## The key insight

Even though the booking logically "spans" May 10 to May 15 (the whole trip duration), vehicle L1 is **not considered busy on May 12** — because there's no actual trip for it on that specific day. The system only looks at days that have a real `pending` or `in-progress` trip, not "the whole booking period" the way Rental does.

Since this class has two vehicles, it showed up on all three test dates (L2 was always free). If the class had only one vehicle, it would have disappeared on May 10 and May 15, and shown up exactly on May 12.
