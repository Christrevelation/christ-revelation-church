import type { Metadata } from "next";
import MinistriesHero from "@/components/ministries/MinistriesHero";
import MinistriesList from "@/components/ministries/MinistriesList";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

const title = "Our Ministries";
const description =
  "Explore Worship, Outreach, Prayer, and Kids Ministries at Christ Revelation Church in Birmingham and find your place to serve and grow.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/ministries",
});

export default function MinistriesPage() {
  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/ministries",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Ministries" },
          ],
        })}
      />
      <MinistriesHero />
      <MinistriesList />
      <CtaSection />
    </main>
  );
}
