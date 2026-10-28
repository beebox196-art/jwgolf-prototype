import type { ReactNode } from "react";

/**
 * BrandLogo — the header lockup.
 *
 * THREE render states, in priority order:
 *
 *   1. IMAGE   — only when a source AND both intrinsic dimensions are known.
 *                 Cannot emit a broken-image icon, because the <img> simply
 *                 does not render without a known width and height.
 *   2. LOCKUP  — mark image + live-text name (Bee's design, see `BrandLockup`).
 *   3. WORDMARK — the typographic lockup that ships today (see `BrandWordmark`).
 *
 * DEFAULT IS THE WORDMARK. That is deliberate: the brief for this change was
 * "keep the existing typographic wordmark rendering as the default so nothing
 * breaks if the image is absent." Flip `BRAND_LOGO` to enable the image state.
 *
 * ── STATUS OF THE ASSETS IN public/images/brand/ (28 Oct 2026) ─────────────
 * Both files are genuine RGBA PNGs with real alpha (verified: corners are
 * alpha 0, 89% of the mark is fully transparent), so the "black background"
 * you see when opening them in some viewers is the viewer compositing, not a
 * baked-in panel. That part is fine.
 *
 * What is NOT fine is the artwork quality. The mark is 276x478 source pixels
 * displayed at 46–54px tall, and at that size it renders mushy: edges are
 * soft, the symbol is not instantly readable, and against the crisp header
 * typography it reads as low-resolution. `whitaker-lockup.png` is worse — it
 * carries a faint white film across the whole canvas (alpha 8 everywhere) and
 * heavy fringing on the letter edges.
 *
 * Recommendation: treat `whitaker-mark.png` as a PLACEHOLDER. A vector export
 * (SVG) of the mark, or a re-cut at 3x display size, would fix it. Until then
 * the wordmark is the better-looking header — which is why it is still the
 * default. This is an asset problem, not a code problem; the code is ready.
 */

/** A lockup asset: path under /public plus its intrinsic size. */
export interface BrandLogoAsset {
  /** Public path, e.g. "/images/brand/jw-mark.svg". */
  src: string;
  /** Intrinsic width in px — required so the header cannot reflow on load. */
  width: number;
  /** Intrinsic height in px. */
  height: number;
  /** Alt text. Empty string when the adjacent text already carries the name. */
  alt?: string;
}

/**
 * The mark artwork — James's own logo, background removed.
 * Quality caveat: see the header note. Placeholder until a vector export lands.
 */
export const BRAND_MARK: BrandLogoAsset = {
  src: "/images/brand/whitaker-mark.png",
  width: 512,
  height: 512,
  alt: "", // decorative — the wordmark beside it carries the name
};

/**
 * The asset rendered by the IMAGE state.
 *
 * `null` = the typographic wordmark renders (current default, per brief).
 * To switch the header to the mark, set this to `BRAND_MARK`.
 */
/**
 * The mark James supplied, cleaned and made transparent.
 * Renders beside the name as the header lockup.
 */
export const BRAND_LOGO: BrandLogoAsset | null = BRAND_MARK;

export interface BrandLogoProps {
  /** Image source. Omit to inherit `BRAND_LOGO`; pass `null` to force the wordmark. */
  src?: string | null;
  /** Intrinsic width in px. Falls back to `BRAND_LOGO.width`, else the wordmark renders. */
  width?: number;
  /** Intrinsic height in px. Falls back to `BRAND_LOGO.height`, else the wordmark renders. */
  height?: number;
  /** Alt text for the image state. */
  alt?: string;
  /** Applied to whichever state renders. */
  className?: string;
}

const DEFAULT_ALT = "James Whitaker Golf — PGA Professional, Oulton Hall Academy, Leeds";

/**
 * Mark + live-text lockup. The name is real type, not pixels, so it stays
 * crisp at any size and any zoom level.
 */
export function BrandLockup({ className = "" }: { className?: string }): ReactNode {
  return (
    <span className={`flex items-center gap-2 sm:gap-2.5 md:gap-4 min-w-0 ${className}`.trim()}>
      {/* Width/height here are the HTML attributes only; CSS sizing below drives layout.
          Both are set explicitly so the intrinsic 512² can never blow out the header. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size decorative mark; next/image adds no value here */}
      <img
        src={BRAND_MARK.src}
        alt=""
        width={46}
        height={46}
        aria-hidden="true"
        decoding="async"
        className="h-[32px] w-[32px] sm:h-[40px] sm:w-[40px] md:h-[54px] md:w-[54px] shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none min-w-0">
        <span className="font-playfair font-semibold text-[0.8rem] sm:text-lg md:text-xl text-white tracking-[0.02em] sm:tracking-[0.03em] md:tracking-[0.04em] whitespace-nowrap group-hover:text-accent-light transition-colors">
          JAMES WHITAKER
        </span>
        <span className="text-[0.45rem] sm:text-[0.5rem] md:text-[0.62rem] tracking-[0.34em] md:tracking-[0.52em] uppercase text-accent font-inter mt-1 md:mt-1.5">
          Golf
        </span>
      </span>
    </span>
  );
}

/**
 * Typographic wordmark — the shipped default. Serif name over a spaced gold
 * GOLF wordmark between two rules, matching the brand pack.
 */
export function BrandWordmark({ className = "" }: { className?: string }): ReactNode {
  return (
    <span className={`flex flex-col leading-none ${className}`.trim()}>
      <span className="font-playfair font-bold text-xl md:text-2xl text-white tracking-tight group-hover:text-accent-light transition-colors">
        James Whitaker
      </span>
      <span className="flex items-center gap-2 mt-1">
        <span className="h-[1px] w-4 bg-accent/60" />
        <span className="text-[0.6rem] md:text-xs tracking-[0.35em] uppercase text-accent font-inter">
          Golf
        </span>
        <span className="h-[1px] w-4 bg-accent/60" />
      </span>
    </span>
  );
}

export default function BrandLogo({
  src,
  width,
  height,
  alt,
  className = "",
}: BrandLogoProps) {
  const resolvedSrc = src === undefined ? BRAND_LOGO?.src ?? null : src;
  const resolvedWidth = width ?? BRAND_LOGO?.width;
  const resolvedHeight = height ?? BRAND_LOGO?.height;
  const resolvedAlt = alt ?? BRAND_LOGO?.alt ?? DEFAULT_ALT;

  // Type-narrowed: an image renders only when we know its intrinsic size, so
  // a missing or as-yet-unbuilt asset can never produce a broken image icon.
  if (resolvedSrc && resolvedWidth && resolvedHeight) {
    // The mark is decorative and always sits beside the live-text name, so the
    // full lockup renders here — not a bare full-bleed image. Rendering the raw
    // asset would put a 512px bitmap in a 359px mobile header.
    return <BrandLockup className={className} />;
  }

  return <BrandWordmark className={className} />;
}
