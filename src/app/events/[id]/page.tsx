import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventDetail from "@/components/events/EventDetail";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildEventJsonLd } from "@/lib/seo/jsonld";
import { getEventById, getPublishedEvents } from "@/lib/seo/serverData";
import { isValidImageSrc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventById(id);

  if (!event) {
    return buildPageMetadata({
      title: "Event Not Found",
      description: "The requested event could not be found.",
      path: `/events/${encodeURIComponent(id)}`,
      noIndex: true,
    });
  }

  const description =
    event.subtitle ||
    event.description?.[0] ||
    `Explore schedule, highlights, and registration for ${event.title} at Christ Revelation Church.`;
  const heroImage = (event.images || []).find((img) => isValidImageSrc(img));

  return buildPageMetadata({
    title: event.title,
    description,
    path: `/events/${encodeURIComponent(event.id)}`,
    image: heroImage,
    imageAlt: event.title,
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [event, allEvents] = await Promise.all([
    getEventById(id),
    getPublishedEvents(),
  ]);

  if (!event) {
    notFound();
  }

  const description =
    event.subtitle ||
    event.description?.[0] ||
    `Join ${event.title} at Christ Revelation Church.`;
  const heroImage = (event.images || []).find((img) => isValidImageSrc(img));

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildEventJsonLd({
          id: event.id,
          title: event.title,
          description,
          image: heroImage,
          date: event.date,
          location: event.location,
          price: event.price,
          status: event.status,
        })}
      />
      <EventDetail id={id} initialEvent={event} initialEvents={allEvents} />
      <CtaSection />
    </main>
  );
}
