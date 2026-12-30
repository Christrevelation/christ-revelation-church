import { supabase } from "@/lib/supabase";
import { mapDbRowToBlogPost } from "@/lib/blogUtils";
import { mapDbRowToAdminEvent } from "@/lib/eventUtils";
import { INITIAL_BLOGS, INITIAL_EVENTS } from "@/lib/mockData";
import type { BlogPost } from "@/lib/useBlogPosts";
import type { AdminEvent } from "@/components/admin/events/EventForm";

const BLOG_ALIAS_MAP: Record<string, string> = {
  "blog-1": "worship-opens-doors",
  "1": "worship-opens-doors",
  "blog-2": "prayer-is-the-key",
  "2": "prayer-is-the-key",
  "blog-3": "christmas-music-festival",
  "3": "christmas-music-festival",
  "blog-4": "our-story-and-mission",
  "4": "our-story-and-mission",
};

/**
 * Server-side fetch for a single published blog post.
 * Queries Supabase first, falling back to INITIAL_BLOGS if Supabase is unreachable or empty.
 */
export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const decodedId = decodeURIComponent(id);
  const mappedId = BLOG_ALIAS_MAP[decodedId] || decodedId;
  const altId = id.startsWith("blog-") ? id.replace(/^blog-/, "") : `blog-${id}`;

  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .or(
        `id.eq."${id}",id.eq."${decodedId}",id.eq."${mappedId}",id.eq."${altId}"`
      )
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      const mapped = mapDbRowToBlogPost(data);
      if (mapped.status !== "Draft") {
        return mapped;
      }
      return null;
    }
  } catch {
    // Fall through to static fallback
  }

  const fallback = (INITIAL_BLOGS as BlogPost[]).find(
    (b) =>
      b.id === id ||
      b.id === decodedId ||
      b.id === mappedId ||
      b.id === altId
  );
  if (fallback && fallback.status !== "Draft") {
    return fallback;
  }
  return null;
}

/**
 * Server-side fetch for all published blog posts (used in /blogs SSR and sitemap.xml).
 */
export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .neq("status", "Draft")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      return data.map(mapDbRowToBlogPost).filter((p) => p.status !== "Draft");
    }
  } catch {
    // Fall through to static fallback
  }

  return (INITIAL_BLOGS as BlogPost[]).filter((p) => p.status !== "Draft");
}

/**
 * Server-side fetch for a single event.
 * Queries Supabase first, falling back to INITIAL_EVENTS if Supabase is unreachable or empty.
 */
export async function getEventById(id: string): Promise<AdminEvent | null> {
  const decodedId = decodeURIComponent(id);

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .or(`id.eq."${id}",id.eq."${decodedId}"`)
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      return mapDbRowToAdminEvent(data);
    }
  } catch {
    // Fall through to static fallback
  }

  const fallback = INITIAL_EVENTS.find(
    (e) => e.id === id || e.id === decodedId
  );
  return fallback || null;
}

/**
 * Server-side fetch for all events (used in /events SSR and sitemap.xml).
 */
export async function getPublishedEvents(): Promise<AdminEvent[]> {
  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      return data.map(mapDbRowToAdminEvent);
    }
  } catch {
    // Fall through to static fallback
  }

  return INITIAL_EVENTS;
}
