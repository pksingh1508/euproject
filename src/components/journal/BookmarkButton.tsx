"use client";
import { Bookmark } from "lucide-react";

export function BookmarkButton({
  saved,
  title,
  onToggle,
}: {
  saved: boolean;
  title?: string;
  onToggle: () => void;
}) {
  const label = saved ? "Remove from saved" : "Save article";
  return (
    <button
      className="icon save"
      aria-label={title ? label + " — " + title : label}
      aria-pressed={saved}
      onClick={(event) => {
        // Play only on intent, never when restoring a saved list or filtering.
        if (
          window.matchMedia("(prefers-reduced-motion: no-preference)").matches
        ) {
          event.currentTarget
            .querySelector("svg")
            ?.animate(
              [
                { transform: "scale(.78)" },
                {
                  transform: saved ? "scale(1.03)" : "scale(1.2) rotate(-7deg)",
                  offset: 0.48,
                },
                { transform: "scale(1)" },
              ],
              { duration: saved ? 220 : 360, easing: "ease-out" },
            );
        }
        onToggle();
      }}
    >
      <Bookmark size={title ? 19 : 18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
