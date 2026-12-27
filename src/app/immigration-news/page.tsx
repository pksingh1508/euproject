import { Panorama, NextStep } from "@/components/journal/PageElements";
import { Collection } from "@/components/journal/Stories";
import { news } from "@/lib/publishing";
export const metadata = {
  title: "Immigration news | EU Prime Serwis",
  description:
    "Policy changes and travel updates for workers, families and employers in Europe.",
  alternates: { canonical: "/immigration-news" },
};
export default function News() {
  return (
    <div className="inside archive">
      <Panorama
        title="Immigration news"
        image="eu-flag"
        description={metadata.description}
        primary={["#browse", "Browse news"]}
        secondary={["/blog", "All guides"]}
      />
      <Collection stories={news} />
      <NextStep href="/blog" label="Explore the guides" />
    </div>
  );
}
