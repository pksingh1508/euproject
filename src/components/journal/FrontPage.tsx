"use client";
import { PageLink } from "@/components/journal/PageLink";
import { PageImage } from "@/components/journal/PageImage";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Pause,
  Play,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Story } from "@/lib/publishing";
import { SUCCESS_STORIES } from "@/constants/successStories";
import { Save } from "./Navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Controls({
  name,
  index,
  count,
  set,
}: {
  name: string;
  index: number;
  count: number;
  set: (n: number) => void;
}) {
  return (
    <div className="controls">
      <button
        className="icon"
        aria-label={"Previous " + name}
        onClick={() => set((index + count - 1) % count)}
      >
        <ArrowLeft />
      </button>
      <button
        className="icon"
        aria-label={"Next " + name}
        onClick={() => set((index + 1) % count)}
      >
        <ArrowRight />
      </button>
    </div>
  );
}

type Slide = { item: Story; lines: string[]; description: string };
export function Cover({ slides }: { slides: Slide[] }) {
  const [index, set] = useState(0);
  const { item, lines } = slides[index];
  return (
    <section className="guideCover" aria-label="Featured guides">
      <div className="coverBody">
        <div className="kicker">
          <BookOpen size={19} /> Featured guide
        </div>
        <div aria-live="polite">
          <div key={item.slug} className="arrive">
            <h1 className="w-full max-w-5xl">
              {lines[0]}
              <br />
              <span>{lines[1]}</span>
            </h1>
            <div className="slideStack">
              {slides.map((slide, i) => (
                <p key={slide.item.slug} aria-hidden={i !== index}>
                  {slide.description}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="coverLinks">
          <PageLink href={item.href}>
            Read guide <ArrowUpRight size={20} />
          </PageLink>
          <Save url={item.href} />
        </div>
      </div>
      <div className="coverArt">
        <PageLink href={item.href} aria-label={item.title}>
          <PageImage
            key={item.image}
            fetchPriority="high"
            src={item.image}
            alt=""
          />
        </PageLink>
        <div className="segments">
          {slides.map(({ item: x }, i) => (
            <button
              key={x.slug}
              aria-label={x.title}
              aria-current={index === i}
              onClick={() => set(i)}
            />
          ))}
        </div>
        <Controls name="guide" index={index} count={slides.length} set={set} />
      </div>
    </section>
  );
}

export function Gallery({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".galleryTitle h2 span", {
          opacity: 0.1,
          stagger: 0.18,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 96%",
            end: "top 68%",
            scrub: 0.22,
          },
        });
        gsap.utils
          .toArray<HTMLElement>(".photo", root.current!)
          .forEach((photo) => {
            gsap.fromTo(
              photo,
              { scale: 0.8 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: photo.parentElement,
                  start: "top bottom",
                  end: "top 55%",
                  scrub: 0.35,
                },
              },
            );
            gsap.to(photo, {
              opacity: 0.2,
              ease: "none",
              scrollTrigger: {
                trigger: photo.parentElement,
                start: "top 8%",
                end: () => "+=" + photo.offsetHeight,
                scrub: 0.35,
              },
            });
          });
      });
      media.add(
        "(min-width: 901px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)",
        () => {
          const title =
            root.current!.querySelector<HTMLElement>(".galleryTitle")!;
          ScrollTrigger.create({
            trigger: title,
            start: "top 20%",
            endTrigger: root.current,
            end: () =>
              "bottom " +
              (window.innerHeight * 0.2 + title.offsetHeight) +
              "px",
            pin: true,
            pinSpacing: false,
          });
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="gallery">
      <div>
        <div className="galleryTitle">
          <h2>
            <span>Essential</span> <span>guides</span>
          </h2>
          <PageLink className="link" href="/blog">
            Browse all guides <ArrowRight size={18} />
          </PageLink>
        </div>
      </div>
      {children}
    </section>
  );
}

const photos = [
  "skilled-worker",
  "company-registration",
  "warehouse",
  "partnership",
];
export function ServicePanels({ links }: { links: string[][] }) {
  const [active, set] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          desktop: "(min-width: 901px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        ({ conditions }) => {
          if (!conditions?.motion) return;
          const desktop = conditions.desktop;
          // Keep the reveal separate from the accordion's CSS translate.
          // Direct GSAP transforms absorb the panel offset into a pixel value.
          const reveal = gsap.from(".panels > a", {
            "--entry-x": (index: number) => (desktop ? -18 * index : 0) + "%",
            "--entry-y": (index: number) =>
              (desktop ? 28 + index * 9 : 18) + "px",
            opacity: 0.2,
            stagger: desktop ? 0.065 : 0.045,
            duration: desktop ? 0.68 : 0.42,
            ease: "power3.out",
            clearProps: "--entry-x,--entry-y,opacity",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              once: true,
              fastScrollEnd: true,
            },
          });
          const panels = root.current!;
          const finish = () => reveal.progress(1);
          panels.addEventListener("focusin", finish);
          return () => panels.removeEventListener("focusin", finish);
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div className="panels" ref={root}>
      {links.map(([href, title], i) => (
        <PageLink
          key={href}
          href={href}
          data-active={i === active}
          style={
            {
              "--panel-offset": (i > active ? 1 - i : -i) * 60 + "%",
            } as CSSProperties
          }
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) set(i);
          }}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") set(i);
          }}
        >
          <PageImage
            loading="lazy"
            src={"/assets/hero/" + photos[i] + ".webp"}
            alt=""
          />
          <i aria-hidden>
            <ArrowUpRight />
          </i>
          <span>{title}</span>
        </PageLink>
      ))}
    </div>
  );
}

export function Topics({ topics }: { topics: string[] }) {
  const [paused, set] = useState(false);
  const ticker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ticker.current!;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="ticker" ref={ticker} data-paused={paused}>
      <div>
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={n === 1}>
            {topics.map((topic) => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
        ))}
      </div>
      <button
        className="icon"
        aria-label={paused ? "Play topics" : "Pause topics"}
        onClick={() => set(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}

export function Examples({ directory = false }: { directory?: boolean }) {
  const [index, set] = useState(0);
  return (
    <section className="examples">
      {directory ? (
        <div className="storyPicker" role="group" aria-label="Choose a story">
          {SUCCESS_STORIES.map((person, n) => (
            <button
              key={person.id}
              aria-pressed={index === n}
              onClick={() => set(n)}
            >
              {person.name}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="line">
            <h2>Relocation stories</h2>
            <PageLink href="/success-story">
              View all <ArrowRight />
            </PageLink>
          </div>
          <p>Fictional examples of moving and hiring abroad</p>
        </>
      )}
      <div className="slideStack" aria-live="polite">
        {SUCCESS_STORIES.map((story, i) => (
          <div
            key={story.id}
            aria-hidden={i !== index}
            className={i === index ? "arrive" : undefined}
          >
            <blockquote>“{story.story}”</blockquote>
            <strong>{story.name}</strong> · {story.role}
          </div>
        ))}
      </div>
      <Controls
        name="story"
        index={index}
        count={SUCCESS_STORIES.length}
        set={set}
      />
    </section>
  );
}
