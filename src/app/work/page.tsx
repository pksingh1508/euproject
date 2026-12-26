import { Information, pageMeta } from "@/components/journal/Information";
export const metadata = pageMeta("work");
export default function Page() {
  return <Information page="work" />;
}
