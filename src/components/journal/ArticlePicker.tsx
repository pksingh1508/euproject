"use client";
import { BookmarkButton } from "./BookmarkButton";
import { PageLink } from "@/components/journal/PageLink";

import { useRef, useState, useLayoutEffect } from "react";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Newspaper,
  Search,
  SearchX,
  MonitorSmartphone,
  Undo2,
  X,
} from "lucide-react";
import type { Story } from "@/lib/publishing";
import { articleMatches } from "@/lib/content";

export type SearchItem = Pick<
  Story,
  "href" | "title" | "category" | "tags" | "excerpt" | "image" | "readingTime"
>;
const kinds = ["All", "Guides", "News"] as const;
const batch = 12;

export function ArticlePicker({
  library,
  saved,
  savedOnly,
  toggle,
}: {
  library: SearchItem[];
  saved: string[];
  savedOnly: boolean;
  toggle: (url: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const [limit, setLimit] = useState(batch);
  const [removed, setRemoved] = useState<string>();
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const source = savedOnly
    ? saved
        .slice()
        .reverse()
        .map((url) => library.find((x) => x.href === url))
        .filter((x): x is SearchItem => !!x)
    : library;
  const results = source.filter(
    (x) =>
      (kind === "All" ||
        x.href.startsWith(
          kind === "Guides" ? "/blog/" : "/immigration-news/",
        )) &&
      (!query.trim() || articleMatches(x, query)),
  );
  const empty = savedOnly && !source.length;
  // Size the sheet once per opening, including through remove and undo.
  const [compact] = useState(savedOnly && source.length <= 2);
  const positions = useRef(new Map<HTMLElement, number>());
  function rememberRows() {
    if (
      !list.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const viewport = list.current.getBoundingClientRect();
    for (const row of list.current.querySelectorAll<HTMLElement>(".result")) {
      const rect = row.getBoundingClientRect();
      if (rect.top > viewport.bottom + rect.height) break;
      if (rect.bottom >= viewport.top) positions.current.set(row, rect.top);
    }
  }
  useLayoutEffect(() => {
    // Batch geometry reads before starting any compositor animations.
    const moves = [];
    for (const [row, top] of positions.current) {
      if (!row.isConnected) continue;
      const delta = top - row.getBoundingClientRect().top;
      if (Math.abs(delta) > 1) moves.push({ row, delta });
    }
    positions.current.clear();
    const animations = moves.map(({ row, delta }) =>
      row.animate([{ translate: `0 ${delta}px` }, { translate: "0 0" }], {
        duration: 260,
        easing: "cubic-bezier(.22,1,.36,1)",
      }),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [saved]);
  function resetList() {
    setLimit(batch);
    if (list.current) list.current.scrollTop = 0;
  }
  function change(value: string) {
    setQuery(value);
    resetList();
  }
  function clear() {
    change("");
    field.current?.focus({ preventScroll: true });
  }
  function bookmark(item: SearchItem, index: number) {
    if (savedOnly) {
      rememberRows();
      setRemoved(item.href);
      // Keep keyboard focus in the list when the current row disappears.
      const buttons =
        list.current?.querySelectorAll<HTMLButtonElement>(".result button");
      const next =
        buttons?.[index + 1] ??
        buttons?.[index - 1] ??
        list.current
          ?.closest("dialog")
          ?.querySelector<HTMLButtonElement>(".dismiss");
      next?.focus({ preventScroll: true });
    }
    toggle(item.href);
  }
  return (
    <>
      {!empty && (
        <div className="pickerControls">
          <div className="queryBox">
            <Search size={21} />
            <input
              ref={field}
              type="search"
              aria-label={
                savedOnly ? "Search saved articles" : "Search articles"
              }
              placeholder={
                savedOnly ? "Search saved articles…" : "Search guides and news…"
              }
              autoComplete="off"
              value={query}
              onChange={(e) => change(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                const first =
                  list.current?.querySelector<HTMLAnchorElement>(".result a");
                if (e.key === "ArrowDown" && first) {
                  e.preventDefault();
                  first.focus();
                }
                if (e.key === "Enter" && query.trim() && first) {
                  e.preventDefault();
                  first.click();
                }
              }}
            />
            {query && (
              <button
                className="icon"
                aria-label="Clear search"
                onClick={clear}
              >
                <X size={17} />
              </button>
            )}
          </div>
          <div className="pickerBar">
            <div role="group" aria-label="Article type">
              {kinds.map((type) => (
                <button
                  key={type}
                  aria-pressed={kind === type}
                  onClick={() => {
                    setKind(type);
                    resetList();
                  }}
                >
                  {type === "Guides" ? (
                    <BookOpen />
                  ) : type === "News" ? (
                    <Newspaper />
                  ) : null}
                  {type}
                </button>
              ))}
            </div>
            <span role="status">
              {results.length} {results.length === 1 ? "article" : "articles"}
            </span>
          </div>
        </div>
      )}
      <div className="pickerScroll" ref={list} data-compact={compact}>
        {results.length ? (
          <>
            {results.slice(0, limit).map((item, index) => {
              const on = saved.includes(item.href);
              return (
                <div className="result" key={item.href}>
                  <PageLink
                    prefetch={false}
                    href={item.href}
                    onKeyDown={(e) => {
                      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                      const row = e.currentTarget.parentElement;
                      const target =
                        e.key === "ArrowDown"
                          ? row?.nextElementSibling
                          : row?.previousElementSibling;
                      const next =
                        target?.querySelector<HTMLAnchorElement>("a") ??
                        (index === 0 && e.key === "ArrowUp"
                          ? field.current
                          : null);
                      if (next) {
                        e.preventDefault();
                        next.focus();
                      }
                    }}
                  >
                    <span className="thumb">
                      <img src={item.image} loading="lazy" alt="" />
                    </span>
                    <span>
                      <span className="resultMeta">
                        <strong>{item.category}</strong>
                        <span>{item.readingTime} min read</span>
                      </span>
                      <span className="resultTitle">{item.title}</span>
                    </span>
                  </PageLink>
                  <BookmarkButton
                    saved={on}
                    title={item.title}
                    onToggle={() => bookmark(item, index)}
                  />
                </div>
              );
            })}
            {limit < results.length && (
              <button
                className="moreResults"
                onClick={() => setLimit(limit + batch)}
              >
                Show more
              </button>
            )}
          </>
        ) : (
          <div className="pickerEmpty">
            {empty ? (
              <>
                <div className="emptyArt" aria-hidden>
                  {library.slice(0, 3).map((x) => (
                    <img key={x.href} src={x.image} alt="" />
                  ))}
                  <Bookmark size={24} fill="currentColor" />
                </div>
                <h3>No saved articles yet</h3>
                <p>
                  Tap the bookmark on a guide or news article to keep it here on
                  this device.
                </p>
                <PageLink prefetch={false} href="/blog">
                  Explore guides <ArrowRight size={18} />
                </PageLink>
              </>
            ) : (
              <>
                <SearchX size={36} />
                <h3>No matches found</h3>
                <p>Try another keyword or search across all article types.</p>
                <button
                  onClick={() => {
                    setKind("All");
                    clear();
                  }}
                >
                  Reset search
                </button>
              </>
            )}
          </div>
        )}
      </div>
      {savedOnly && !removed && !empty && (
        <div className="deviceNote">
          <MonitorSmartphone size={17} />
          Saved on this device
        </div>
      )}
      {savedOnly && removed && (
        <div className="undoRow">
          <span role="status">Article removed</span>
          <button
            onClick={() => {
              rememberRows();
              toggle(removed);
              setRemoved(undefined);
              requestAnimationFrame(() =>
                list.current
                  ?.querySelector<HTMLButtonElement>(".result button")
                  ?.focus({ preventScroll: true }),
              );
            }}
          >
            <Undo2 size={17} />
            Undo
          </button>
        </div>
      )}
    </>
  );
}
