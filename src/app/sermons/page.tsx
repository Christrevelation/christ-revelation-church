import type { Metadata } from "next";
import SermonsHero from "@/components/sermons/SermonsHero";
import SermonsFeatured from "@/components/sermons/SermonsFeatured";
import SermonsListSection from "@/components/sermons/SermonsListSection";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

const title = "Sermons";
const description =
  "Watch and read biblical sermons on worship, prayer, faith, and grace from Pastor Manoj Nair and Christ Revelation Church.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/sermons",
});

export default function SermonsPage() {
  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/sermons",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Sermons" },
          ],
        })}
      />
      <SermonsHero />
      <SermonsFeatured />
      <SermonsListSection />
      <CtaSection />
    </main>
  );
}
