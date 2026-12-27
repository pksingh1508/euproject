"use client";
import { BookmarkButton } from "./BookmarkButton";
import { PageLink } from "@/components/journal/PageLink";

import { usePathname } from "next/navigation";
import {
  Search,
  Bookmark,
  AlignRight,
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  Users,
  Handshake,
  LayoutGrid,
  BookOpen,
  Plus,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useState, useContext, useEffect, useRef, createContext } from "react";
import { ArticlePicker, type SearchItem } from "./ArticlePicker";
gsap.registerPlugin(useGSAP);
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
  return <BookmarkButton saved={on} onToggle={() => toggle(url)} />;
}
export function Brand() {
  return (
    <PageLink href="/" className="brand">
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
    </PageLink>
  );
}
export function FooterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = "footer-" + title;
  return (
    <section className="footGroup">
      <h2>
        <span>{title}</span>
        <button
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
        >
          {title}
          <Plus size={20} />
        </button>
      </h2>
      <div className="fold" id={id} data-expanded={expanded}>
        <div>{children}</div>
      </div>
    </section>
  );
}
const serviceIcons = [
  BriefcaseBusiness,
  Building2,
  Users,
  Handshake,
  LayoutGrid,
  BookOpen,
];
type Panel = "Menu" | "Search" | "Saved articles";
type Links = string[][];
export function Header({
  library,
  services,
  sections,
  company,
}: {
  library: SearchItem[];
  services: Links;
  sections: Links;
  company: Links;
}) {
  const pathname = usePathname();
  const { items, toggle } = useContext(Saved);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [fromMenu, setFromMenu] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const closing = useRef(false);
  const serviceActive = services.some(([url]) => url === pathname);

  function open(name: Panel) {
    if (closing.current) return;
    if (dropdown.current) dropdown.current.open = false;
    setFromMenu(panel === "Menu");
    if (!panel) setExpanded(serviceActive);
    setPanel(name);
  }
  useGSAP(
    () => {
      const el = dialog.current;
      if (!el || !panel) return;
      const opening = !el.open;
      // Keep the sheet within the visible area above an on-screen keyboard.
      const viewport = panel === "Menu" ? null : window.visualViewport;
      const fit = () => {
        if (!viewport) return;
        el.style.setProperty("--visible-height", viewport.height + "px");
        el.style.setProperty(
          "--keyboard-inset",
          Math.max(
            0,
            window.innerHeight - viewport.height - viewport.offsetTop,
          ) + "px",
        );
      };
      fit();
      let frame = 0;
      const scheduleFit = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          fit();
        });
      };
      viewport?.addEventListener("resize", scheduleFit);
      viewport?.addEventListener("scroll", scheduleFit);
      if (opening) el.showModal();
      el.scrollTop = 0;
      el.querySelector<HTMLElement>(
        panel === "Search" ? "input" : ".dismiss",
      )?.focus({ preventScroll: true });
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const sheet = window.matchMedia("(max-width: 640px)").matches;
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline.from(
          el,
          panel === "Menu" && opening
            ? { xPercent: 100, duration: 0.45 }
            : panel !== "Menu" && sheet && opening
              ? { yPercent: 100, duration: 0.43 }
              : { opacity: 0, y: 20, scale: 0.975, duration: 0.32 },
        );
        if (panel === "Menu")
          timeline.from(
            ".menu > *, .menuContact",
            {
              y: 14,
              opacity: 0,
              stagger: 0.025,
              duration: 0.32,
              clearProps: "transform,opacity",
            },
            0.12,
          );
        else {
          const rows = el.querySelectorAll(
            ".result:nth-child(-n+5), .pickerEmpty",
          );
          if (rows.length)
            timeline.from(
              rows,
              {
                opacity: 0,
                y: 12,
                duration: 0.32,
                stagger: 0.04,
                clearProps: "transform,opacity",
              },
              0.1,
            );
        }
      });
      return () => {
        cancelAnimationFrame(frame);
        viewport?.removeEventListener("resize", scheduleFit);
        viewport?.removeEventListener("scroll", scheduleFit);
        media.revert();
      };
    },
    { scope: dialog, dependencies: [panel], revertOnUpdate: true },
  );

  function dismiss() {
    const el = dialog.current;
    if (!el || closing.current) return;
    closing.current = true;
    const finish = () => {
      el.close();
      delete el.dataset.closing;
      closing.current = false;
      setPanel(null);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const drawer = el.classList.contains("drawer");
    const sheet = !drawer && window.matchMedia("(max-width: 640px)").matches;
    el.dataset.closing = "";
    gsap.to(el, {
      ...(drawer
        ? { xPercent: 100 }
        : sheet
          ? { yPercent: 100 }
          : { opacity: 0, y: 12, scale: 0.975 }),
      ease: "power2.in",
      duration: drawer || sheet ? 0.23 : 0.16,
      overwrite: true,
      clearProps: "transform,opacity",
      onComplete: finish,
    });
  }
  useEffect(() => {
    const close = (e: Event) => {
      const d = dropdown.current;
      if (
        d &&
        (!d.contains(e.target as Node) || (e.target as Element).closest("a"))
      )
        d.open = false;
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
  const nav = ([url, label]: string[], index?: number) => {
    const Icon = index === undefined ? null : serviceIcons[index];
    return (
      <PageLink
        key={url}
        href={url}
        aria-current={
          pathname === url || pathname.startsWith(url + "/")
            ? "page"
            : undefined
        }
      >
        {Icon && <Icon size={18} />} {label}
      </PageLink>
    );
  };
  const drawer = panel === "Menu" || fromMenu;
  return (
    <header className="masthead wrap">
      <div className="head">
        <Brand />
        <nav aria-label="Main">
          {sections.map((link) => nav(link))}
          <details
            ref={dropdown}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
          >
            <summary
              className={
                serviceActive || pathname === company[1][0]
                  ? "currentService"
                  : undefined
              }
            >
              Services <ChevronDown size={15} />
            </summary>
            <div>{[...services, company[1]].map(nav)}</div>
          </details>
          {nav(company[0])}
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
            className="icon savedButton"
            aria-label="Saved articles"
            onClick={() => open("Saved articles")}
          >
            <Bookmark />
            {items.length > 0 && <i />}
          </button>
          <ThemeToggle />
          <PageLink
            className="contactButton"
            href={company[2][0]}
            aria-current={pathname === company[2][0] ? "page" : undefined}
          >
            {company[2][1]} <ArrowUpRight />
          </PageLink>
          <button
            className="mobile icon"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={drawer && !!panel}
            onClick={() => open("Menu")}
          >
            <AlignRight />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        className={panel === "Menu" ? "drawer" : "lookup"}
        aria-label={panel ?? undefined}
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onClick={(e) => {
          if (
            e.target === dialog.current ||
            ((e.target as Element).closest("a[href]") &&
              !e.metaKey &&
              !e.ctrlKey &&
              !e.shiftKey &&
              !e.altKey &&
              e.button === 0)
          )
            dismiss();
        }}
      >
        <div className="panel">
          <div className="panelTop">
            {fromMenu && (
              <button
                className="icon"
                aria-label="Back to menu"
                onClick={() => open("Menu")}
              >
                <ArrowLeft />
              </button>
            )}
            {panel === "Menu" ? (
              <>
                <Brand />
                <ThemeToggle />
              </>
            ) : (
              <h2>{panel}</h2>
            )}
            <button
              aria-label="Close"
              className="icon dismiss"
              onClick={dismiss}
            >
              <X />
            </button>
          </div>
          {panel === "Menu" ? (
            <>
              <div className="shortcuts">
                <button onClick={() => open("Search")}>
                  <Search size={19} />
                  Search
                </button>
                <button onClick={() => open("Saved articles")}>
                  <Bookmark size={19} />
                  Saved{items.length > 0 ? " (" + items.length + ")" : ""}
                </button>
              </div>
              <div className="menu" role="navigation" aria-label="Mobile">
                {sections.map((link) => nav(link))}
                <div>
                  <button
                    aria-expanded={expanded}
                    aria-controls="mobileServices"
                    className={serviceActive ? "currentService" : undefined}
                    onClick={() => setExpanded(!expanded)}
                  >
                    Services
                    <Plus />
                  </button>
                  <div
                    id="mobileServices"
                    className="fold"
                    data-expanded={expanded}
                  >
                    <div>{services.map(nav)}</div>
                  </div>
                </div>
                {nav(company[0])}
                {nav(company[1])}
              </div>
              <PageLink href={company[2][0]} className="menuContact">
                Contact us <ArrowUpRight />
              </PageLink>
            </>
          ) : (
            panel && (
              <ArticlePicker
                key={panel}
                library={library}
                saved={items}
                savedOnly={panel === "Saved articles"}
                toggle={toggle}
              />
            )
          )}
        </div>
      </dialog>
    </header>
  );
}
