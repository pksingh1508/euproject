import { guides } from "./publishing";

export const pageSize = 12;
export const topics = [
  { id: "all", label: "All", items: guides },
  ...Array.from(new Set(guides.map((x) => x.category)), (label) => ({
    id: label.toLowerCase().replaceAll(" ", "-"),
    label,
    items: guides.filter((x) => x.category === label),
  })),
];
export type Topic = (typeof topics)[number];
export const pageCount = (topic: Topic) =>
  Math.ceil(topic.items.length / pageSize);
export const guideUrl = (topic: Topic, page: number) =>
  topic.id === "all" && page === 1
    ? "/blog"
    : "/blog/browse/" + topic.id + "/" + page;
export const browsePages = topics
  .flatMap((topic) =>
    Array.from({ length: pageCount(topic) }, (_, i) => ({
      topic: topic.id,
      page: String(i + 1),
    })),
  )
  .slice(1);
