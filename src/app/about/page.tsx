import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutImageSection from "@/components/about/AboutImageSection";
import AboutDetails from "@/components/about/AboutDetails";
import AboutMeetSection from "@/components/about/AboutMeetSection";
import AboutCultureSection from "@/components/about/AboutCultureSection";
import AboutGallerySection from "@/components/about/AboutGallerySection";
import AlternatingFeatureSection from "@/components/home/AlternatingFeatureSection";
import CtaSection from "@/components/home/CtaSection";
import FeaturesGridSection from "@/components/home/FeaturesGridSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

const title = "About Us";
const description =
  "Discover the story, mission, leadership, and welcoming Pentecostal community of Christ Revelation Church in Birmingham, UK.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="w-full flex flex-col bg-dark min-h-screen">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "AboutPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/about",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "About" },
          ],
        })}
      />
      <AboutHero />
      <AboutIntro />
      <AboutImageSection />
      <AboutDetails />
      <AlternatingFeatureSection />
      <FeaturesGridSection />
      <AboutMeetSection />
      <AboutCultureSection />
      <AboutGallerySection />
      <CtaSection />
    </main>
  );
}
