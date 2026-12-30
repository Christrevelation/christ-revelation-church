import type { Metadata } from "next";
import BlogsGrid from "@/components/blogs/BlogsGrid";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { getPublishedBlogPosts } from "@/lib/seo/serverData";

export const dynamic = "force-dynamic";

const title = "Blogs & Stories";
const description =
  "Read faith-building stories, testimonies, devotionals, and community updates from Christ Revelation Church in Birmingham, UK.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/blogs",
});

export default async function BlogsPage() {
  const initialPosts = await getPublishedBlogPosts();

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: `${title} | Christ Revelation Church`,
          description,
          path: "/blogs",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blogs" },
          ],
        })}
      />
      <BlogsGrid initialPosts={initialPosts} />
      <CtaSection />
    </main>
  );
}
