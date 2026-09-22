# 🚨 CRITICAL FINDING — jwgolf.co.uk is DEAD (Bee, 2026-09-19 09:35)

**Verified live via curl at 2026-09-19 ~09:35 BST.**

## What's actually happening

| Check | Result |
|---|---|
| DNS A record `jwgolf.co.uk` | `185.53.58.186` |
| Reverse DNS of that IP | **`svr02.resilientdns.com`** — Krystal Hosting Ltd, London |
| `https://jwgolf.co.uk` | **SSL MISMATCH** — "no alternative certificate subject name matches target host name" (no valid cert for the domain) |
| `http://jwgolf.co.uk` | 200, then meta-refresh to `/cgi-sys/defaultwebpage.cgi` |
| Page content | `<title>Default Web Site Page</title>` — cPanel "this site" placeholder |
| `www.jwgolf.co.uk` | resolves to the same IP — same placeholder |

## What this means

**James's domain is pointing at an empty cPanel parking page, not a website.**

This is not the old WordPress site. The old WordPress site is **gone from the domain**. At some point between our 3 April scrape (which found 51 pages of live WordPress content) and now, the hosting was either cancelled, the site was removed, or the DNS was moved to a parked/holding host.

`resilientdns.com` is Krystal Hosting's DNS product — this looks like a **nameserver/DNS landing page**, i.e. the domain is registered and its DNS is managed, but nothing is being served.

## Implications — this is much bigger than "we built a nicer site"

1. **James currently has NO working website at all.** Not an old one — none. Every visitor to jwgolf.co.uk sees a broken/parking page.
2. **His email may also be affected.** `james@jwgolf.co.uk` is on the same domain. If the MX records moved with the DNS, his email could be broken too. ⚠️ **MUST CONFIRM** — this would be catastrophic for a business that runs on enquiries. (Our 6 Sep hosting explainer assumed his email was safe and separate; that assumption now needs re-verifying.)
3. **The 6 Sep hosting explainer is out of date.** It told him the old WordPress site was still live and there's "no rush" to repoint DNS. Reality: there is nothing to preserve and every day costs him enquiries.
4. **This materially changes Friday's meeting.** The headline is no longer "we've built you a lovely site" — it's **"your web presence has been dead and we can turn it back on properly, today."** That's a much stronger, more urgent conversation, and it makes the DNS/domain work the #1 priority, ahead of winter packages.
5. **It may also explain his urgency.** "Need to get it out there ASAP" takes on a different meaning if he's already discovered his site isn't there.

## UPDATE 09:40 — full DNS picture (email is SAFE, domain is James's)

| Check | Result |
|---|---|
| **MX records** | `jwgolf-co-uk.mail.protection.outlook.com` (priority 10) → **Microsoft 365 / Outlook. EMAIL IS ALIVE AND UNAFFECTED.** ✅ |
| **Nameservers** | `dns1/dns2/dns3.uk2.net` — still **UK2** (the authoritative Nominet record confirms) |
| **Registrar (Nominet)** | UK-2 Limited t/a UK2 [Tag = UK2NET] |
| **Registered** | 09-Apr-2009 |
| **Expiry** | **09-Apr-2027** — registered until expiry date, status REGISTERED. **Domain is safe and still James's.** ✅ |
| **Last updated** | 02-Apr-2026 |

**So the picture sharpens:** the domain is fine, the email is fine, the **DNS nameservers are UK2's** — but the **A record for the website points at `185.53.58.186` (Krystal Hosting / resilientdns), which serves a cPanel "Default Web Site Page".**

In other words: **the website's A record is pointing somewhere that isn't serving a site.** The old WordPress hosting on UK2 has gone (or been unpointed), leaving a dangling A record — and it was re-pointed/re-registered around **2 April 2026**, exactly when James was arguing with Small Business Booster about the £350 hosting renewal and asking "what's this for?"

**The likeliest story:** James (or SBB) moved/removed the website hosting around 2 April — coinciding with our scrape on 3 April (which still found live WordPress content, so it died shortly after), and the A record was left pointing at a parking/holding host. He has had **no working website since roughly April 2026.**

## Actions
- [x] Verified 2026-09-19 (curl + dig + ipinfo + Nominet whois)
- [x] MX records confirmed — **email is alive** (Microsoft 365)
- [x] Domain confirmed James's, UK2, expires Apr 2027 — **no risk of loss**
- [x] Old WordPress content — gone from the domain, but **we hold all 51 pages scraped**, so nothing is lost
- [ ] Escalate to Adam BEFORE the meeting, not in it
- [ ] Correct the 6 Sep hosting explainer if James acts on it (it told him "no rush")
- [ ] Get the exact current UK2 DNS zone for jwgolf.co.uk from James's IT guy (or James's UK2 login)

## Caveat
Checked from the Mac Mini's network. It is *conceivable* this is a transient DNS state or a geo peculiarity — but the SSL mismatch + cPanel default page + April 2026 update date is a coherent, unambiguous picture. **Confidence: HIGH** that the domain serves no website. **Confidence: HIGH** that email is unaffected (MX is on Microsoft 365, independent of the web A record).
