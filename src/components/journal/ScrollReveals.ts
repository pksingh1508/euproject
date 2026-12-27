import gsap from "gsap";

// Never hide server-rendered content. Only animate elements that actually
// cross into the viewport, not ones already visible on load or history restore.
const targets = [
  ".block > .line",
  ".edition > section:not(.examples) > .line",
  ".cards > .card:not(.gallery .card)",
  ".places > li",
  ".mailroom > div",
  ".entry",
  ".copybody > section > h2",
  ".note",
  ".pager",
  ".ticker",
  ".examples",
  ".invitation",
  ".footgrid > *",
  ".copyright",
].join(",");

export function scrollReveals(main: HTMLElement) {
  const running = new Map<Element, Animation>();
  const compact = window.matchMedia("(max-width: 900px)");
  const ready = new WeakSet<Element>();

  const observer = new IntersectionObserver((entries) => {
    let previousTop = -Infinity;
    let column = 0;
    for (const {
      target,
      isIntersecting,
      boundingClientRect: rect,
    } of entries) {
      if (!isIntersecting) {
        ready.add(target);
        continue;
      }
      observer.unobserve(target);
      // Jumping to a section, tabbing, or scrolling very quickly should
      // always show the final state immediately.
      if (
        !ready.has(target) ||
        rect.top < window.innerHeight * 0.65 ||
        target.matches(":focus-within, :target")
      )
        continue;

      column = Math.abs(rect.top - previousTop) < 4 ? column + 1 : 0;
      previousTop = rect.top;
      const card = target.matches(".card, .examples, .invitation");
      const distance = compact.matches ? 14 : card ? 32 : 20;
      const animation = target.animate(
        [
          {
            opacity: 0.15,
            transform: `translateY(${distance}px) scale(${card ? 0.985 : 1})`,
          },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: compact.matches ? 420 : 580,
          delay: Math.min(column, 3) * (compact.matches ? 35 : 65),
          easing: "cubic-bezier(.22, 1, .36, 1)",
          fill: "backwards",
        },
      );
      running.set(target, animation);
      animation.onfinish = animation.oncancel = () => running.delete(target);
    }
  });

  document.querySelectorAll(targets).forEach((el) => observer.observe(el));
  // Filtering news replaces cards without changing the route.
  function visitCards(nodes: NodeList, visit: (el: Element) => void) {
    for (const node of nodes) {
      if (!(node instanceof Element)) continue;
      if (node.matches(".card")) visit(node);
      else node.querySelectorAll(".card").forEach(visit);
    }
  }
  const changes = new MutationObserver((records) => {
    for (const record of records) {
      visitCards(record.removedNodes, (card) => observer.unobserve(card));
      visitCards(record.addedNodes, (card) => observer.observe(card));
    }
  });
  if (main.querySelector(".archive"))
    changes.observe(main, { childList: true, subtree: true });

  function finishFocused(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    const el = event.target.closest(targets);
    if (el) running.get(el)?.finish();
  }
  document.addEventListener("focusin", finishFocused);

  // Move only the clipped image, leaving headings and hit targets stationary.
  const image = main.querySelector(".panorama img, .reader .cover img");
  if (image)
    gsap.to(image, {
      "--cover-progress": 1,
      ease: "none",
      scrollTrigger: {
        trigger: image.parentElement,
        start: "top top",
        end: "bottom top",
        scrub: 0.3,
      },
    });
  return () => {
    observer.disconnect();
    changes.disconnect();
    document.removeEventListener("focusin", finishFocused);
    running.forEach((animation) => animation.cancel());
  };
}
