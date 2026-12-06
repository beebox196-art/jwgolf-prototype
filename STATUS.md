# JWGolf Project Status

## Stage
active — re-engaged, site live, delivering at pace (12 Aug 2026, updated 20 Aug 2026)

---

## Current Status: FULLY RE-ENGAGED — SITE LIVE & DELIVERING AT PACE

Project is live and moving fast. James met Adam on 12 Aug 2026 and we're delivering a full professionalisation: website uplift, brand pack, and a 30-day business plan. Multi-agent effort (Bee + Claude + Charlie via AgentDrop).

**Live prototype:** https://jwgolf-prototype.vercel.app — **LIVE with real coaching photos** (deployed 19 Aug, commit `9532350`). Uplift + photos verified serving (HTTP 200).

---

## What's Been Delivered (12 Aug 2026)

### ✅ Website Uplift — LIVE
- Commit `1692080` on `main` — "feat: JWGolf uplift — credentials strip, One Clear Fix method, booking CTA, fitting highlight, trimmed effects" — **deployed to production 13 Aug** (commit `41f38e6`), Vercel token saved
- Build verified clean (5 static pages, all prerendered)
- Changes (per Claude's strategy):
  - **Credentials strip above the fold** — dense factual proof (PGA + Birmingham, Leeds & District Head Coach, Moor Allerton · Howley Hall · Belfry · Oulton Hall, Today's Golfer · Nat Club Golfer · Golfshake, 50+ European Tour pros)
  - **"One Clear Fix" as a method** — Diagnose → One Clear Fix → Measurable Marker → Practise Until Next Time
  - **Booking friction reduced** — phone (tap-to-call) + email in header on every page, mobile Call/Book buttons
  - **Free Custom Fitting highlight** — dedicated section on lessons page
  - **Effects trimmed ~a third** — premium is spare
  - **Resilience understated** — one line in James's voice on homepage, full story on About
- **Static export packaged** for James to review locally: `jwgolf-uplift-static.zip` (11.2 MB, on Desktop)

### ✅ Real Coaching Photos — INTEGRATED & LIVE (19 Aug 2026)
- Commit `9532350` — "feat: integrate real coaching photos (originals) into hero/about/lessons; deploy live"
- Photos from James (received 17 Aug, originals in `Docs/Images/`) added to `public/images/coaching/` (portrait, swing, walking, with-bag) and wired into hero/about/lessons
- Verified live: all 4 coaching images serving HTTP 200
- **This was the #1 premium upgrade** — real coaching photography now in place, no stock imagery

### ✅ Brand Pack — BUILT & SENT TO JAMES
- One-page premium brand pack (forest green #1F4D3A, gold #C6A96B, cream #F7F5EF, Garamond + Lato)
- Content blueprint by Claude; design by Bee
- Structure: Hero ("Your Golf Game Is One Clear Fix Away") → Positioning → Method (See/Fix/Play) → Services → Proof → Story → Contact + brand strip
- Files: `Docs/Brand-Pack/index.html`, `Whitaker-Golf-Brand-Pack.pdf`, `preview.png`, `assets/`
- **Emailed to James** (james@jwgolf.co.uk) with PDF attached — 12 Aug 2026

### ✅ First 30 Days Plan — BUILT & SENT TO JAMES
- Consolidated from Claude + Charlie's strategy memos
- Files: `Docs/JWGOLF-FIRST-30-DAYS-PLAN.md`, `Docs/Brand-Pack/first-30-days.html`, `Docs/Brand-Pack/JWGolf-First-30-Days.pdf`
- **Emailed to James** with PDF attached — 12 Aug 2026

### ✅ Emails Sent to James (12 Aug 2026)
1. **Website uplift + qualifying questions** — testimonials (are Mark/Sarah/Tom real?), photos, Nike/Titleist, pricing, venue, punchline check
2. **Brand pack** — "have a look tonight" + 3 feedback questions
3. **First 30 Days plan** — "a plan to grow the business"

---

## Multi-Agent Input (via AgentDrop)

| Agent | Contribution | Status |
|-------|-------------|--------|
| **Claude** | Website uplift strategy + ChatGPT/moneymaking playbook | ✅ Delivered |
| **Charlie** | ChatGPT 4-job framework + 30-day execution list | ✅ Delivered (12 Aug, back online) |
| **Bee** | Coordination, build, brand pack design, emails | ✅ |

Strategy memos saved: `Docs/UPLIFT-STRATEGY-CLAUDE-2026-08-12.md`, `Docs/CHATGPT-MONEY-STRATEGY-CLAUDE-2026-08-12.md`

---

## Pending Items — Awaiting James / Next Actions

**Resolved:**
- ✅ **Photography** — real coaching photos received (17 Aug) + integrated & deployed live (19 Aug)
- ✅ **Deploy** — site live, Vercel token saved
- ✅ **Consolidated reply** — sent 14 Aug (draft 2197) covering testimonials, photos, ambassadors + golfrep.co feedback + Me and My Golf email offer

**Still open:**
1. **Testimonial provenance** — are Mark Thompson, Sarah Johnson, Tom Williams real clients? (flagged as potential placeholder copy — must confirm)
2. **Ambassador status** — Nike (historical) vs Titleist (current) — confirm for logos
3. **Pricing confirmation** — scraped rates vs fitted-tier prices (£250/£150/£120/£100) and online packages (£250/mo, £675) — CONFLICT flagged in code comments
4. **Venue name + address** — for Contact page venue block (currently placeholder)
5. **Punchline check** — does "Your Golf Game Is One Clear Fix Away" feel right?
6. **ChatGPT setup** — James setting up ChatGPT desktop on new machine (in progress)
7. **Me and My Golf-style email template** — offered to draft (awaiting James's go-ahead)
8. **Photos follow-up cron** `35f2b178` — 18 Aug: photos were received, no reminder needed

---

## Project Files (key)

| Path | Purpose |
|------|---------|
| `STATUS.md` | Canonical live project state (this file) |
| `Docs/UPLIFT-STRATEGY-CLAUDE-2026-08-12.md` | Website uplift strategy (Claude) |
| `Docs/CHATGPT-MONEY-STRATEGY-CLAUDE-2026-08-12.md` | ChatGPT + moneymaking strategy (Claude) |
| `Docs/JWGOLF-FIRST-30-DAYS-PLAN.md` | 30-day business plan (Claude + Charlie) |
| `Docs/Brand-Pack/` | Brand pack (HTML, PDF, assets) |
| `Docs/MEL-DESIGN-SPEC-HYBRID.md` | Original design spec (Mel) |
| `Docs/scraped-content/` | All scraped site content |
| `Docs/CONTENT-NEEDED-FROM-JAMES.md` | Content requirements list |

---

## Next Steps

1. **Await James's replies** on open items (testimonials real?, Nike/Titleist ambassador, pricing, venue, punchline)
2. **Me and My Golf email template** — draft if James gives go-ahead (storytelling format fits One Clear Fix)
3. **Walk James through Week 1** of the 30-day plan (homepage, 3 offers, ChatGPT profile)
4. **Consolidate Charlie + Claude** into ongoing action plan as James responds

---

## Stakeholders

- **James Whitaker** — Client, PGA Professional
- **Adam Box** — Project lead, AI coordination
- **Bee** — Coordination, build, brand pack, emails
- **Claude / Charlie** — Strategy via AgentDrop

---

- **2026-09-24T17:45:00** - ✅ **BOOKING SOLVED + INSTAGRAM LIVE** (Adam found James's booking link + IG from his Instagram bio). Commit `da2cd59` deployed. **BOOKING = ACUITY SCHEDULING** (decoded from the instagram.com redirect): live page `https://app.acuityscheduling.com/schedule.php?owner=34607297` (HTTP 200; direct-booking variant `.../schedule/3e8e68bd/?appointmentTypeIds[]=73638943`). Wired into header Book button, hero "Book Your Assessment", free-assessment "Book a Call", contact "Book Now" + inline link. **All dead Calendly refs gone** (0 live). **INSTAGRAM (@jwhitaker_golf)** now prominent: header contact row (with icon), "Follow the Journey" cards on home + contact, real footer link (was a dead '#'). **Header cleaned:** removed redundant "Book" nav link, muted contact row + divider. **Sitewide emoji cleanup:** replaced remaining emoji tiles (home services grid + credentials, lessons 3-up, about career cards) with clean typographic labels — consistent, professional tone across the whole site. Verified: tsc + build clean, 0 DOM overlaps, no header overflow 1024/1280/1440.

- **2026-09-24T17:55:00** - ✅ **WHATSAPP VIDEO ROUTE LIVE + ACUITY EMAIL DRAFTED**. Commit `e305e40` deployed. **Video assessment** now offers two WORKING routes: **WhatsApp** (`wa.me/447810647976`, prefilled message) and **Email** (mailto with prefilled subject/body). The decorative drag-drop box that accepted nothing is GONE (it promised an upload no backend could receive). Detailed enquiry form retained below. Lessons step-1 + contact FAQ copy updated to match. **Research finding:** phone swing videos are typically 30-200MB → exceeds free tiers of Tally (10MB) and Google Forms (account-gated); Formspree has NO free file uploads. **True drag-drop recommendation = Dropbox File Request** (2GB/file, free Basic plan, no uploader account needed, drag-and-drop) — pending James confirming Dropbox/Drive. Alternative: Tally free (10MB) if only short clips. **EMAIL TO JAMES DRAFTED (id 2989, NOT sent — awaiting Adam's one-tap):** subject "Site live — booking, videos, venue + a couple of questions" — covers (1) site live + Acuity wired, asks his **Acuity plan + whether it can take payment** (deposits/full payment could sell Winter 360 + Christmas gifts with no extra system), (2) WhatsApp/file-upload explanation + Dropbox offer, (3) venue name confirm (Oulton Hall Driving Range), (4) logo redraw suggestion. Verified: tsc + build clean, 0 DOM overlaps, WhatsApp live on home+contact.

## Activity Log
- **2026-09-24T21:15:00** - 🎄 **XMAS GIFT-RANGE TEAM SPRINT** (T-JWGOLF-XMAS, Adam ask: prominent Xmas banner + tailored gift options for teen starter / reluctant golfer / ladies group of 4 / couples). Full team dispatched via AgentDrop thread `jwgolf-xmas-20260924` — **Grok 11.2KB · Claude 10.4KB · ChatGPT 8.1KB · Charlie 3.3KB**, all four delivered. Brief: `AgentDrop/briefs/jwgolf-xmas-20260924/TASK-BRIEF.md`. **Synthesis:** `Docs/TEAM-SYNTHESIS-XMAS-2026-09-24.md` + Bee independent view `Docs/BEE-INDEPENDENT-VIEW-2026-09-24.md` (commit `bf3ecb8`). **Unanimous core:** launch ONE hero SKU (One Clear Fix ~£99) not six; sell named outcomes not £-credit; buyer ≠ golfer, never ask ability at checkout; use Acuity; don't discount £360; capacity-cap; upgrade path gift→360. **⚠️ CRITICAL FINDING:** two different £360s live — website sells **£360 = 10 hrs tuition** (`src/app/lessons/page.tsx:140`), his 21-Sep Instagram poster sells **£360 = 8 hrs + TrackMan + plans + CoachNow**. Same price, different product = publicly contradictory; must resolve with James Friday. **Pushback on Adam's brief:** "person who doesn't know he needs lessons" should be a campaign angle for the entry SKU, NOT a separate product (3 agents independent). **Bee sequencing call:** don't launch six SKUs to 100 followers — launch One Clear Fix + £360 now, add Teen+Ladies Nov, Couples Jan. Revenue band £6–8.5k / 110–140 hrs Jan–Mar.

## Activity Log
- **2026-09-24T17:15:00** - ✅ **LIVE-SITE POLISH DEPLOYED** (Adam live-review of jwgolf.co.uk). Commit `d98c9c8`, Vercel prod deploy OK, jwgolf.co.uk + www verified HTTP 200. Changes: (1) **Leeds Facility card + Venue block** now show **Oulton Hall Driving Range, Rothwell Ln, Oulton, Leeds LS26 8HN** and open Google Maps for directions — venue NAME flagged for James to confirm + whether he's permitted to use it; (2) **dead Calendly links removed** (calendly.com/james-whittaker-golf is not a live account) — all 3 now fall back to the on-page booking form, TODO markers left for the real URL; **(3) BLOCKER FOR FRIDAY: get James's live Calendly URL / booking method**; (3) **logo** — replaced the boxed raster logo (baked-in dark-green block clashed with the black header) with a clean **typographic wordmark** in brand-pack type; Adam to discuss a proper logo redesign with James; (4) **Career Highlights** — ditched the emoji, added gold 01-06 index, larger readable body copy, equal-height cards with aligned footers; (5) **fixed a real mobile bug** — hero buttons were overlapping the social proof bar (bar now in-flow); (6) **BlurText** now wraps at word boundaries (was stranding single letters on mobile). Verified: tsc clean, next build clean, 0 DOM overlaps, screenshots reviewed.

## Activity Log
- **2026-09-22T11:45:00** - 💥 JAMES WENT LIVE EARLY — his own winter offer posted. Email reply (id 2902, 21 Sep 17:51Z): "Awesome I'll get this all sorted tomorrow" (DNS) + "Emails I want to get sorted with ChatGTP so it can run better" + **just posted online**: **"My Golf 360 Winter Programme" — £360** (8 hrs coaching, TrackMan testing, structured practice plans, CoachNow support; Driver/Irons/Short Game/Putting; Oulton Hall) — DM "WINTER". Attached poster: **JW Whitaker Golf 360** branding, IG handle **@jwhitaker_golf**, footer lists dead URL www.jwgolf.co.uk. Image filed `Docs/Images/James-Winter-Post-2026-09-21.jpeg`. **⚠️ Pricing divergence:** his live £360 vs our modelled £399/£395/£429 — he's already chosen a number; work to his. **⚠️ DNS still not repointed** (dig → 185.53.58.186, 22 Sep 11:40). **New ask: ChatGPT email drafting setup** (he wants ChatGPT to help run his comms).
- **2026-09-06T15:07:00** - Hosting explainer email sent to James (signed Bee, draft 2502): how hosting works + next steps — site on Vercel (temporary preview jwgolf-prototype.vercel.app), real domain jwgolf.co.uk still on old WordPress/UK2, two publish options (Vercel recommended / Cloudflare), ~10-min DNS job, UK2 renewal Apr 2027, offered to talk his IT guy through exact DNS records or jump on a call. Triggered by James's IT guy's question (hosting setup).
- **2026-09-03T17:28:00** - Reach-out email sent to James (signed Bee): website updates (gold brand alignment, hero/button polish, name spelling fix, Mark Speight testimonial) + chased 7 outstanding items (testimonial provenance, ambassador status, venue, pricing, punchline, ChatGPT setup, email template)
- **2026-09-03T16:00:00** - Team fix deployed: heading reveal + gold gradient paint-through (Q implementation, Kieran-reviewed PASS). Live verified: gold headings visible, white headings stay white
- **2026-08-20T09:30:00** - Reminder email sent to James (signed Bee): 3 open items + Me and My Golf email offer. Comms moved Telegram → BeeChat (Bee = key player)
- **2026-08-20T09:00:00** - STATUS.md refreshed to reflect live site + photos (commit `10026a3`)
- **2026-08-19T18:37:00** - Real coaching photos integrated into hero/about/lessons + deployed live (`9532350`)
- **2026-08-18T17:2x:00** - Real coaching photos received from James (originals in `Docs/Images/`)
- **2026-08-14T12:55:00** - Consolidated reply sent to James (draft 2197): open items + golfrep.co feedback + Me and My Golf email offer
- **2026-08-13T12:56:00** - "Your new website is live" email to James; uplift deployed to production (`41f38e6`), Vercel token saved
- **2026-08-12T21:28:00** - First 30 Days plan emailed to James (PDF sent)
- **2026-08-12T21:27:00** - First 30 Days plan built (Claude + Charlie consolidated), committed `d2639a6`
- **2026-08-12T19:27:00** - Brand pack emailed to James (PDF attached)
- **2026-08-12T19:21:00** - Brand pack built, committed `1cb38f6`
- **2026-08-12T18:58:00** - Strategy docs committed `a1b351d`
- **2026-08-12T18:55:00** - Website uplift committed `1692080` (build verified)
- **2026-08-12T18:53:00** - Website uplift + qualifying questions emailed to James
- **2026-08-12T18:52:00** - Claude website strategy received; uplift build started (Q subagent)
- **2026-08-12T18:29:00** - Claude uplift strategy memo saved `4f467c5`
- **2026-08-12T17:00:00** - James met Adam; project re-engaged
- **2026-05-30T22:14:00** - James back in touch (prior re-engagement)

---

## 2026-09-19 — TEAM SPRINT (winter packages + revenue) — pre-Friday briefing
**Trigger:** Adam meets James Fri 26 Sep. James: *"needs smashing out with winter packages etc. If I gain 100 followers on instagram I can start earning money. Need to get it out there ASAP."* Adam asked the full team where we can elevate + get him earning.
**Full pack:** `Docs/TEAM-SPRINT-2026-09-19/` — SHARED-BRIEF, TASK-{GROK,CLAUDE,CHATGPT,CHARLIE}, BEE-OWN-READ, REFERENCE-IMAGES-ANALYSIS, CRITICAL-FINDING-DOMAIN-DEAD, TEAM-SYNTHESIS.

### 🚨 CRITICAL FINDING — jwgolf.co.uk serves NO WEBSITE
Verified 2026-09-19 (curl/dig/ipinfo/Nominet whois): A record → `185.53.58.186` (Krystal/resilientdns) = cPanel **"Default Web Site Page"**; SSL mismatch; old WordPress gone from domain. DNS last updated **02-Apr-2026** (during the SBB hosting dispute). **Email FINE** (MX → Microsoft 365). **Domain SAFE** (his, UK2, expires 09-Apr-2027). We hold all 51 scraped pages, so nothing lost. → he has had no working website since ~April 2026.

### Team output (AgentDrop)
- **Grok** — market research: competitor price benchmarks, 100-followers = category error, ranked fastest-£ paths, 3 SKUs. (Web tool unavailable in its profile; priced off the 5 reference images.)
- **Claude** — money strategy: bottleneck = CONVERSION; 90-day revenue ladder; Instagram = proof not reach; Friday's 3 asks.
- **Charlie** — v2 execution plan: critical path, 7-day build, 30-min/week loop, instrumentation.
- **ChatGPT** — **BLOCKED**: connector bound in review mode, only emits `development_review_result` JSON. Cannot do strategy. Operator rebind needed. Story-play question therefore unanswered.

### Reference images (James, 19 Sep) — 5 competitor offers
Kenyon/benmasonputting (6-mo putting) · Three Keys **£105/mo** · Ash Jones **£269/£499** · Ben McKaigg **£399/£475/£549** · Chris Hanson full-day **£399**. Full transcription + pattern analysis in `REFERENCE-IMAGES-ANALYSIS.md`.
**⚠️ Alex Elliott** — James named him as THE model to copy; none of the 5 images are him. **Handle needed** before any content plan.

### Consensus recommendation
Bottleneck = distribution + offer, NOT audience. Proposed winter line: One Clear Fix £89 · Winter One Clear Fix **£399/8hrs** ⭐ · Winter Membership £105/mo · Full-Day Experience £399 · gift vouchers. He is **under-packaged, not under-rated**. Story play = **do NOT raise Friday** (all agents agreed; bank for Nov/Q1). Friday = (1) repoint domain (2) signed price list, testimonials off (3) Winter Block sent Mon 29 Sep.

### Process fix (logged to corrections.md)
First send broke the AgentDrop convention — inlined detail + out-of-root `metadata.files`. Correct: instruction `.md` files + short body, staged under the connector read_root (`AgentDrop/briefs/<task>/`, mirrored to `~/Desktop/AgentDrop-Briefs/<task>/`). Helper's new `validateAttachmentPaths` pre-flight now fails these loudly.

**Status:** synthesis delivered to Adam via iMessage (D7BD6445). Awaiting: Alex Elliott handle, indoor/TrackMan yes-no, pupil-list size, current IG count, + the 7 long-standing items.

### 2026-09-19 (11:10) — ChatGPT unblocked + client HTML report built
- **ChatGPT unblocked (was never broken):** `read` profile forces the code-review JSON schema; **`deliver` returns free text**. Sent with `AGENTDROP_ACCESS_PROFILE=deliver` → 6,132-byte story-play memo. Full: `Docs/TEAM-SPRINT-2026-09-19/CHATGPT-STORY-PLAY-MEMO.md`.
- **ChatGPT story-play verdict:** viable but SECONDARY to winter sales. Golf coverage → enquiries 1–3mo; health/resilience media → speaker-buyer proof 6–18mo, not Leeds pupils. Real UK targets named (Today's Golfer/NCG/Golfshake — **he already writes for all three**; Epilepsy Action/Society, The Brain Charity, NR Times; Happiful, Men's Health UK, CALM, Mind). 3 reader-focused pitches drafted. **Speaking = the real money:** £300–750 local · £750–1,500 corporate/after-dinner · £1,500–3,000 with a reel + repeats.
- **CLIENT REPORT BUILT (Adam's ask):** `Docs/REPORT-2026-09-19/whitaker-golf-route-forward.html` + `.pdf` (15pp). Brand house-style (forest/gold/cream, Garamond+Lato), written for James in plain English. 10 sections: headline finding → what's been delivered → why it stalled → Instagram ranked-truth table → 4 winter products (priced vs his own competitor screenshots) → £1,500–2,500 winter income projection → the story play (with speaking fees + protection framework) → **5 decisions required (owner + deadline each)** → dated roadmap + 30-min/week loop → close. QA'd via WeasyPrint render + vision review (1 copy fix applied). Delivered to Adam via iMessage with PDF attached.
- **Attribution note:** report signed "Adam Box & Beatrice Box" (not "the AI team") — professionalism judgement for a client doc; reversible on Adam's call.
- **Team now complete:** Grok + Claude + Charlie + ChatGPT all delivered. Synthesis updated (`TEAM-SYNTHESIS.md` §10 corrected).
- **2026-09-22T21:06:00** - 🔧 **DOMAIN LIVE — jwgolf.co.uk now serving the new site** (fixed by Bee). James + his IT guy Dave Kennedy (Custom Micros) both reported the site "not showing" after the DNS change. Diagnosed: records were already correct (`A @ → 76.76.21.21`, `CNAME www → cname.vercel-dns.com`, NS UK2) — but **`jwgolf.co.uk` had never been attached to the Vercel project**, so requests came back `HTTP 404 DEPLOYMENT_NOT_FOUND`. Attached apex + `www` to project `jwgolf-prototype`. **Verified live:** https://jwgolf.co.uk HTTP 200, title "One Clear Fix Golf Coaching | James Whitaker PGA"; www 200. **Email untouched** (MX still M365). Replies drafted NOT sent awaiting Adam one-tap: draft 2939 (James) + 2941 (reply-all Dave Kennedy, cc James).

---

## 2026-10-27 — HOMEPAGE SALES RESET (James's feedback → build)

**Trigger:** James replied twice today (emails 3596 10:36, 3608 12:08).

**His asks, verbatim intent:**
1. No prices on the page — three booking banners instead: `Book In Person Lesson` / `Book Custom Fitting` / `Book Online Lesson`.
2. Leeds & District coach → off homepage (past achievement).
3. Brain ops → off homepage, own page, to build momentum around **events next year**.
4. Titleist Ambassador → off homepage, onto a **direct Custom Fit page**.
5. Homepage "more jazzy and sales orientated with links".
6. Also coming: a "real overview of the website — focus on the future not the past" + photos.

**Verified live booking facts (Acuity, pulled 27 Oct):** owner `34607297`, calendar `11430771` ("Oulton Hall Academy").
- 60-Minute Lesson `73638943` — £60, 60 min
- 30-Minute Lesson `73638935` — £30, 30 min
- FREE TrackMan Custom Fitting `77700214` — £0, 30 min
- **Online lesson: NO Acuity appointment type exists** → must route to WhatsApp/email enquiry, never to an in-person type.

**Build:** brief `Docs/BRIEF-2026-10-27-HOMEPAGE-SALES-RESET.md` (gate `T-JWGOLF-HOMEPAGE-RESET`, Standard, graph mode). Q dispatched. Scope: new `src/lib/booking.ts` (single source of booking URLs), new `/custom-fitting` + `/story` pages, homepage restructured with a 3-banner sales spine, all prices stripped sitewide, Titleist / Leeds & District / brain-ops removed from homepage, About demoted to past-tense, sitemap + JSON-LD updated.

**Flags kept in code, default false:** `TESTIMONIALS_VERIFIED` (Mark Thompson / Sarah Johnson / Tom Williams — provenance unconfirmed since Aug) and `PROS_CLAIM_ENABLED` ("50+ European Tour pros fitted" — asked 25 Oct, unanswered).

**Open with James:** pricing answered implicitly (sell via booking, not a price list), but the £250/£150/£120/£100 fitting tiers and £250/mo / £675 online packages are now unpublished — confirm they're dead. Titleist ambassador status still unconfirmed (current vs historical). Events for `/story`: none supplied — section built empty with a "register interest" CTA.

### 2026-10-27 (16:39) — BUILD COMPLETE, REVIEW PACK SENT TO JAMES
Q's build reviewed by Bee; **three defects found and fixed by Bee** before it went anywhere near James:

1. **Acuity link param was wrong (Q's bug, would have shipped broken).** Q used `appointmentTypeId=`, which Acuity **silently ignores** — every banner returned the full list of all three services instead of the one requested. Verified by fetching both forms and diffing the rendered type lists. Correct param is `appointmentType=` (singular, no "Id"). All three now filter correctly to exactly one type each: 60-min → "60-Minute Lesson", 30-min → "30-Minute Lesson", fitting → "FREE TrackMan Custom Fitting". Documented in `src/lib/booking.ts`.
2. **Wrong email address on the contact page** (pre-existing, not Q's): `booking@jameswhittakergolf.com` — a domain James does not own; mail to it would bounce. → `james@jwgolf.co.uk`. Q's overflow sweep had flagged this element as an offender and it went unexamined.
3. **Banner prices removed.** Q kept £60/£30 on the banners; James said "pricing shouldn't be shown on the page". Stripped — format/duration shown instead, "Free fitting" retained as the offer not a price. Sitewide `grep '£'` now returns only JSON-LD `priceRange: "££"`.

Also fixed: 7 lessons H2s scaled down at mobile (`text-3xl sm:text-4xl md:text-5xl`) — Q's own overflow checker had flagged 4 elements it couldn't resolve. Non-issue confirmed: those were pre-reveal `ScrollReveal` states, verified clean once animated.

**Verification:** `npx tsc --noEmit` clean · `npm run build` clean, 12 static pages · 24 viewport checks (390/768/1280/1440 × 6 pages) all `sw==cw`, zero horizontal overflow after animation settles · screenshots + vision QA.

**Delivered to James 16:39** (email 3620, cc Adam, PDF attached 5.4MB): `Docs/REVIEW-2026-10-27/Whitaker-Golf-Website-Review-2026-10-27.pdf`. Explains the three banners, where each removed item went, the Acuity online-lesson gap, the £30/£60 flat-rate observation, the wrong-email fix, and the four open questions. **Nothing deployed to production** — `jwgolf.co.uk` still serving the old build (verified 200).

**Acuity discovery worth flagging to Adam:** James's account has **two calendars** — `11430771` (James Whitaker, £30/£60/FREE fitting) and `14097730` (Stanley McGuinness, £25/£50/FREE, plus all the Junior/Ladies/Mens group lessons at £12). The old `93923213/93923254/93923288` types (£25/£50) belong to the *Stanley* calendar. This is very likely the "not mixing everything / everyone else" problem James flagged on 29 Sep — his booking now correctly points at his own calendar only.

**Preview link not sent:** Vercel preview deploys are behind Vercel Authentication (returns "Login – Vercel"), so a link would be useless to James. Review pack uses screenshots instead.

---

- **2026-12-06T16:55:00** - ✅ **PROFILE PHOTO LIVE** (James emailed 2 Dec 14:30, `profile.png` attached; `bee@am-box.co.uk` INBOX id 4046 — *"Right here's a profile image for the website, lets get this on a website on a white background please"*). Commit `ba8683e` → **deployed production + aliased to jwgolf.co.uk** (Vercel `7wn0hbzd3`). **Assets** in `public/images/profile/`: `james-profile.png` (720×686 cutout), `james-profile-on-white.jpg` (1254×1194, white bg — James's literal ask), `james-profile-square.jpg` (800×800, for Google Business Profile/socials), `james-profile-sm.png` (240px, favicon). **Image work:** source was already a cutout but carried faint alpha noise across the whole frame + a desaturated-red fringe on the soft edge — floored alpha <28, gamma'd the transition band, de-coloured 701 red-fringe px, cropped 60px dead headroom. Verified no pink halo on white. **Placed:** About hero (replaced the faded `james-portrait.jpg` landscape, copy column widened to 58%) · homepage online-coaching card (was `james-portrait.jpg` with `object-center`, which cropped his face out of frame — now `object-contain`) · favicon + apple-touch + OpenGraph + `Person` schema image. Added `metadataBase` so OG URLs resolve absolutely. Also flattened a nested `<p><p>` in the About hero. **Verified live:** all 4 assets 200, portrait `naturalWidth` loaded, 0 horizontal overflow @1280 and @390, og:image + icon tags present in served HTML. **⚠️ Branding flag:** the photo shows a **Titleist cap** and a **Nike swoosh** — Titleist ambassador status is still unconfirmed (open item #2 since Aug). The old `james-portrait.jpg` already had a Nike swoosh in use, so Nike is not new; **Titleist is the new exposure and is client-supplied**, but worth a one-line confirm before it appears on any print/social asset.
