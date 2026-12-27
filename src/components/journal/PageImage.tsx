"use client";

import { useCallback, type ComponentPropsWithoutRef } from "react";

// Share one observer across the grid. Keep shimmer layers offscreen at rest.
let visibility: IntersectionObserver | undefined;
function watchPlaceholder(img: HTMLImageElement) {
  visibility ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const image = entry.target as HTMLImageElement;
      image.toggleAttribute(
        "data-loading",
        entry.isIntersecting && !image.complete,
      );
    }
  });
  visibility.observe(img);
}

// Leave server-rendered images visible. Only paint a placeholder while the
// browser is fetching an image, including lazy images below the fold.
export function PageImage({
  src,
  alt = "",
  ...props
}: ComponentPropsWithoutRef<"img">) {
  const track = useCallback(
    (img: HTMLImageElement | null) => {
      if (!img || img.complete) return;
      if (img.loading === "lazy") watchPlaceholder(img);
      else img.dataset.loading = "";
      const finish = () => {
        visibility?.unobserve(img);
        const visible = img.hasAttribute("data-loading");
        delete img.dataset.loading;
        if (
          visible &&
          img.naturalWidth &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          img.animate([{ opacity: 0 }, {}], {
            duration: 320,
            easing: "ease-out",
          });
        }
      };
      img.addEventListener("load", finish);
      img.addEventListener("error", finish);
      return () => {
        visibility?.unobserve(img);
        delete img.dataset.loading;
        img.removeEventListener("load", finish);
        img.removeEventListener("error", finish);
      };
    },
    [src],
  );
  return <img ref={track} src={src} alt={alt} {...props} />;
}
