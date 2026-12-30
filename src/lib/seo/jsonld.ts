import { siteConfig, absoluteUrl } from "@/seo.config";

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Parse a human date string (e.g. "28 August 2025", "August 28, 2025", ISO) into ISO 8601 date string. */
export function toIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString();
}

/** Global Church (Organization / LocalBusiness subtype) + WebSite graph for RootLayout. */
export function buildGlobalJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const { address, email, phone, logo, serviceHours } = siteConfig.organization;

  const churchNode: Record<string, unknown> = {
    "@type": ["Church", "Organization"],
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(logo),
    },
    image: absoluteUrl(siteConfig.defaultOgImage),
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry,
    },
    openingHoursSpecification: serviceHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${slot.dayOfWeek}`,
      opens: slot.opens,
      closes: slot.closes,
    })),
  };

  if (phone) {
    churchNode.telephone = phone;
  }
  if (sameAs.length > 0) {
    churchNode.sameAs = sameAs;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      churchNode,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: siteConfig.lang,
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function buildWebPageJsonLd(options: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const url = absoluteUrl(options.path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": options.type || "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: options.name,
      description: options.description,
      inLanguage: siteConfig.lang,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
    },
  ];

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbJsonLd(options.breadcrumbs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBlogPostingJsonLd(options: {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  date?: string;
  createdAt?: string;
  authorName: string;
  category?: string;
}) {
  const url = absoluteUrl(`/blogs/${options.id}`);
  const datePublished = toIsoDate(options.date) || toIsoDate(options.createdAt);

  const article: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: options.title,
    description: options.excerpt,
    image: absoluteUrl(options.image || siteConfig.defaultOgImage),
    author: {
      "@type": "Person",
      name: options.authorName,
    },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: siteConfig.lang,
  };

  if (datePublished) {
    article.datePublished = datePublished;
  }
  if (options.category) {
    article.articleSection = options.category;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      article,
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Blogs", path: "/blogs" },
        { name: options.title },
      ]),
    ],
  };
}

export function buildEventJsonLd(options: {
  id: string;
  title: string;
  description: string;
  image?: string;
  date?: string;
  location?: string;
  price?: string;
  status?: string;
}) {
  const url = absoluteUrl(`/events/${options.id}`);
  const startDate = toIsoDate(options.date);

  const eventNode: Record<string, unknown> = {
    "@type": "Event",
    "@id": `${url}#event`,
    name: options.title,
    description: options.description,
    url,
    image: absoluteUrl(options.image || siteConfig.defaultOgImage),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    organizer: { "@id": ORGANIZATION_ID },
    location: {
      "@type": "Place",
      name: options.location || siteConfig.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.organization.address.streetAddress,
        addressLocality: siteConfig.organization.address.addressLocality,
        addressRegion: siteConfig.organization.address.addressRegion,
        postalCode: siteConfig.organization.address.postalCode,
        addressCountry: siteConfig.organization.address.addressCountry,
      },
    },
  };

  if (startDate) {
    eventNode.startDate = startDate;
  }

  if (options.price && options.price.toLowerCase() === "free") {
    eventNode.isAccessibleForFree = true;
    eventNode.offers = {
      "@type": "Offer",
      price: "0",
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
      url,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      eventNode,
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Events", path: "/events" },
        { name: options.title },
      ]),
    ],
  };
}

export function buildSermonJsonLd(options: {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  speakerName: string;
  videoEmbedUrl?: string;
  videoTitle?: string;
}) {
  const url = absoluteUrl(`/sermons/${options.slug}`);
  const datePublished = toIsoDate(options.date);

  const article: Record<string, unknown> = {
    "@type": "Article",
    "@id": `${url}#sermon`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: options.title,
    description: options.excerpt,
    image: absoluteUrl(options.image),
    author: {
      "@type": "Person",
      name: options.speakerName,
    },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: siteConfig.lang,
  };
  if (datePublished) {
    article.datePublished = datePublished;
  }

  const graph: Record<string, unknown>[] = [
    article,
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Sermons", path: "/sermons" },
      { name: options.title },
    ]),
  ];

  if (options.videoEmbedUrl) {
    const videoNode: Record<string, unknown> = {
      "@type": "VideoObject",
      name: options.videoTitle || options.title,
      description: options.excerpt,
      thumbnailUrl: [absoluteUrl(options.image)],
      embedUrl: options.videoEmbedUrl,
      publisher: { "@id": ORGANIZATION_ID },
    };
    if (datePublished) {
      videoNode.uploadDate = datePublished;
    }
    graph.push(videoNode);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildMinistryJsonLd(options: {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
}) {
  const url = absoluteUrl(`/ministries/${options.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: options.title,
        description: options.description,
        serviceType: options.category,
        url,
        image: absoluteUrl(options.image),
        provider: { "@id": ORGANIZATION_ID },
        areaServed: {
          "@type": "City",
          name: siteConfig.organization.address.addressLocality,
        },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Ministries", path: "/ministries" },
        { name: options.title },
      ]),
    ],
  };
}
