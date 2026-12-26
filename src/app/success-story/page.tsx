import { SUCCESS_STORIES } from "@/constants/successStories";
import { Ad } from "@/components/journal/Advertising";
export const metadata = {
  title: "Relocation stories | EU Prime Serwis",
  description:
    "Illustrative scenarios about hiring, working and relocating in Europe.",
  alternates: { canonical: "/success-story" },
};
export default function Stories() {
  return (
    <>
      <div className="intro">
        <small>Illustrative examples</small>
        <h1>Relocation stories</h1>
        <p>
          These fictional examples show how workers, families and employers
          might approach a move. Names and experiences are illustrative.
        </p>
      </div>
      <div className="stories">
        {SUCCESS_STORIES.map((x) => (
          <article key={x.id}>
            <small>{x.role}</small>
            <h2>{x.name}</h2>
            <p>{x.story}</p>
          </article>
        ))}
      </div>
      <Ad />
    </>
  );
}
