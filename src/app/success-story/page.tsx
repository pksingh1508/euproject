import { Examples } from "@/components/journal/FrontPage";
import { Panorama, NextStep } from "@/components/journal/PageElements";
import { Ad } from "@/components/journal/Advertising";
export const metadata = {
  title: "Relocation stories | EU Prime Serwis",
  description:
    "Illustrative scenarios about hiring, working and relocating in Europe.",
  alternates: { canonical: "/success-story" },
};
export default function Stories() {
  return (
    <div className="inside">
      <Panorama
        image="relocation"
        title="Relocation stories"
        description="These fictional examples show how workers, families and employers might approach a move. Names and experiences are illustrative."
        primary={["#stories", "Read stories"]}
        secondary={["/our-serwis", "Our services"]}
      />
      <div id="stories">
        <Examples directory />
      </div>
      <Ad />
      <NextStep />
    </div>
  );
}
