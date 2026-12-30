/**
 * Single source of truth for all site-wide SEO values.
 * The SEO specialist can edit this file without touching components.
 * Every TODO(seo) must be resolved or listed in the hand-off report.
 * Never invent values: leave the TODO marker when unknown.
 */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://christrevelationchurch.theglobalpeacemakers.org";

export const siteConfig = {
  // --- Identity ---
  url: rawSiteUrl.replace(/\/$/, ""),
  name: "Christ Revelation Church",
  shortName: "CRC",
  legalName: "Christ Revelation Church", // TODO(seo): confirm registered charity / legal entity name if different
  description:
    "Christ Revelation Church in Birmingham, UK — a welcoming Pentecostal church family dedicated to worship, prayer, biblical teaching, outreach, and community.",
  titleTemplate: "%s | Christ Revelation Church",
  defaultTitle: "Christ Revelation Church | Worship, Prayer & Community in Birmingham",
  lang: "en",
  locale: "en_GB",
  alternateLocales: [] as string[],

  // --- URL policy (must match redirects and sitemap) ---
  trailingSlash: false,
  canonicalHost: "christrevelationchurch.theglobalpeacemakers.org", // TODO(seo): confirm final production custom domain

  // --- Share images ---
  defaultOgImage: "/images/hero-bg.png", // TODO(seo): replace with dedicated 1200x630 JPG/PNG social share card if desired
  defaultOgImageAlt: "Christ Revelation Church in Birmingham, UK",

  // --- Social profiles (real URLs only; leave empty until confirmed) ---
  twitterHandle: "", // TODO(seo): add official X/Twitter handle if one exists (e.g. '@...')
  social: {
    // TODO(seo): add real social profile URLs (currently Navbar/Contacts have placeholder '#' links)
    // facebook: '',
    // instagram: '',
    // youtube: '',
    // linkedin: '',
  } as Record<string, string>,

  // --- Organization / Church entity (used in JSON-LD) ---
  organization: {
    logo: "/images/hero-bg.png", // TODO(seo): provide a dedicated square-ish church logo (at least 112x112px)
    email: "info@christrevelation.org",
    prayerEmail: "prayer@christrevelation.org",
    outreachEmail: "outreach@christrevelation.org",
    phone: "", // TODO(seo): provide real UK church phone number (ContactSection currently has placeholder '+1 234 567 890')
    address: {
      streetAddress: "Ground Floor, 100 Windsor St S",
      addressLocality: "Birmingham",
      addressRegion: "West Midlands",
      postalCode: "B7 4HZ",
      addressCountry: "GB",
    },
    serviceHours: [
      {
        dayOfWeek: "Sunday",
        opens: "08:30",
        closes: "11:30",
      },
      {
        dayOfWeek: "Wednesday",
        opens: "18:30",
        closes: "20:30",
      },
    ],
  },

  // --- Search engine verification tokens (only set when provided by specialist) ---
  verification: {
    google: "", // TODO(seo): Google Search Console verification token
    bing: "", // TODO(seo): Bing Webmaster Tools verification token
  },

  // --- Crawler policy ---
  robots: {
    // TODO(seo): business decision. 'allow' keeps the site available to AI training crawlers; set 'disallow' to opt out.
    aiTrainingCrawlers: "allow" as "allow" | "disallow",
    aiSearchCrawlers: "allow" as "allow" | "disallow",
  },

  // --- Environment safety ---
  // Only the production host may be indexable. Staging/preview deployments get noindex automatically.
  isProduction:
    process.env.NODE_ENV === "production" &&
    process.env.SITE_ENV !== "staging" &&
    process.env.NEXT_PUBLIC_SITE_ENV !== "staging",
};

/** Build an absolute URL from a path using the canonical site URL. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = siteConfig.url.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${base}/`;
  if (
    siteConfig.trailingSlash &&
    !clean.includes(".") &&
    !clean.endsWith("/") &&
    !clean.includes("?")
  ) {
    return `${base}${clean}/`;
  }
  return `${base}${clean.replace(/\/$/, "")}`;
}

/** Page title using the template. */
export function pageTitle(title?: string): string {
  if (!title) return siteConfig.defaultTitle;
  return siteConfig.titleTemplate.replace("%s", title);
}

/** JSON-LD safe serializer: prevents closing the script tag from data. */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
