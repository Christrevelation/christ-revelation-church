import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/seo.config";

export interface PageMetadataOptions {
  /** Page-specific title (rendered into titleTemplate unless `absoluteTitle` is true). */
  title?: string;
  /** Render the exact title without appending the site template. */
  absoluteTitle?: boolean;
  /** Meta description (target 120–160 characters). */
  description?: string;
  /** Canonical path (e.g. "/about", "/sermons/worship-opens-doors"). */
  path: string;
  /** Optional share image path or absolute URL. */
  image?: string;
  imageAlt?: string;
  /** Open Graph type. */
  type?: "website" | "article";
  /** Article-specific Open Graph fields. */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  /** Set true on non-indexable pages (admin, thank-you, search, etc.). */
  noIndex?: boolean;
}

/**
 * Shared Next.js Metadata builder reading from `siteConfig`.
 * Ensures unique titles, descriptions, self-referencing canonicals,
 * Open Graph, Twitter cards, and safe robots directives.
 */
export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const {
    title,
    absoluteTitle = false,
    description = siteConfig.description,
    path,
    image = siteConfig.defaultOgImage,
    imageAlt = title || siteConfig.defaultOgImageAlt,
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    noIndex = false,
  } = options;

  const canonical = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(image);
  const resolvedOgTitle = title
    ? absoluteTitle
      ? title
      : `${title} | ${siteConfig.name}`
    : siteConfig.defaultTitle;

  const shouldIndex = !noIndex && siteConfig.isProduction;

  return {
    ...(title
      ? {
          title: absoluteTitle ? { absolute: title } : title,
        }
      : {}),
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: resolvedOgTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: ogImageUrl,
          alt: imageAlt,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: imageAlt,
        },
      ],
      ...(siteConfig.twitterHandle
        ? {
            site: siteConfig.twitterHandle,
            creator: siteConfig.twitterHandle,
          }
        : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : !shouldIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
