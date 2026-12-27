"use client";
import { PageLink } from "@/components/journal/PageLink";
import { PageImage } from "@/components/journal/PageImage";

import { useState } from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Save } from "./Navigation";
import { Ad } from "./Advertising";
import type { Story } from "@/lib/publishing";
import { formatDate } from "@/lib/content";

export function Stamp({ item }: { item: Story }) {
  return (
    <div className="stamp">
      <time dateTime={item.publishedAt}>
        {formatDate(item.publishedAt, "short")}
      </time>
      <i />
      <Clock3 size={14} />
      {item.readingTime} min read
    </div>
  );
}
export function Cards({
  stories,
  previews = false,
}: {
  stories: Story[];
  previews?: boolean;
}) {
  return (
    <div className="cards grid-flow-dense">
      {stories.map((x) => (
        <article className="card" key={x.href}>
          <PageLink prefetch={false} href={x.href}>
            <div className="photo">
              <PageImage loading="lazy" src={x.image} alt="" />
              <ArrowUpRight aria-hidden className="cardArrow" />
            </div>
            <small>{x.category}</small>
            <h3>{x.title}</h3>
            {previews && <p className="cardPreview">{x.excerpt}</p>}
            <Stamp item={x} />
          </PageLink>
          <Save url={x.href} />
        </article>
      ))}
    </div>
  );
}
export function Collection({ stories }: { stories: Story[] }) {
  const [filter, set] = useState("All");
  const entries = stories.filter(
    (x) => filter === "All" || x.category === filter,
  );
  return (
    <>
      <div
        className="filters"
        id="browse"
        role="group"
        aria-label="News categories"
      >
        {["All", ...new Set(stories.map((x) => x.category))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <p className="range" aria-live="polite">
        {entries.length} {entries.length === 1 ? "article" : "articles"}
      </p>
      <Cards stories={entries.slice(0, 6)} />
      {entries.length >= 6 && <Ad />}
      {entries.length > 6 && <Cards stories={entries.slice(6)} />}
    </>
  );
}
