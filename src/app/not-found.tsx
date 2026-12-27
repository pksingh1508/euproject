import { Panorama } from "@/components/journal/PageElements";
export default function Missing() {
  return (
    <div className="inside">
      <Panorama
        image="warsaw"
        title="Page not found"
        description="This link may be out of date. You can return home or browse our guides."
        primary={["/", "Return home"]}
        secondary={["/blog", "Browse guides"]}
      />
    </div>
  );
}
