import { notFound } from "next/navigation";
import { GuideIndex } from "@/components/journal/GuideIndex";
import { topics, browsePages, guideUrl, pageCount } from "@/lib/guide-index";

type Props = { params: Promise<{ topic: string; page: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return browsePages;
}
async function resolve({ params }: Props) {
  const { topic: id, page: raw } = await params;
  const topic = topics.find((x) => x.id === id);
  const page = Number(raw);
  if (
    !topic ||
    !Number.isInteger(page) ||
    page < 1 ||
    page > pageCount(topic) ||
    String(page) !== raw ||
    (topic.id === "all" && page === 1)
  )
    notFound();
  return { topic, page };
}
export async function generateMetadata(props: Props) {
  const { topic, page } = await resolve(props);
  const name = topic.id === "all" ? "Blog & guides" : topic.label;
  return {
    title: name + " · Page " + page + " | EU Prime Serwis",
    description:
      "Explore " +
      topic.items.length +
      " articles in " +
      name +
      " from EU Prime Serwis. Page " +
      page +
      " of " +
      pageCount(topic) +
      ".",
    alternates: { canonical: guideUrl(topic, page) },
  };
}
export default async function Page(props: Props) {
  return <GuideIndex {...await resolve(props)} />;
}
