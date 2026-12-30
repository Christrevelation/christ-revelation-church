import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SermonDetail from "@/components/sermons/SermonDetail";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { SERMONS, findSermonById } from "@/lib/sermons";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildSermonJsonLd, toIsoDate } from "@/lib/seo/jsonld";

export function generateStaticParams() {
  return SERMONS.map((sermon) => ({ id: sermon.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const sermon = findSermonById(id);

  if (!sermon) {
    return buildPageMetadata({
      title: "Sermon Not Found",
      description: "The requested sermon could not be found.",
      path: `/sermons/${encodeURIComponent(id)}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${sermon.title} — Sermons`,
    description: sermon.excerpt,
    path: `/sermons/${sermon.slug}`,
    image: sermon.image,
    imageAlt: sermon.title,
    type: "article",
    publishedTime: toIsoDate(sermon.date),
    authors: [sermon.speaker.name],
  });
}

export default async function SermonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sermon = findSermonById(id);

  if (!sermon) {
    notFound();
  }

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildSermonJsonLd({
          slug: sermon.slug,
          title: sermon.title,
          excerpt: sermon.excerpt,
          image: sermon.image,
          date: sermon.date,
          speakerName: sermon.speaker.name,
          videoEmbedUrl: sermon.videoEmbedUrl,
          videoTitle: sermon.videoTitle,
        })}
      />
      <SermonDetail id={id} />
      <CtaSection />
    </main>
  );
}
