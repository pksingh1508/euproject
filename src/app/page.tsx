import { PageLink } from "@/components/journal/PageLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featured, news, services } from "@/lib/publishing";
import { Cards } from "@/components/journal/Stories";
import { Ad } from "@/components/journal/Advertising";
import {
  Cover,
  Gallery,
  ServicePanels,
  Examples,
  Topics,
} from "@/components/journal/FrontPage";

export const metadata = { alternates: { canonical: "/" } };

const covers = [
  {
    item: featured[0],
    lines: ["Work permits", "in Poland"],
    description:
      "From your first job offer to your visa application, follow the steps to work legally in Poland.",
  },
  {
    item: featured[7],
    lines: ["Family life", "in Poland"],
    description:
      "Find out who can join you in Poland and which documents you’ll need for family reunification.",
  },
  {
    item: featured[4],
    lines: ["Starting up", "in Poland"],
    description:
      "Compare company structures and learn how to register your business in Poland.",
  },
  {
    item: featured[2],
    lines: ["Finding work", "in Europe"],
    description:
      "Compare Poland, Lithuania, Germany and Croatia as destinations for your first job abroad.",
  },
];

export default function Home() {
  return (
    <div className="edition">
      <Cover slides={covers} />
      <section className="my-12" aria-labelledby="compare-offers">
        <div className="line">
          <h2 id="compare-offers">Which job leaves you more after rent?</h2>
        </div>
        <div className="grid gap-6 rounded-2xl bg-[var(--selected)] p-5 md:grid-cols-2 md:p-8">
          <div className="space-y-4 leading-relaxed">
            <p>
              Imagine two offers in Poland. The warehouse job pays 400 zł more
              each month, but the packing job includes a shuttle and cheaper
              housing. Compare the same month using take-home pay, excluding
              optional overtime.
            </p>
            <p>
              The packing job leaves you 300 zł more before food and other
              expenses. If the shuttle skips your night shift, an extra 300 zł
              in monthly fares would erase that advantage. Ask for the shift
              timetable and housing charges in writing.
            </p>
            <PageLink className="inline-block font-semibold underline underline-offset-4" href="/blog/compare-salaries-europe-rent">
              Compare your own offers step by step
            </PageLink>
          </div>
          <table className="w-full self-center text-right text-sm tabular-nums sm:text-base">
            <caption className="pb-3 text-left font-semibold">Example monthly budget in Polish złoty</caption>
            <thead>
              <tr>
                <th scope="col" className="text-left">Item</th>
                <th scope="col">Warehouse</th>
                <th scope="col">Packing</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Take-home pay", "5,200", "4,800"],
                ["Housing", "−1,600", "−1,100"],
                ["Commute", "−200", "0"],
                ["Left over", "3,400", "3,700"],
              ].map(([label, warehouse, packing]) => (
                <tr key={label} className="border-b border-current/20 last:border-0 last:font-bold">
                  <th scope="row" className="py-3 text-left font-medium">{label}</th>
                  <td>{warehouse}</td>
                  <td>{packing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="bulletin">
        <div className="line">
          <h2>Immigration news archive</h2>
          <PageLink href="/immigration-news">
            View all news <ArrowRight />
          </PageLink>
        </div>
        <Cards stories={news.slice(0, 4)} />
      </section>
      <Ad />
      <Gallery>
        <Cards stories={[featured[1], featured[2], featured[3]]} previews />
      </Gallery>
      <Topics topics={[...new Set(featured.map((x) => x.category))]} />
      <section>
        <div className="line">
          <h2>Work with us</h2>
          <PageLink href="/our-serwis">
            All services <ArrowRight />
          </PageLink>
        </div>
        <ServicePanels links={services.slice(0, 4)} />
      </section>
      <section>
        <div className="line">
          <h2>Life in Poland</h2>
          <PageLink href="/blog">
            All guides <ArrowRight />
          </PageLink>
        </div>
        <Cards stories={[featured[9], featured[6], featured[7]]} />
      </section>
      <Ad placement="article" />
      <Examples />
      <PageLink className="invitation" href="/contact">
        Talk to our team <ArrowUpRight />
      </PageLink>
    </div>
  );
}
