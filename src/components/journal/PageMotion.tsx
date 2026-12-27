"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollReveals } from "./ScrollReveals";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Chapter({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".chapterTitle span", {
          opacity: 0.1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 94%",
            end: "top 58%",
            scrub: 0.3,
          },
        });
      });
      media.add(
        "(min-width: 901px) and (min-height: 550px) and (prefers-reduced-motion: no-preference)",
        () => {
          const heading =
            root.current!.querySelector<HTMLElement>(".chapterTitle")!;
          ScrollTrigger.create({
            trigger: heading,
            start: "top 18%",
            endTrigger: root.current,
            end: () =>
              "bottom " +
              (window.innerHeight * 0.18 + heading.offsetHeight) +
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
    <section className="chapter" id="details" ref={root}>
      <div>
        <h2 className="chapterTitle">
          {title.split(" ").map((word, i) => (
            <span key={i}>{word} </span>
          ))}
        </h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(bar.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: bar.current!.parentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    });
    return () => media.revert();
  }, []);
  return <div ref={bar} aria-hidden className="readProgress" />;
}

// Some touch browsers delay :active until release. Keep native scrolling and
// link activation intact, and release immediately when a gesture takes over.
function useTouchPress() {
  useEffect(() => {
    let pressed: HTMLElement | null = null;
    function release() {
      pressed?.removeAttribute("data-touch-press");
      pressed = null;
    }
    function start(event: PointerEvent) {
      release();
      if (
        !event.isPrimary ||
        event.pointerType === "mouse" ||
        !(event.target instanceof Element)
      )
        return;
      pressed = event.target.closest<HTMLElement>(
        "a[href], button:enabled, summary",
      );
      pressed?.setAttribute("data-touch-press", "");
    }
    const controller = new AbortController();
    const options = { capture: true, passive: true, signal: controller.signal };
    window.addEventListener("pointerdown", start, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", release, options);
    window.addEventListener("blur", release, options);
    return () => {
      controller.abort();
      release();
    };
  }, []);
}

// Smooth scrolling belongs to in-page links only. Keeping the root at
// scroll-behavior:auto lets history and ScrollTrigger restore exact offsets.
export function RouteMotion() {
  useTouchPress();
  const path = usePathname();
  const previousPath = useRef(path);
  useEffect(() => {
    function anchorClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        !(event.target instanceof Element) ||
        !event.target.closest('a[href^="#"]')
      )
        return;
      const root = document.documentElement;
      root.dataset.anchorScroll = "";
      requestAnimationFrame(() => delete root.dataset.anchorScroll);
    }
    document.addEventListener("click", anchorClick);
    return () => document.removeEventListener("click", anchorClick);
  }, []);
  useGSAP(
    () => {
      const navigating = previousPath.current !== path;
      previousPath.current = path;
      const main = document.getElementById("main")!;
      const media = gsap.matchMedia();
      // A streamed route can commit its loading boundary before the anchor
      // exists. Wait for the actual page before positioning or revealing it.
      function enter() {
        if (main.querySelector(".routeLoading")) return;
        observer.disconnect();
        const hash = navigating && window.location.hash.slice(1);
        if (hash)
          document
            .getElementById(hash)
            ?.scrollIntoView({ behavior: "instant" });
        media.add("(prefers-reduced-motion: no-preference)", () => {
          // Avoid transforms on the ancestors of pinned and fixed elements.
          const items = navigating
            ? main.querySelectorAll<HTMLElement>(
                ".coverLinks > *, .choices > *, .articleTools > *, .filters > *",
              )
            : null;
          if (items?.length)
            gsap.fromTo(
              items,
              { y: 9, opacity: 0.4 },
              {
                opacity: 1,
                y: 0,
                duration: 0.32,
                stagger: { amount: Math.min(0.12, (items.length - 1) * 0.025) },
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          return scrollReveals(main);
        });
      }
      const observer = new MutationObserver(enter);
      observer.observe(main, { childList: true, subtree: true });
      enter();
      return () => {
        observer.disconnect();
        media.revert();
      };
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  return <div className="routeProgress" aria-hidden="true" />;
}
