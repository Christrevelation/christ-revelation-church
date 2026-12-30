import type { Metadata } from "next";
import EventsHero from "@/components/events/EventsHero";
import EventsListSection from "@/components/events/EventsListSection";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { getPublishedEvents } from "@/lib/seo/serverData";

export const dynamic = "force-dynamic";

const title = "Events";
const description =
  "Join upcoming church events, worship gatherings, conferences, workshops, and community outreach at Christ Revelation Church in Birmingham.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/events",
});

export default async function EventsPage() {
  const initialEvents = await getPublishedEvents();

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/events",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Events" },
          ],
        })}
      />
      <EventsHero />
      <EventsListSection initialEvents={initialEvents} />
      <CtaSection />
    </main>
  );
}
