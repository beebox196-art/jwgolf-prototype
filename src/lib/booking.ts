/**
 * Booking links — the single source of truth for every booking destination.
 *
 * HARD RULE: no booking URL may live anywhere else in `src/`.
 * `grep -rn "acuityscheduling" src/` must return this file only.
 *
 * The three Acuity links below were verified live on 27 Oct 2026 against
 * James's own Acuity calendar (`owner=34607297`, `calendarID=11430771`,
 * "Oulton Hall Academy"). Prices and durations are as they showed on that
 * live schedule — do not edit a price or an appointment type id without
 * re-pulling them from Acuity.
 *
 *   60-Minute Lesson ............ appointmentTypeId 73638943 · £60 · 60 min
 *   30-Minute Lesson ............ appointmentTypeId 73638935 · £30 · 30 min
 *   FREE TrackMan Custom Fitting  appointmentTypeId 77700214 · FREE · 30 min
 *
 * URL PARAM: it must be `appointmentType=` (singular, no `Id`). Acuity
 * SILENTLY IGNORES `appointmentTypeId=`, returning the full list of all
 * three appointment types instead of the one requested — verified 27 Oct
 * 2026 by fetching both forms and comparing the rendered type lists.
 *
 * ONLINE LESSONS: there is no online-lesson appointment type in Acuity
 * (checked 27 Oct 2026). An online booking therefore goes to a prefilled
 * WhatsApp or email enquiry — never to an in-person appointment type, which
 * would drop the customer into the wrong diary slot.
 */

const ACUITY_OWNER = "34607297";
const ACUITY_CALENDAR = "11430771";

/** Build an Acuity booking link for one appointment type. */
const acuity = (appointmentTypeId: string) =>
  `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}&calendarID=${ACUITY_CALENDAR}&appointmentType=${appointmentTypeId}`;

/** 60-Minute Lesson — £60 · 60 minutes. The flagship in-person lesson. */
export const IN_PERSON = acuity("73638943");

/** 30-Minute Lesson — £30 · 30 minutes. Shorter in-person session. */
export const IN_PERSON_30 = acuity("73638935");

/** FREE TrackMan Custom Fitting — FREE · 30 minutes. */
export const FITTING = acuity("77700214");

/**
 * Online lesson enquiry (WhatsApp) — prefilled message, opens the chat with
 * the text already typed. This is the canonical ONLINE destination.
 */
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
  /** 60-minute in-person lesson — Acuity. */
  IN_PERSON,
  /** 30-minute in-person lesson — Acuity. */
  IN_PERSON_30,
  /** Free TrackMan custom fitting — Acuity. */
  FITTING,
  /** Online lesson — WhatsApp enquiry (no Acuity type exists). */
  ONLINE: ONLINE_WHATSAPP,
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
