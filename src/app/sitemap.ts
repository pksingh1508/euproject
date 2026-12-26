import { browsePages } from "@/lib/guide-index";
import {
  library,
  sections,
  policies,
  company,
  services,
  origin,
} from "@/lib/publishing";
export default function sitemap() {
  return [...sections, ...company, ...policies, ...services]
    .map(([path]) => ({ url: origin + path }))
    .concat(
      browsePages.map(({ topic, page }) => ({
        url: origin + "/blog/browse/" + topic + "/" + page,
      })),
    )
    .concat(library.map((item) => ({ url: origin + item.href })));
}
