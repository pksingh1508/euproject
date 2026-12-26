import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/common/ArticleView";
import { BLOGS } from "@/constants/blogs";
import { getBlogBySlug } from "@/lib/articles";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every hardcoded post at build time. */
export function generateStaticParams() {
  return BLOGS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog Post Not Found | EU Prime Serwis" };

  return {
    title: `${post.title} | EU Prime Serwis`,
    description: post.excerpt,
    alternates: { canonical: "/blog/" + slug },
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return <ArticleView article={post} base="/blog" />;
}
