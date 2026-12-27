"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

let activeReveal: ViewTransition | undefined;
let fadeTimer: number | undefined;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    if (!document.startViewTransition) {
      root.classList.add("themeFade");
      setTheme(next);
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(
        () => root.classList.remove("themeFade"),
        340,
      );
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.x + rect.width / 2;
    const y = rect.y + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    root.style.setProperty("--theme-origin", x + "px " + y + "px");
    root.style.setProperty("--theme-radius", Math.ceil(radius) + "px");
    root.classList.add("themeReveal");
    // Commit next-themes before the browser snapshots the new palette.
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    activeReveal = transition;
    transition.finished.finally(() => {
      if (activeReveal !== transition) return;
      activeReveal = undefined;
      root.classList.remove("themeReveal");
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
    });
  }

  return (
    <button
      type="button"
      className={"theme icon " + className}
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <Sun aria-hidden />
      <Moon aria-hidden />
    </button>
  );
}

export default ThemeToggle;
