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
    <>
      <div className="intro">
        <small>Newsroom</small>
        <h1>Immigration news</h1>
        <p>{metadata.description}</p>
      </div>
      <Collection stories={news} />
    </>
  );
}
