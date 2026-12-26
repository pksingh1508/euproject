import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/common/ArticleView";
import { NEWS } from "@/constants/news";
import { getNewsBySlug } from "@/lib/articles";

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every hardcoded article at build time. */
export function generateStaticParams() {
  return NEWS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return { title: "Article Not Found | EU Prime Serwis" };

  return {
    title: `${article.title} | EU Prime Serwis`,
    description: article.excerpt,
    alternates: { canonical: "/immigration-news/" + slug },
    keywords: article.tags,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      images: [article.image],
    },
  };
}

export default async function NewsArticlePage({
  params,
}: NewsArticlePageProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  return <ArticleView article={article} base="/immigration-news" />;
}
