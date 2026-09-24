"use client";

interface BlurTextProps {
  text: string;
  speed?: number; // ms per character stagger
  delay?: number; // ms before starting
  className?: string;
}

/**
 * BlurText — Text focus-in reveal for hero headlines.
 *
 * Robustness model (the key invariant):
 *   The default CSS state of every letter is fully visible
 *   (opacity 1, no transform). The reveal is a pure CSS keyframe
 *   animation that runs once on mount and ends at the same visible
 *   state. `animation-fill-mode: backwards` keeps the `from` state
 *   applied during the per-letter delay window so the staggered
 *   focus-in reads correctly; after the animation completes each
 *   letter returns to its base (fully visible) state.
 *
 *   There is no JS state for visibility — no useEffect, no setTimeout,
 *   no setState. This means:
 *     - SSR/SSG renders text fully visible.
 *     - If hydration fails, JS is disabled, or React throws, the
 *       text remains at the default (fully visible) state.
 *     - The animation always converges to the visible state and stays
 *       there. It can never leave the heading invisible.
 *     - On client-side navigation the component re-mounts and the
 *       animation re-runs, but always ends at the visible state.
 *
 *   The per-letter stagger uses `animation-delay` so each letter
 *   focuses in sequentially.
 *
 * Wrapping model: characters are grouped into words, and each word is
 * wrapped in an `inline-block` unit. This lets the headline wrap at
 * word boundaries on narrow screens (previously it wrapped mid-word,
 * stranding single letters). The reveal order is preserved because the
 * character index is carried across the whole string.
 */
export default function BlurText({
  text,
  speed = 60,
  delay = 200,
  className = "",
}: BlurTextProps) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, wordIdx) => {
        const letters = word.split("");
        const startIndex = charIndex;
        charIndex += word.length + 1; // +1 for the space that follows this word
        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {letters.map((char, i) => (
              <span
                key={i}
                className="blur-text-char"
                style={{ animationDelay: `${delay + (startIndex + i) * speed}ms` }}
              >
                {char}
              </span>
            ))}
            {wordIdx < words.length - 1 ? (
              <span
                className="blur-text-char"
                style={{
                  animationDelay: `${delay + (startIndex + letters.length) * speed}ms`,
                  display: "inline-block",
                  width: "0.3em",
                }}
              >
                {"\u00A0"}
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
