import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Users,
  Handshake,
} from "lucide-react";
import { featured, news, services } from "@/lib/publishing";
import { Lead, Cards } from "@/components/journal/Stories";
import { Ad } from "@/components/journal/Advertising";
import { formatDate } from "@/lib/content";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <div className="front">
        <Lead stories={[featured[0], featured[7], featured[4], featured[2]]} />
        <section className="latest">
          <div className="line">
            <h2>Latest news</h2>
            <a href="/immigration-news">
              View all <ArrowRight />
            </a>
          </div>
          {news.slice(0, 4).map((x) => (
            <a className="brief" href={x.href} key={x.slug}>
              <div className="photo">
                <img src={x.image} alt="" />
              </div>
              <div>
                <small>{x.category}</small>
                <h3>{x.title}</h3>
                <time>{formatDate(x.publishedAt, "short")}</time>
              </div>
            </a>
          ))}
        </section>
      </div>
      <Ad />
      <section className="block">
        <div className="line">
          <h2>Essential guides</h2>
          <a href="/blog">
            All guides <ArrowRight />
          </a>
        </div>
        <Cards stories={[featured[1], featured[2], featured[3]]} />
      </section>
      <section className="block">
        <div className="line">
          <h2>Work with us</h2>
          <a href="/our-serwis">
            All services <ArrowRight />
          </a>
        </div>
        <div className="directory">
          {[BriefcaseBusiness, Building2, Users, Handshake].map((Icon, i) => (
            <a href={services[i][0]} key={i}>
              <Icon />
              {services[i][1]}
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </section>
      <section className="block">
        <div className="line">
          <h2>Life in Poland</h2>
          <a href="/blog">
            Explore the blog <ArrowRight />
          </a>
        </div>
        <Cards stories={[featured[9], featured[6], featured[7]]} />
      </section>
      <Ad placement="article" />
    </>
  );
}
