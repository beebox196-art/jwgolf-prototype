# BRIEF — Homepage Sales Reset (James's 27 Oct feedback)

**Task:** T-JWGOLF-HOMEPAGE-RESET · **Tier:** Standard · **Gate:** graph (multi-file) · **Repo:** `/Users/openclaw/Projects/JWGolf-Prototype` · branch `main`

Read `STATUS.md` first. This brief is authoritative for this build. Where the brief and the existing code disagree, the brief wins.

---

## 0. Why

James replied 27 Oct 10:36 + 12:08 (two emails, IDs 3596 + 3608). His feedback, verbatim intent:

1. **No prices displayed on the page.** Instead, three booking banners the customer presses:
   `Book In Person Lesson` · `Book Custom Fitting` · `Book Online Lesson`
2. **Leeds & District coach** — take off the homepage (it's a past achievement).
3. **Brain ops** — take off the homepage; give it its own page so he can build momentum around events next year.
4. **Titleist Ambassador** — take off the homepage; it belongs on a **direct Custom Fit page** where he can talk about it.
5. **Homepage must be more jazzy and sales orientated, with links.**

He is also sending (separately) a "real overview of the website — focus on the future, not the past", plus photos. Do NOT wait for it; build the structure now so his later copy drops in.

---

## 1. HARD CONSTRAINTS

- **Do not invent any price.** All pricing comes off public pages (see §3). The ONLY prices that may appear anywhere public are the three verified live booking prices in §2.
- **Do not invent a URL path, claim, testimonial, statistic, venue name or event.** No `[placeholder]` left in rendered output. Unverified things are omitted, not faked.
- **Preserve the premium feel.** Black / gold, Playfair + Inter, cinematic photography, existing component vocabulary (`CrystalCard`, `GoldButton`, `ScrollReveal`, `BlurText`, `AuroraBackground`, `LineIcon`, `InstagramIcon`). "Jazzy" and "sales orientated" means: stronger hierarchy, bigger imagery, obvious next action at every scroll depth — not neon, not clutter, not a new design system.
- **Surgical.** Every changed line traces to this brief. Don't reformat untouched code. Don't delete unrelated dead code — mention it.
- **Accessibility + no regressions:** text contrast must hold, all interactive elements keyboard reachable, no horizontal overflow at 375 / 414 / 768 / 1024 / 1280 / 1440.

---

## 2. VERIFIED BOOKING FACTS (pulled live from Acuity today — use as-is)

Owner `34607297`. All three live on James's own calendar `calendarID=11430771`, confirmed by live fetch of `https://app.acuityscheduling.com/schedule.php?owner=34607297&calendarID=11430771` (resolves to `.../schedule/3e8e68bd/?calendarIds=11430771`, page title "Schedule Appointment with Oulton Hall Academy").

| Banner | Acuity appointment type | ID | Duration | Price |
|---|---|---|---|---|
| Book In Person Lesson | 30-Minute Lesson | `73638935` | 30 min | £30 |
| Book In Person Lesson (`flagship`) | 60-Minute Lesson | `73638943` | 60 min | £60 |
| Book Custom Fitting | FREE TrackMan Custom Fitting | `77700214` | 30 min | FREE |
| Book Online Lesson | **DOES NOT EXIST IN ACUITY YET** | — | — | — |

Canonical links (use exactly these):

```
IN_PERSON    https://app.acuityscheduling.com/schedule.php?owner=34607297&calendarID=11430771&appointmentTypeId=73638943
IN_PERSON_30 https://app.acuityscheduling.com/schedule.php?owner=34607297&calendarID=11430771&appointmentTypeId=73638935
FITTING      https://app.acuityscheduling.com/schedule.php?owner=34607297&calendarID=11430771&appointmentTypeId=77700214
ONLINE       (none — see §3.3)
```

**Single source of truth:** create `src/lib/booking.ts` exporting these as named constants plus a `BOOKING` object; every booking link in the site imports from it. No hardcoded Acuity URL strings anywhere else afterwards (all 6 existing occurrences in `layout.tsx`, `page.tsx`, `contact/page.tsx` must be replaced).

---

## 3. WHAT CHANGES, PAGE BY PAGE

### 3.1 `src/lib/booking.ts` (new)
Named constants per §2 + one helper for the online-lesson enquiry (WhatsApp / email, prefilled). TypeScript, no dependencies.

### 3.2 `src/app/page.tsx` — HOMEPAGE (the main piece of work)

**Keep:** hero headline "Your Golf Game Is One Clear Fix Away", the One Clear Fix method block, the WhatsApp free-assessment mechanic, Instagram block, photography.

**Remove from homepage entirely:**
- `Titleist Ambassador` in the hero overline (line ~38-40) → replace with something factual he still owns, e.g. `PGA Professional · Oulton Hall Academy`.
- `Leeds & District Union Head Coach` — from hero sub-line *and* the social-proof bar (the "Leeds" cell).
- `5 brain surgeries` from the hero sub-line.
- The whole **Resilience quote section** (~line 470-495) from the homepage — that story moves to `/story`.
- `Brain ops` / `epilepsy` / `resilience` language anywhere else on the homepage.
- `Titleist Ambassador` + `Leeds Head Coach` from the **Credentials grid** (~line 530). Replace with: **PGA Professional**, **Oulton Hall Academy (Head of Academy)**, **TrackMan Fitted**, **50+ European Tour Pros Fitted**. → the last one is on hold pending James's yes/no (see §6) — build it as **`PROS_CLAIM_ENABLED = false`** in one place so it's a one-line flip.
- **`Titleist`** must not appear anywhere on the homepage.

**Add / restructure — the sales spine.** Homepage section order becomes:

1. **Hero** — full-bleed image (already there). H1 unchanged. Under it one crisp factual line + one primary CTA `Book In Person Lesson` + secondary `See All Coaching`. Overline: `PGA Professional · Oulton Hall Academy, Leeds`.
2. **Three booking banners** (immediately under the hero, above the fold-ish on desktop). This is the spine of James's feedback — make it the most visually prominent block on the page after the hero. Three large cards, dark glass over imagery, each with: service name, one-line benefit, duration/format, price, and a full-width gold CTA. Links from `booking.ts`. Do not use emoji glyphs as the visual anchors.
   - *Book In Person Lesson* — "Face to face at Oulton Hall. TrackMan data, one clear fix, a plan you can practise." → £60 / 60 min
   - *Book Custom Fitting* — "Find the equipment that actually suits your swing." → FREE / 30 min
   - *Book Online Lesson* — "Send your swing, get your fix back by video." → CTA = WhatsApp/email enquiry (see §3.3)
3. **The Problem → One Clear Fix method** — keep, tighten copy. No brain-ops framing; keep it about swing-thought overload.
4. **Services grid** — keep the four cards but point every card's CTA at the matching booking banner link, not at `/contact#...`.
5. **Proof band** — replace credential tiles with a compact proof strip: Press (Today's Golfer · National Club Golfer · Golfshake), Venue (Oulton Hall), PGA Professional, TrackMan. All factual, all still true, none of it the three things he removed.
6. **Testimonials** — Mark Speight featured card stays (real client, verbatim). The three unverified cards (Mark Thompson / Sarah Johnson / Tom Williams) are **hidden behind a single `TESTIMONIALS_VERIFIED = false` flag** (filter at render, code retained) — see §6.
7. **Free swing assessment / WhatsApp** — keep, it's the best top-of-funnel asset on the site.
8. **Instagram** — keep.
9. **Final CTA band** — the three booking routes again, compact.

Delete: the standalone "Coaching Services" overline/section header duplication if it makes the page feel long; you have judgement here. Page should feel *shorter and punchier*, not longer.

### 3.3 Online booking — the honest route (no invented link)

There is **no online-lesson appointment type in Acuity**. Do not fabricate one and do not point it at the in-person type (that would take a real booking into the wrong diary slot).

`Book Online Lesson` must resolve to:
- A prefilled WhatsApp deep link: `https://wa.me/447810647976?text=...` ("Hi James, I'd like to book an online lesson…")
- A prefilled `mailto:james@jwgolf.co.uk?subject=Online%20Lesson%20Enquiry`

…OR — preferred if you can make it clean — an `/contact#online` section that is now a *proper enquiry block* rather than a price list. Pick one, build it once in `booking.ts`, use it everywhere.

### 3.4 `src/app/lessons/page.tsx`

- **Remove every price and price table.** No £ figures, no "Save £140 (28% off)", no "£250/month", no "£675", no £250/£150/£120/£100 fitting tiers, no £50/£25/£120/£360/£120. The word FREE may only appear for the **Custom Fitting** service (that one is verified live).
- Every "Book …" CTA routes to the matching `booking.ts` link.
- The two `{/* CONFIRM WITH JAMES: … */}` comments are resolved by this brief — delete them (pricing removed entirely, so the conflict is moot).
- Keep the method, the process, the "which is right for me" comparison (James's original GEO request) — as a comparison of *fit*, not of price.
- FAQ: keep, rewrite the "how quickly will I see improvement" / pricing-adjacent answers so none of them quote a number.

### 3.5 `src/app/about/page.tsx`

- **Strip the homepage-bound past framing from About's top of page:** hero sub-line "journey from 5 brain surgeries to…" → future-facing version ("PGA Professional at Oulton Hall Academy — building better golfers, one clear fix at a time"). The full resilience story **stays on About** (it is the long-form version, and `/story` cross-links here) — but it must be reachable via `/story` and must not be the *headline* proposition.
- **Leeds & District Head Coach**: demote from a career-highlight card to one line in the timeline/history. Not a headline credential.
- **Titleist Ambassador**: remove from About's headline credentials; it belongs on `/custom-fitting` (§3.6). Keep the *fact* of equipment fitting expertise, minus the ambassador framing, unless James later says otherwise.
- Career-highlights grid: re-order so forward-looking, still-true items lead (PGA Professional, Oulton Hall Academy, 50+ Tour pros fitted [flag], Press). Past roles (Belfry, Moor Allerton, Howley Hall, Leeds & District) fall into a "Previously" line.

### 3.6 `src/app/custom-fitting/page.tsx` (NEW)

Direct custom-fit landing page. Purpose: the Titleist conversation lives here.
- Hero: custom fitting at Oulton Hall Academy, TrackMan, image-led.
- **Titleist Ambassador** belongs here (with the accurate caveat: confirm current vs historical — STATUS.md open item 2 — so write it as `Titleist Ambassador` only if you can support it; otherwise `Titleist-fitting background` and flag in the commit message).
- What's measured: length, lie, loft, shaft flex/weight, grip — matched to swing.
- Why fitting is free when clubs are bought through him.
- 50+ European Tour pros fitted — gated by the same §6 flag.
- CTA: `Book Custom Fitting` → `BOOKING.FITTING`.
- Add to `src/app/sitemap.ts` and the nav? **Nav:** yes — add `Custom Fit` between Lessons and Contact (desktop) and to the mobile menu if one exists. Keep labels short.

### 3.7 `src/app/story/page.tsx` (NEW) — "momentum for events next year"

His words: *"Brain ops take off homepage and have its own page so I can build momentum about events next year."* So this is a **story + events** page, not just a copy-paste of About.
- Bring the resilience narrative across from About (move the long-form content here; About keeps a 2-3 sentence link-out).
- Add a clearly-structured **Events** block for what's coming — but **do not invent events**. Build the section with a single editable data array at the top of the file (`const EVENTS: Event[] = []`) with a graceful empty state ("New dates being announced — follow @jwhitaker_golf for first access") and a WhatsApp/email "register interest" CTA. When James sends event details, it's a data edit, nothing more.
- CTA at the end: book a lesson (the three banners).

### 3.8 `src/app/layout.tsx`

- All booking links → `booking.ts` constants.
- Nav: add `Custom Fit`.
- Metadata: description currently leads with "Titleist Ambassador, 50+ Tour Pros fitted, Leeds & District Head Coach" — rewrite future-facing: `PGA Professional golf coaching at Oulton Hall Academy, Leeds. One-to-one lessons, online coaching and custom club fitting.` Keep it under ~155 chars for the meta description.
- `StructuredData.tsx`: check the JSON-LD for the same three claims and update to match (organisation/person description, `jobTitle`, `works`). Also add `CustomFit` as a service in the schema if services are listed.

### 3.9 `src/app/contact/page.tsx`

- Remove any prices (there are fitting/online amounts in the forms' surrounding copy — check).
- All book links → `booking.ts`. Keep `#booking` / `#online` / `#fitting` / `#playing` anchors alive — other pages and past emails may link to them; if a section's content changes, keep the anchor.

### 3.10 `src/app/sitemap.ts`
Add `/custom-fitting` and `/story`.

---

## 4. DEFINITION OF DONE (verifiable)

1. `grep -rn "£" src/app/page.tsx src/app/lessons/page.tsx src/app/about/page.tsx src/app/contact/page.tsx src/app/custom-fitting/page.tsx` → **zero results**, except the three verified amounts if you choose to show price on the booking banners (£60, £30, FREE). Recommended: show them — he asked for banners, and a booking banner without a price is a worse banner. Every £ must trace to §2.
2. `grep -rin "titleist" src/app/page.tsx` → **zero**. `grep -rin "leeds & district\|Leeds Head Coach" src/app/page.tsx` → **zero**. `grep -rin "brain surger\|epilep" src/app/page.tsx` → **zero**.
3. `grep -rn "acuityscheduling" src/` → **only** `src/lib/booking.ts`.
4. `npx tsc --noEmit` clean; `npm run build` clean (7 static pages incl. `/custom-fitting`, `/story`).
5. Puppeteer screenshots at 390 / 768 / 1280 / 1440 of `/`, `/lessons`, `/custom-fitting`, `/story`, `/about`, `/contact` — no horizontal overflow, no overlapping text, hero and banner block legible over imagery.
6. Every CTA on `/`, `/lessons`, `/custom-fitting` resolves to a real destination: HTTP 302→200 for the three Acuity links (with `appointmentTypeId`), `wa.me`/`mailto` for online.
7. Keyboard tab-through reaches every banner CTA; visible focus ring.
8. Lighthouse-ish sanity: `next build` first-load JS on `/` must not grow materially (state the before/after numbers).

---

## 5. WHAT NOT TO DO

- Don't touch the Brand Pack or the 30-day plan docs.
- Don't change Vercel config, domain, or deploy secrets.
- Don't "improve" `/lessons` copy beyond what this brief requires.
- Don't add a pricing page "in case" — James explicitly wants no prices visible.
- Don't remove the `TESTIMONIALS_VERIFIED` / `PROS_CLAIM_ENABLED` code, only their effect.

## 6. TWO FLAGS KEPT IN CODE (do not silently publish these)

| Flag | Default | Meaning |
|---|---|---|
| `TESTIMONIALS_VERIFIED` | `false` | Hides Mark Thompson / Sarah Johnson / Tom Williams. STATUS.md open item 1 — provenance never confirmed. Keep the code; render filters on the flag. |
| `PROS_CLAIM_ENABLED` | `false` until James answers | The "50+ European Tour Professionals fitted" claim. Asked 25 Oct, not yet answered. `false` = claim absent sitewide (homepage, about, custom-fitting, JSON-LD). One-line flip when he confirms. |

Both live in `src/lib/booking.ts` (or `src/lib/site-flags.ts` if you prefer) with a comment naming the open question and its date.

## 7. OUT OF SCOPE / LATER

- Event dates, photos from James, his "real overview" copy — arriving separately.
- Google Business Profile — he's doing that himself this week.
- Testimonial provenance, Nike vs Titleist ambassador status, venue confirmation — awaiting James.
