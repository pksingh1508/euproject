import { origin } from "@/lib/publishing";
export default function robots() {
  return { rules: { user: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" };
}
