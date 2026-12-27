"use client";
import { PageLink } from "@/components/journal/PageLink";

import { client, slots, enabled } from "@/lib/ads";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    adsbygoogle?: Record<string, never>[];
    googlefc?: {
      callbackQueue?: { CONSENT_API_READY: () => void }[];
      showRevocationMessage?: () => void;
    };
  }
}
export function PrivacyChoices() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (!client) return;
    let active = true;
    const api = (window.googlefc ??= {});
    (api.callbackQueue ??= []).push({
      CONSENT_API_READY: () => {
        if (active && window.googlefc?.showRevocationMessage)
          setAvailable(true);
      },
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <PageLink
      href="/privacy#advertising"
      onClick={(event) => {
        if (available && window.googlefc?.showRevocationMessage) {
          window.googlefc.showRevocationMessage();
          event.preventDefault();
        }
      }}
    >
      {available ? "Privacy and cookie settings" : "Advertising and cookies"}
    </PageLink>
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
