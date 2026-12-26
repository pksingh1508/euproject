"use client";
import { usePathname } from "next/navigation";
import {
  Search,
  Bookmark,
  Menu,
  X,
  ChevronDown,
  Moon,
  Sun,
  ArrowUpRight,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useContext, useEffect, useRef, createContext } from "react";
import type { Story } from "@/lib/publishing";
import { articleMatches } from "@/lib/content";
const Saved = createContext<{ items: string[]; toggle: (url: string) => void }>(
  { items: [], toggle: () => {} },
);
export function ReadingList({ children }: { children: React.ReactNode }) {
  const [items, set] = useState<string[]>([]);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("saved-guides") || "[]");
      if (Array.isArray(data)) set(data);
    } catch {}
  }, []);
  function toggle(url: string) {
    const next = items.includes(url)
      ? items.filter((x) => x !== url)
      : [url, ...items];
    set(next);
    try {
      localStorage.setItem("saved-guides", JSON.stringify(next));
    } catch {}
  }
  return <Saved.Provider value={{ items, toggle }}>{children}</Saved.Provider>;
}
export function Save({ url }: { url: string }) {
  const { items, toggle } = useContext(Saved);
  const on = items.includes(url);
  return (
    <button
      className="save icon"
      aria-label={on ? "Remove from saved" : "Save article"}
      aria-pressed={on}
      onClick={() => toggle(url)}
    >
      <Bookmark size={18} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Brand() {
  return (
    <a href="/" className="brand">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
        <circle cx="20" cy="20" r="20" fill="#144ee8" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + i * 30 + " 20 20)"}
            d="M20 3l.7 1.6 1.8.15-1.38 1.18.43 1.8L20 6.75l-1.55.98.43-1.8-1.38-1.18 1.8-.15z"
            fill="#ffdb51"
          />
        ))}
        <path d="M12 15l8 2 8-2v10l-8 2-8-2z" fill="white" />
        <path stroke="#144ee8" d="M20 17v11" />
      </svg>
      <span>
        EU Prime <b>Serwis</b>
      </span>
    </a>
  );
}
type Links = string[][];
export function Header({
  library,
  services,
  sections,
  company,
}: {
  library: Pick<Story, "href" | "title" | "category" | "tags" | "excerpt">[];
  services: Links;
  sections: Links;
  company: Links;
}) {
  const pathname = usePathname(),
    { theme, setTheme } = useTheme();
  const { items } = useContext(Saved);
  const [panel, setPanel] = useState(""),
    [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    dropdown = useRef<HTMLDetailsElement>(null);
  function open(name: string) {
    if (dropdown.current) dropdown.current.open = false;
    setPanel(name);
    setQuery("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    const close = (e: Event) => {
      const d = dropdown.current;
      if (d && !d.contains(e.target as Node)) d.open = false;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dropdown.current) dropdown.current.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const nav = ([url, label]: string[]) => (
    <a
      key={url}
      href={url}
      aria-current={
        pathname === url || pathname.startsWith(url + "/") ? "page" : undefined
      }
    >
      {label}
    </a>
  );
  const results =
    !panel || panel === "Menu"
      ? []
      : panel === "Saved articles"
        ? library.filter((x) => items.includes(x.href))
        : query.trim()
          ? library.filter((x) => articleMatches(x, query))
          : library.slice(0, 12);
  return (
    <header>
      <div className="wrap head">
        <Brand />
        <nav>
          {sections.map(nav)}
          <details ref={dropdown}>
            <summary>
              Services <ChevronDown size={15} />
            </summary>
            <div>
              {services.map(nav)}
              {nav(company[1])}
            </div>
          </details>
          {nav(company[0])}
          {nav(company[2])}
        </nav>
        <div className="actions">
          <button
            className="icon"
            aria-label="Search"
            onClick={() => open("Search")}
          >
            <Search />
          </button>
          <button
            className="icon"
            aria-label="Saved articles"
            onClick={() => open("Saved articles")}
          >
            <Bookmark />
            {items.length > 0 && <i />}
          </button>
          <button
            className="theme icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Moon />
            <Sun />
          </button>
          <button
            className="mobile icon"
            aria-label="Open menu"
            onClick={() => open("Menu")}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={panel}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => setPanel("")}
      >
        <div className="panel">
          <div className="line">
            <h2>{panel}</h2>
            <button
              aria-label="Close"
              className="icon"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {panel === "Menu" ? (
            <div className="menu">
              {[...sections, ...services, ...company].map(nav)}
            </div>
          ) : (
            <>
              {panel === "Search" && (
                <input
                  ref={(el) => {
                    el?.focus();
                  }}
                  type="search"
                  aria-label="Search articles"
                  placeholder="Search guides and news…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              )}
              {results.map((x) => (
                <div className="result" key={x.href}>
                  <a href={x.href}>
                    <small>{x.category}</small>
                    {x.title}
                  </a>
                  {panel === "Search" ? (
                    <ArrowUpRight size={18} />
                  ) : (
                    <Save url={x.href} />
                  )}
                </div>
              ))}
              {!results.length && (
                <p>
                  {panel === "Search"
                    ? "No matches. Try a country or a permit type."
                    : "Use the bookmark on a guide or news article to save it here on this device."}
                </p>
              )}
            </>
          )}
        </div>
      </dialog>
    </header>
  );
}
