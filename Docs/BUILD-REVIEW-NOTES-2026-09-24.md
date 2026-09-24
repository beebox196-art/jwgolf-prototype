# Build Review Notes — Grok + Claude (2026-09-24)

Captured while the Q build is in flight. These changed the build spec; both are worth knowing.

## Grok — shopfront review (verbatim highlights)

**Banner is not an acquisition surface.** With ~100 followers, the visitor already knows James or was sent the link. Do NOT stop the scroll with Christmas, a price, or "40 places" — that reads as a sale, and invented scarcity looks fake at this size. Full-width section after hero, before services. One Playfair sentence, small tracked "Christmas" above, gold hairline, one text link. No snow, red, countdown, prices, close button.

**Chooser vs strategy — Grok caught a real defect in the brief:**
- "A golfer" is wrong for the engine. **The £99 buyer cannot classify the recipient.** First button should be "not sure / any golfer" — it opens the core pair.
- "A group of friends" mapped to Ladies' Four **bounces every man, mixed group, and unsure buyer.** Label it "Four women."
- Teenager and "the two of you" are fine — but must be sealed inside their own cards so "three sessions" never leaks as an adult 3-pack.

**What costs a sale:**
1. **Can't say "delivered instantly" then offer "register interest".** There's no checkout. For this audience, WhatsApp or a reply *is* the checkout. Say so. Button: **"Ask James to send the gift"** — not "Register interest" (reads as a waiting list).
2. **Don't drop gift buyers into the lesson booking form** — it asks ability + date, which this page promised not to ask.
3. **Recipient-facing voucher PNG must NOT show the price.** A visible £99 under the wrapping makes a premium gift look small. Price on the buyer's confirmation only.
4. **The 7-day upgrade clock cannot start at purchase.** These are bought in December, opened on Christmas Day. If the credit dies before the golfer sees it, you lose the upsell and earn a complaint. **Run the 7 days from when they BOOK.**
5. **Three deadlines in one block will stall a buyer** who knows nothing about golf. One date in the mechanics; "book by 31 March" + the 7-day credit as single lines on the cards.
6. **The outcome form belongs to the recipient at booking, not the buyer at purchase.** Don't force a diagnosis from the person the strategy says can't make one.
7. **Don't cross-link £360 gift ↔ /lessons.** Both visible = trust neither.
8. First Swing needs ages 11–17 + "clubs provided" in the first two lines. Couple card needs "neither of you has to have played." "40 winter places" once, beside the final CTA.

## Claude — build integrity + flags

**Claude correctly REFUSED to claim a build** it had no tools or repo access to perform — *"Anything I reported as 'built' or 'clean' would be fabricated."* It recommended routing to Q (has repo + shell). **Bee followed that.** This is the right behavior and it prevented a fabricated "done".

**Claude's flags:**
- **"40 winter slots" = invented scarcity on a live consumer page is a CPRs risk.** Only use if it's a real capacity number — must be confirmed with James. Fine in the demo.
- **Ladies' Four:** 4 × £149 = £596, so "£499 all four" is a £97 saving. Decide whether to state the saving explicitly.
- **Upgrade credit start point** (purchase vs redemption) — needs clarifying with James (resolved for the build: **from first session**).
- **£360 conflict** visible if a buyer clicks /gifts → /lessons. Don't link them in the demo.

## Resolutions applied to the build
| Flag | Resolution in build |
|---|---|
| "A golfer" button | → "Not sure / any golfer" |
| "A group of friends" | → "Four women" |
| "Register interest" | → "Register gift interest" / "Ask James a question" (honest, not a waiting list) |
| 7-day clock start | → **from first session** (copy updated) |
| "40 slots" placement | → once, beside final CTA only |
| Default product view | → £360 + £99 core pair only; others via chooser |
| Cross-link to /lessons | → none |
| Voucher shows price | → no (buyer confirmation only) |
