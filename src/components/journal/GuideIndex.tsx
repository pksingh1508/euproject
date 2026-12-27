import { PageLink } from "@/components/journal/PageLink";
import { Panorama, NextStep } from "./PageElements";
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
    <div className="inside archive">
      <Panorama
        title={all ? "Blog & guides" : topic.label}
        image={all ? "warsaw" : "passport"}
        description={
          all
            ? "Practical guides to work permits, residence, business and daily life across Europe."
            : "Explore all " + topic.items.length + " guides in this section."
        }
        primary={["#browse", "Browse guides"]}
        secondary={["/immigration-news", "Latest news"]}
      />
      <div
        id="browse"
        className="filters"
        role="navigation"
        aria-label="Guide categories"
      >
        {topics.map((x) => (
          <PageLink
            prefetch={false}
            key={x.id}
            aria-current={topic === x ? "page" : undefined}
            href={guideUrl(x, 1)}
          >
            {x.label}
          </PageLink>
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
          <PageLink
            prefetch={false}
            rel="prev"
            aria-label="Previous page"
            href={guideUrl(topic, page - 1)}
          >
            <ArrowLeft size={17} />
          </PageLink>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => {
          if (n !== 1 && n !== total && Math.abs(page - n) > 1)
            return n === 2 || n === total - 1 ? <span key={n}>…</span> : null;
          return (
            <PageLink
              prefetch={false}
              key={n}
              aria-label={"Page " + n}
              aria-current={n === page ? "page" : undefined}
              href={guideUrl(topic, n)}
            >
              {n}
            </PageLink>
          );
        })}
        {page < total && (
          <PageLink
            prefetch={false}
            rel="next"
            aria-label="Next page"
            href={guideUrl(topic, page + 1)}
          >
            <ArrowRight size={17} />
          </PageLink>
        )}
      </div>
      <NextStep />{" "}
    </div>
  );
}
