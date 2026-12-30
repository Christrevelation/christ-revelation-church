import type { Metadata } from "next";
import PrayerRequestHero from "@/components/prayer-request/PrayerRequestHero";
import AboutSection from "@/components/home/AboutSection";
import PrayerRequestForm from "@/components/prayer-request/PrayerRequestForm";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

const title = "Prayer Request";
const description =
  "Submit a confidential prayer request to Christ Revelation Church. Our pastoral and intercessory prayer teams are honored to stand with you in faith.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/prayer-request",
});

export default function PrayerRequestPage() {
  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "WebPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/prayer-request",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Prayer Request" },
          ],
        })}
      />
      <PrayerRequestHero />
      <AboutSection />
      <PrayerRequestForm />
      <CtaSection />
    </main>
  );
}
