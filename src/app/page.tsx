import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import PhilosophySection from "@/components/home/PhilosophySection";
import SermonsSection from "@/components/home/SermonsSection";
import FeaturesGridSection from "@/components/home/FeaturesGridSection";
import AccessibilitySection from "@/components/home/AccessibilitySection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";
import Preloader from "@/components/ui/Preloader";
import AlternatingFeatureSection from "@/components/home/AlternatingFeatureSection";
import GlobalPeacemakersSection from "@/components/home/GlobalPeacemakersSection";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/seo.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildFaqJsonLd } from "@/lib/seo/jsonld";
import { CHURCH_FAQS } from "@/lib/faqs";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.defaultTitle,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...buildFaqJsonLd(CHURCH_FAQS),
        }}
      />
      <Preloader />
      <Hero />
      <AboutSection />
      <AccessibilitySection />
      <ServicesSection />
      <FeaturesGridSection />
      <GlobalPeacemakersSection />
      <PhilosophySection />
      <SermonsSection />
      <AlternatingFeatureSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
