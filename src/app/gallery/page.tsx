import type { Metadata } from "next";
import GalleryHero from "@/components/gallery/GalleryHero";
import GallerySection from "@/components/gallery/GallerySection";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

const title = "Gallery";
const description =
  "Explore our photographic archive of Sunday worship, conferences, fellowship, and community moments at Christ Revelation Church.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/gallery",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Gallery" },
          ],
        })}
      />
      <GalleryHero />
      <GallerySection />
      <CtaSection />
    </main>
  );
}
