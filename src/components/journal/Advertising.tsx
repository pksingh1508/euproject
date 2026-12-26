"use client";
import { client, slots, enabled } from "@/lib/ads";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    adsbygoogle?: Record<string, never>[];
    googlefc?: { showRevocationMessage?: () => void };
  }
}
export function PrivacyChoices() {
  if (!enabled) return null;
  return (
    <button
      onClick={() => {
        if (window.googlefc?.showRevocationMessage)
          window.googlefc.showRevocationMessage();
        else location.assign("/privacy#advertising");
      }}
    >
      Privacy choices
    </button>
  );
}
export function Ad({
  placement = "content",
}: {
  placement?: keyof typeof slots;
}) {
  const path = usePathname();
  const slot = slots[placement];
  if (!enabled || !slot || !/^\d{10}$/.test(slot)) return null;
  return <Unit key={path} slot={slot} />;
}
function Unit({ slot }: { slot: string }) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          !entry.isIntersecting ||
          !el.offsetWidth ||
          el.hasAttribute("data-adsbygoogle-status")
        )
          return;
        observer.disconnect();
        try {
          (window.adsbygoogle ??= []).push({});
        } catch {
          el.parentElement?.setAttribute("hidden", "");
        }
      },
      { rootMargin: "350px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <aside className="advert" aria-label="Advertisement">
      Advertisement
      <ins
        className="adsbygoogle"
        ref={ref}
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
