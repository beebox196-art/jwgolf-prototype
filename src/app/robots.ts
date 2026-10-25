import type { MetadataRoute } from "next";

/**
 * robots.txt for https://jwgolf.co.uk
 *
 * Every page on this site is public and may be crawled and indexed.
 *
 * The AI search agents are listed in their own rule groups on purpose: a
 * named `userAgent` group does not inherit from the `*` group, so allowing
 * them explicitly is what actually lets them through.
 *
 * GPTBot / ClaudeBot / Google-Extended are training and AI-extraction
 * crawlers rather than search crawlers. They are deliberately NOT blocked
 * here — whether to allow training crawlers is the owner's commercial
 * decision, not ours to make silently.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
      },
    ],
    sitemap: "https://jwgolf.co.uk/sitemap.xml",
    host: "https://jwgolf.co.uk",
  };
}
