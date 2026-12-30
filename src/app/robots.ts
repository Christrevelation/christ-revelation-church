import type { MetadataRoute } from "next";
import { siteConfig, absoluteUrl } from "@/seo.config";

const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
];

// TODO(seo): confirm AI training crawler policy with the business (currently driven by siteConfig.robots.aiTrainingCrawlers)
const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  // Block indexing on non-production / staging environments
  if (!siteConfig.isProduction) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Note: /admin is intentionally NOT disallowed here so crawlers can read its `noindex` meta tag.
        disallow: ["/api/", "/auth/"],
      },
      {
        userAgent: AI_SEARCH_CRAWLERS,
        ...(siteConfig.robots.aiSearchCrawlers === "allow"
          ? { allow: "/", disallow: ["/api/", "/auth/"] }
          : { disallow: "/" }),
      },
      {
        userAgent: AI_TRAINING_CRAWLERS,
        ...(siteConfig.robots.aiTrainingCrawlers === "allow"
          ? { allow: "/", disallow: ["/api/", "/auth/"] }
          : { disallow: "/" }),
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
