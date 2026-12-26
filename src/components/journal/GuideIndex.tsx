import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  topics,
  guideUrl,
  pageCount,
  pageSize,
  type Topic,
} from "@/lib/guide-index";
import { Cards } from "./Stories";
import { Ad } from "./Advertising";

export function GuideIndex({
  topic = topics[0],
  page = 1,
}: {
  topic?: Topic;
  page?: number;
}) {
  const total = pageCount(topic);
  const offset = (page - 1) * pageSize;
  const entries = topic.items.slice(offset, offset + pageSize);
  const all = topic.id === "all";
  return (
    <>
      <div className="intro">
        <small>Resource library</small>
        <h1>{all ? "Blog & guides" : topic.label}</h1>
        <p>
          {all
            ? "Practical guides to work permits, residence, business and daily life across Europe."
            : "Explore all " + topic.items.length + " guides in this section."}
        </p>
      </div>
      <div className="filters" role="navigation" aria-label="Guide categories">
        {topics.map((x) => (
          <a
            key={x.id}
            aria-current={topic === x ? "page" : undefined}
            href={guideUrl(x, 1)}
          >
            {x.label}
          </a>
        ))}
      </div>
      <p className="range">
        {offset + 1}–{offset + entries.length} of {topic.items.length} guides
      </p>
      <Cards previews stories={entries.slice(0, 6)} />
      {entries.length >= 6 && <Ad />}
      {entries.length > 6 && <Cards previews stories={entries.slice(6)} />}
      <div className="pager" role="navigation" aria-label="Guide pages">
        {page > 1 && (
          <a
            rel="prev"
            aria-label="Previous page"
            href={guideUrl(topic, page - 1)}
          >
            <ArrowLeft size={17} />
          </a>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => {
          if (n !== 1 && n !== total && Math.abs(page - n) > 1)
            return n === 2 || n === total - 1 ? <span key={n}>…</span> : null;
          return (
            <a
              key={n}
              aria-label={"Page " + n}
              aria-current={n === page ? "page" : undefined}
              href={guideUrl(topic, n)}
            >
              {n}
            </a>
          );
        })}
        {page < total && (
          <a rel="next" aria-label="Next page" href={guideUrl(topic, page + 1)}>
            <ArrowRight size={17} />
          </a>
        )}
      </div>
    </>
  );
}
