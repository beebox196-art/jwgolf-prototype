# BRIEF — JWGolf: Logo integration + booking URLs + FOC fitting

**Date:** 2026-10-28
**Task ID:** T-JWGOLF-LOGO-BOOKING
**Trigger:** James replied 28 Oct 13:00 (two emails, cc Adam) answering the blocking questions.
**Tier:** Standard (multi-file, visible component change, client-facing)

---

## What James provided (verbatim)

### Booking URLs — ANSWERED IN FULL
```
Book In Person   - https://app.acuityscheduling.com/schedule.php?owner=34607297&appointmentType=category:Coaching%20with%20James%20Whitaker
Book Custom Fitting - https://app.acuityscheduling.com/schedule.php?owner=34607297&appointmentType=77700214
Book Online Lesson  - https://skillest.com/@james-whitaker
```

### Pricing — ANSWERED
> "Lose the fittings prices and promote that its FOC"

→ Remove all fitting tier prices (£250/£150/£120/£100) and packages (£250/mo, £675 three-month).
→ Explicitly promote fitting as **FOC (free of charge)**.

> "Thanks this is brilliant work, looking forward to seeing the update"

### Logo — ATTACHED
`IMG_0720.jpeg`, 1320×1055, 144dpi, JPEG, `description: Screenshot`, no alpha.
White script "Whitaker" + sans "Golf" wordmark, white abstract swing-figure mark with ball, on solid black.

---

## Work items

### 1. Booking links (blocking → unblocked)
Wire `src/lib/booking.ts` to the three URLs above.
- The in-person URL uses an **Acuity category** (`appointmentType=category:Coaching with James Whitaker`), not a single type ID. Verify it resolves and shows the intended set.
- Online lesson is **Skillest** — a third-party platform, not Acuity. Confirm link opens James's Skillest profile.
- Must be URL-encoded correctly (`%20` for spaces in the category slug).

### 2. Fitting = FOC
- Strip remaining fitting/package prices sitewide (already largely done in `5b49055` — verify zero remain).
- Change fitting copy across home / custom-fitting / lessons to state **free of charge / FOC** clearly and repeatedly (it's now the hook).
- Keep `priceRange` JSON-LD honest.

### 3. Logo integration
**Conflict to resolve first (DECISION REQUIRED):**
The logo says **"Whitaker Golf"**. The site is branded **"One Clear Fix Golf Coaching"** in `<title>`, schema `name`, and 23 copy instances.

Do NOT silently rebrand. Options:
- (a) Logo mark in header + keep "One Clear Fix" as the *method* name, not the brand name
- (b) Full alignment: brand = Whitaker Golf, "One Clear Fix" demoted to method
- (c) Header shows logo only; wordmark text removed

**Technical constraint:** the source is a 1320×1055 JPEG **screenshot** with baked black background, JPEG ringing and grey halo on edges. It is NOT a usable production asset for a header:
- No alpha → black box will show against the header's `bg-black/70` blur
- 1320×1055 total canvas; the lockup occupies a fraction of that → effective resolution at a 40px header height is low
- Edges will look soft/muddy at retina density

**Therefore:** do not `<img>` this file into the header as-is. Either
- recreate the lockup in SVG/CSS to match (mark redrawn as vector + script face), or
- use it as the reference to build a clean asset, and keep the raster only for contexts where a photo-like logo is acceptable.

**Ask James for the vector** (SVG/AI/EPS/PDF) — that is the correct long-term fix and costs him one email.

---

## Acceptance criteria
1. All three booking buttons resolve to the exact URLs, each landing on the right destination (verified by fetching each and reading the page).
2. `grep -r '£' src/` returns no fitting or package prices; fitting described as FOC in visible copy on 3 pages.
3. Header renders a logo lockup that is crisp at 1x and 2x, no visible black rectangle, no muddy edges.
4. `tsc --noEmit` clean, `next build` clean, 0 DOM overlaps at 375/768/1440.
5. Not committed/deployed until reviewed.

## Out of scope
Deployment, the Christmas gift range, anything on `/lessons` pricing beyond fitting removal.
