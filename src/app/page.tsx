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
      <section className="bulletin">
        <div className="line">
          <h2>Latest news</h2>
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
