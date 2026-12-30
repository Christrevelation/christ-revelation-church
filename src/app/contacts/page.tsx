import type { Metadata } from "next";
import ContactSection from "@/components/contacts/ContactSection";
import CtaSection from "@/components/home/CtaSection";
import FaqSection from "@/components/home/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd, buildFaqJsonLd } from "@/lib/seo/jsonld";
import { CHURCH_FAQS } from "@/lib/faqs";

const title = "Contact Us";
const description =
  "Contact Christ Revelation Church in Birmingham, UK for Sunday service details, prayer requests, pastoral support, and outreach enquiries.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/contacts",
});

export default function ContactsPage() {
  const pageGraph = buildWebPageJsonLd({
    type: "ContactPage",
    name: `${title} | Christ Revelation Church`,
    description,
    path: "/contacts",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us" },
    ],
  });

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [...pageGraph["@graph"], buildFaqJsonLd(CHURCH_FAQS)],
        }}
      />
      <ContactSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
