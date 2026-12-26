import { Information, pageMeta } from "@/components/journal/Information";
export const metadata = pageMeta("about");
export default function Page() {
  return <Information page="about" />;
}
