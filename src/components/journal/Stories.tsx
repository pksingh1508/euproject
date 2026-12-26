"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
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
export function Lead({ stories }: { stories: Story[] }) {
  const [index, set] = useState(0);
  const item = stories[index];
  return (
    <section className="lead" aria-label="Featured guides">
      <a href={item.href} key={item.slug} aria-live="polite">
        <img fetchPriority="high" src={item.image} alt="" />
        <div className="copy">
          <small>{item.category}</small>
          <h1>{item.title}</h1>
          <Stamp item={item} />
        </div>
      </a>
      <div className="feature">
        <span>★</span> Featured guide
      </div>
      <div className="switch">
        {stories.map((x, i) => (
          <button
            aria-current={index === i}
            key={x.slug}
            aria-label={"Show guide " + (i + 1)}
            onClick={() => set(i)}
          />
        ))}
      </div>
      <div className="turn">
        {[-1, 1].map((n) => (
          <button
            className="icon"
            key={n}
            aria-label={n === 1 ? "Next guide" : "Previous guide"}
            onClick={() => set((index + n + stories.length) % stories.length)}
          >
            {n === 1 ? <ArrowRight /> : <ArrowLeft />}
          </button>
        ))}
      </div>
    </section>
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
    <div className="cards">
      {stories.map((x) => (
        <article className="card" key={x.href}>
          <a href={x.href}>
            <div className="photo">
              <img loading="lazy" src={x.image} alt="" />
            </div>
            <small>{x.category}</small>
            <h3>{x.title}</h3>
            {previews && <p className="cardPreview">{x.excerpt}</p>}
            <Stamp item={x} />
          </a>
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
      <div className="filters">
        {["All", ...new Set(stories.map((x) => x.category))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <Cards stories={entries.slice(0, 6)} />
      {entries.length >= 6 && <Ad />}
      {entries.length > 6 && <Cards stories={entries.slice(6)} />}
    </>
  );
}
