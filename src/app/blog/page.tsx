import { GuideIndex } from "@/components/journal/GuideIndex";
export const metadata = {
  title: "Blog & guides | EU Prime Serwis",
  description:
    "Practical guides to work permits, residence, business and daily life across Europe.",
  alternates: { canonical: "/blog" },
};
export default function Blog() {
  return <GuideIndex />;
}
