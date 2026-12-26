import { featuredGuides } from "@/constants/blogs";
import { getBlogSummaries, getNewsSummaries } from "./articles";

export const origin = "https://euprimeserwis.pl";
export const publisher = "EU Prime Serwis";
export const registration = "KRS 0001133506 · NIP 7011228130 · REGON 529955956";
export const guides = getBlogSummaries().map((item) => ({
  ...item,
  href: "/blog/" + item.slug,
}));
export const featured = featuredGuides.map(
  (post) => guides.find((x) => x.slug === post.slug)!,
);
export const news = getNewsSummaries().map((item) => ({
  ...item,
  href: "/immigration-news/" + item.slug,
}));
export const library = [...guides, ...news];
export type Story = (typeof library)[number];
export const services = [
  ["/work", "Work in Europe"],
  ["/register-company", "Register a company"],
  ["/employer", "For employers"],
  ["/become-partner", "Become a partner"],
  ["/our-serwis", "All services"],
];
export const policies = [
  ["/privacy", "Privacy & cookies"],
  ["/terms", "Terms & conditions"],
  ["/anti-fraud", "Anti-fraud policy"],
  ["/refund", "Refund policy"],
];
export const company = [
  ["/about", "About us"],
  ["/success-story", "Stories"],
  ["/contact", "Contact"],
];
export const sections = [
  ["/", "Home"],
  ["/blog", "Blog & guides"],
  ["/immigration-news", "Immigration news"],
];
