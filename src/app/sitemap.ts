import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/seo.config";
import { SERMONS } from "@/lib/sermons";
import { MINISTRIES } from "@/lib/ministries";
import { getPublishedBlogPosts, getPublishedEvents } from "@/lib/seo/serverData";

export const dynamic = "force-dynamic";

function safeDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? undefined : new Date(parsed);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "/",
    "/about",
    "/sermons",
    "/events",
    "/blogs",
    "/ministries",
    "/gallery",
    "/prayer-request",
    "/contacts",
    "/privacy-policy",
    "/refund-policy",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
  }));

  const sermonEntries: MetadataRoute.Sitemap = SERMONS.map((sermon) => ({
    url: absoluteUrl(`/sermons/${sermon.slug}`),
    lastModified: safeDate(sermon.date),
  }));

  const ministryEntries: MetadataRoute.Sitemap = MINISTRIES.map((ministry) => ({
    url: absoluteUrl(`/ministries/${ministry.slug}`),
  }));

  const [blogs, events] = await Promise.all([
    getPublishedBlogPosts(),
    getPublishedEvents(),
  ]);

  const blogEntries: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: absoluteUrl(`/blogs/${encodeURIComponent(post.id)}`),
    lastModified: safeDate(post.createdAt) || safeDate(post.date),
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((event) => ({
    url: absoluteUrl(`/events/${encodeURIComponent(event.id)}`),
    lastModified: safeDate(event.createdAt) || safeDate(event.date),
  }));

  return [
    ...staticEntries,
    ...sermonEntries,
    ...ministryEntries,
    ...blogEntries,
    ...eventEntries,
  ];
}
