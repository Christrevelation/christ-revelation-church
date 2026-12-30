import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetail from "@/components/blogs/BlogDetail";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBlogPostingJsonLd, toIsoDate } from "@/lib/seo/jsonld";
import { getBlogPostById, getPublishedBlogPosts } from "@/lib/seo/serverData";
import { isValidImageSrc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getBlogPostById(id);

  if (!post) {
    return buildPageMetadata({
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
      path: `/blogs/${encodeURIComponent(id)}`,
      noIndex: true,
    });
  }

  const authorName =
    typeof post.author === "string"
      ? post.author
      : post.author?.name || "Christ Revelation Church";
  const image = isValidImageSrc(post.image) ? post.image : undefined;

  return buildPageMetadata({
    title: post.title,
    description:
      post.excerpt ||
      `Read ${post.title} from Christ Revelation Church in Birmingham, UK.`,
    path: `/blogs/${encodeURIComponent(post.id)}`,
    image,
    imageAlt: post.title,
    type: "article",
    publishedTime: toIsoDate(post.date) || toIsoDate(post.createdAt),
    authors: [authorName],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogPostById(id),
    getPublishedBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const authorName =
    typeof post.author === "string"
      ? post.author
      : post.author?.name || "Christ Revelation Church";

  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <JsonLd
        data={buildBlogPostingJsonLd({
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          image: isValidImageSrc(post.image) ? post.image : undefined,
          date: post.date,
          createdAt: post.createdAt,
          authorName,
          category: post.category,
        })}
      />
      <BlogDetail id={id} initialBlog={post} initialPosts={allPosts} />
    </main>
  );
}
