/**
 * Booking links — the single source of truth for every booking destination.
 *
 * HARD RULE: no booking URL may live anywhere else in `src/`.
 * `grep -rn "acuityscheduling" src/` must return this file only.
 *
 * SOURCE OF TRUTH (updated 28 Oct 2026): the three destinations below were
 * supplied by James Whitaker himself and verified live the same day. They are
 * reproduced EXACTLY as he wrote them — no extra query parameters, in
 * particular no `calendarID`. They already resolve to his own calendar, and
 * appending parameters risks changing what Acuity renders.
 *
 *   IN_PERSON  Acuity CATEGORY link. It renders the heading
 *              "Coaching with James Whitaker" listing all of his coaching
 *              types in one list — 30-Minute Lesson, 60-Minute Lesson and the
 *              FREE TrackMan Custom Fitting. The customer then picks. This is
 *              what every "book in person" CTA points at.
 *   FITTING    Acuity single appointment type 77700214 — the FREE 30-minute
 *              TrackMan custom fitting. Free of charge; there is no purchase
 *              condition and no fitting price anywhere on the site.
 *   ONLINE     Skillest — a third-party coaching platform, NOT Acuity.
 *              Online lessons are bought and delivered there.
 *
 * IN_PERSON_30 is a direct deep link to the 30-Minute Lesson appointment type
 * (73638935). Only the homepage's "prefer 30 minutes?" secondary link uses it;
 * every primary in-person CTA uses the category link above, so visitors always
 * land on the full list first.
 *
 * ONLINE_WHATSAPP and ONLINE_EMAIL are retained as plain enquiry routes but
 * are NO LONGER the online-lesson destination — `ONLINE` (Skillest) is.
 *
 * Pricing: no lesson or fitting prices are published anywhere on the site.
 * Bookings and prices live in Acuity; the site's job is to send people there.
 */

const ACUITY_OWNER = "34607297";

/** Build an Acuity link for one appointment type id. */
const acuityType = (appointmentTypeId: string) =>
  `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}&appointmentType=${appointmentTypeId}`;

/**
 * In-person lessons — Acuity CATEGORY link. Lists every coaching type
 * (30-minute, 60-minute, free custom fitting) and lets the customer choose.
 */
export const IN_PERSON =
  "https://app.acuityscheduling.com/schedule.php?owner=34607297&appointmentType=category:Coaching%20with%20James%20Whitaker";

/** 30-Minute Lesson — direct deep link to appointment type 73638935. */
export const IN_PERSON_30 = acuityType("73638935");

/** FREE TrackMan Custom Fitting — single appointment type 77700214. */
export const FITTING =
  "https://app.acuityscheduling.com/schedule.php?owner=34607297&appointmentType=77700214";

/**
 * Online lessons — Skillest. The canonical ONLINE destination: this is where
 * an online lesson is actually bought and delivered.
 */
export const ONLINE = "https://skillest.com/@james-whitaker";

/** Online lesson enquiry (WhatsApp) — retained, secondary to Skillest. */
export const ONLINE_WHATSAPP =
  "https://wa.me/447810647976?text=Hi%20James%2C%20I%27d%20like%20to%20book%20an%20online%20lesson";

/** Online lesson enquiry (email) — alternative to WhatsApp. */
export const ONLINE_EMAIL =
  "mailto:james@jwgolf.co.uk?subject=Online%20Lesson%20Enquiry";

/** Register interest in upcoming events (WhatsApp). */
export const EVENTS_WHATSAPP =
  "https://wa.me/447810647976?text=Hi%20James%2C%20I%27d%20like%20to%20hear%20about%20your%20upcoming%20events";

/** Register interest in upcoming events (email). */
export const EVENTS_EMAIL = "mailto:james@jwgolf.co.uk?subject=Events%20Enquiry";

/** Free swing assessment (WhatsApp) — the top-of-funnel mechanic. */
export const ASSESSMENT_WHATSAPP =
  "https://wa.me/447810647976?text=Hi%20James%2C%20I%27d%20like%20a%20free%20swing%20assessment";

/** Free swing assessment (email) — alternative to WhatsApp. */
export const ASSESSMENT_EMAIL =
  "mailto:james@jwgolf.co.uk?subject=Free%20Swing%20Assessment&body=Hi%20James%2C%0A%0AHere%27s%20my%20swing%20video%20for%20a%20free%20assessment.%0A%0AWhat%20I%27d%20like%20help%20with%3A%20";

export const BOOKING = {
  /** In-person lessons — Acuity category link (all coaching types). */
  IN_PERSON,
  /** 30-minute in-person lesson — Acuity deep link. */
  IN_PERSON_30,
  /** Free TrackMan custom fitting — Acuity. */
  FITTING,
  /** Online lesson — Skillest. */
  ONLINE,
  /** Online lesson — WhatsApp enquiry (secondary). */
  ONLINE_WHATSAPP,
  /** Online lesson — email enquiry. */
  ONLINE_EMAIL,
  /** Events — WhatsApp register interest. */
  EVENTS_WHATSAPP,
  /** Events — email register interest. */
  EVENTS_EMAIL,
  /** Free swing assessment — WhatsApp. */
  ASSESSMENT_WHATSAPP,
  /** Free swing assessment — email. */
  ASSESSMENT_EMAIL,
} as const;

export type BookingLink = (typeof BOOKING)[keyof typeof BOOKING];
