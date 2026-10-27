/**
 * Site-wide feature flags.
 *
 * Both flags default to FALSE and both are one-line flips once James
 * confirms. The underlying code stays in place either way — only the effect
 * is gated.
 */

/**
 * Mark Thompson / Sarah Johnson / Tom Williams — real clients or not?
 * Provenance was never confirmed (asked 12 Aug 2026, still unanswered as of
 * 27 Oct 2026). While false, those three testimonial cards are filtered out
 * at render. Mark Speight's testimonial is real and stays visible.
 */
export const TESTIMONIALS_VERIFIED: boolean = false;

/**
 * "50+ European Tour professionals fitted" — may we publish it?
 * Asked 25 Oct 2026, still unanswered as of 27 Oct 2026. While false the
 * claim is absent sitewide: homepage, about, lessons, custom fitting and
 * the JSON-LD in StructuredData.tsx.
 */
export const PROS_CLAIM_ENABLED: boolean = false;
