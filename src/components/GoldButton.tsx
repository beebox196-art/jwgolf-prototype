"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "glass";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  /** When set, renders an anchor instead of a button — one focus stop, no nested interactives. */
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * GoldButton — CTA button with pulse glow.
 *
 * Primary: gold gradient fill with pulse glow
 * Secondary: transparent with gold border
 * Glass: frosted glass style
 * Hover: scale + glow animation
 *
 * Pass `href` to render an anchor (for links). Without it, a button.
 */
export default function GoldButton({
  children,
  variant = "primary",
  size = "md",
  pulse = false,
  href,
  target,
  rel,
  className = "",
  ...props
}: GoldButtonProps) {
  const variantClasses = {
    primary: "gold-btn gold-btn--primary",
    secondary: "gold-btn gold-btn--secondary",
    glass: "gold-btn gold-btn--glass",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
  };

  const pulseClass = pulse ? "gold-glow-pulse" : "";

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`${variantClasses[variant]} ${sizeClasses[size]} ${pulseClass} inline-flex items-center justify-center ${className}`.trim()}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${variantClasses[variant]} ${sizeClasses[size]} ${pulseClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
