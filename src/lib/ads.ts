// Public build-time settings. Verification can be deployed before ad serving.
const id = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "ca-pub-2231891160514386";
export const client = id && /^ca-pub-[0-9]{16}$/.test(id) ? id : undefined;
export const slots = {
  content: process.env.NEXT_PUBLIC_ADSENSE_SLOT,
  article:
    process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_SLOT ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT,
};
export const enabled =
  !!client &&
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true" &&
  process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
  /^\d{10}$/.test(slots.content ?? "");
