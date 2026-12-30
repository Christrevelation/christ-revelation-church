import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MinistryDetail from "@/components/ministries/MinistryDetail";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { MINISTRIES, findMinistryById } from "@/lib/ministries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildMinistryJsonLd } from "@/lib/seo/jsonld";

export function generateStaticParams() {
  return MINISTRIES.map((ministry) => ({ id: ministry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ministry = findMinistryById(id);

  if (!ministry) {
    return buildPageMetadata({
      title: "Ministry Not Found",
      description: "The requested ministry page could not be found.",
      path: `/ministries/${encodeURIComponent(id)}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: ministry.title,
    description: ministry.subtitle || ministry.description,
    path: `/ministries/${ministry.slug}`,
    image: ministry.image,
    imageAlt: `${ministry.title} at Christ Revelation Church`,
  });
}

export default async function MinistryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ministry = findMinistryById(id);

  if (!ministry) {
    notFound();
  }

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildMinistryJsonLd({
          slug: ministry.slug,
          title: ministry.title,
          description: ministry.description,
          image: ministry.image,
          category: ministry.category,
        })}
      />
      <MinistryDetail id={id} />
      <CtaSection />
    </main>
  );
}
