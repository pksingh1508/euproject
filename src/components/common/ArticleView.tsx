import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { library, origin, publisher } from "@/lib/publishing";
import type { Article } from "@/lib/content";
import { Ad } from "../journal/Advertising";
import { Save } from "../journal/Navigation";
import { Cards, Stamp } from "../journal/Stories";

function official(article: Article) {
  if (article.slug === "pesel-number-poland-foreigners")
    return [
      "How to get a PESEL number",
      "https://www.gov.pl/web/gov/uzyskaj-numer-pesel--usluga-dla-cudzoziemcow-en",
    ];
  if (article.slug === "poland-change-employer-single-permit")
    return [
      "Amending a single permit",
      "https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/permit-amendment/",
    ];
  if (article.slug === "mos-residence-application-receipt")
    return [
      "MOS questions and answers",
      "https://www.gov.pl/web/udsc-en/mos-QA",
    ];
  if (article.slug === "poland-work-visa-vs-permit")
    return [
      "Work and residence permissions",
      "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/introduction/",
    ];
  if (article.slug === "poland-marriage-certificate-eu")
    return [
      "Public documents in the EU",
      "https://europa.eu/youreurope/citizens/family/couple/getting-public-documents-accepted/index_en.htm",
    ];
  if (article.slug.includes("ksef"))
    return ["KSeF invoicing system", "https://ksef.podatki.gov.pl/"];
  switch (article.category) {
    case "United Kingdom":
      return [
        "UK Skilled Worker visa",
        "https://www.gov.uk/skilled-worker-visa",
      ];
    case "Germany":
      return ["Make it in Germany", "https://www.make-it-in-germany.com/en/"];
    case "Work Permits":
      return [
        "Polish immigration portal",
        "https://www.mos.cudzoziemcy.gov.pl/en/",
      ];
    case "Working Abroad":
      return ["EURES job mobility portal", "https://eures.europa.eu/index_en"];
    case "Living in Poland":
      return [
        "Living and working in Poland",
        "https://eures.europa.eu/living-and-working/living-and-working-conditions-europe/living-and-working-conditions-poland_en",
      ];
    case "Business":
      return ["Business in Poland", "https://www.biznes.gov.pl/en"];
    case "Schengen & Travel":
      return ["EU travel information", "https://travel-europe.europa.eu/"];
    case "Documents":
      return ["Polish foreign ministry", "https://www.gov.pl/web/diplomacy"];
    case "Poland":
      return ["Polish government", "https://www.gov.pl/web/gov"];
    case "Residence":
      return ["Polish Office for Foreigners", "https://www.gov.pl/web/udsc-en"];
    default:
      return [
        "EU Immigration Portal",
        "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en",
      ];
  }
}

export function ArticleView({
  article,
  base,
}: {
  article: Article;
  base: string;
}) {
  const item = library.find((x) => x.href === base + "/" + article.slug)!;
  // Rotate equally relevant suggestions so each guide leads further into its topic.
  const next = library.indexOf(item) + 1;
  const related = [...library.slice(next), ...library.slice(0, next - 1)]
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  function score(x: Pick<Article, "category" | "tags">) {
    return (
      Number(x.category === article.category) * 3 +
      x.tags.filter((t) =>
        article.tags.some((a) => a.toLowerCase() === t.toLowerCase()),
      ).length
    );
  }
  const [start, ...parts] = article.content.split(/^## /m);
  const headings = parts.map((x) => x.split("\n")[0]);
  const [name, url] = official(article);
  const schema = {
    "@context": "https://schema.org",
    "@type": base === "/blog" ? "BlogPosting" : "NewsArticle",
    headline: item.title,
    datePublished: item.publishedAt,
    image: origin + item.image,
    description: item.excerpt,
    mainEntityOfPage: origin + item.href,
    author: {
      "@type": "Organization",
      name: publisher,
      url: origin + "/about",
    },
    publisher: { "@type": "Organization", name: publisher, url: origin },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <a className="link inline-flex items-center gap-2" href={base}>
        <ArrowLeft size={16} />
        {base === "/blog" ? "Blog & guides" : "Immigration news"}
      </a>
      <article>
        <div className="intro">
          <small>
            {base === "/blog" ? (
              <a
                href={
                  "/blog/browse/" +
                  item.category.toLowerCase().replaceAll(" ", "-") +
                  "/1"
                }
              >
                {item.category}
              </a>
            ) : (
              item.category
            )}
          </small>
          <h1>{item.title}</h1>
          <p>{item.excerpt}</p>
          <div className="articleTools">
            <a href="/about">By {publisher}</a>
            <Stamp item={item} />
            <Save url={item.href} />
          </div>
        </div>
        <div className="reading">
          <div>
            <div className="photo cover">
              <img src={item.image} alt="" />
            </div>
            <div className="prose copybody">
              <Markdown remarkPlugins={[gfm]}>{start}</Markdown>
              {parts.map((part, i) => (
                <section id={"section-" + i} key={i}>
                  <Markdown
                    remarkPlugins={[gfm]}
                    components={{
                      table: ({ children }) => (
                        <div className="overflow-x-auto">
                          <table>{children}</table>
                        </div>
                      ),
                    }}
                  >
                    {"## " + part}
                  </Markdown>
                  {i === Math.floor((parts.length - 1) / 2) &&
                    parts.length > 2 &&
                    article.content.length > 3000 && <Ad placement="article" />}
                </section>
              ))}
            </div>
            <div className="note">
              <strong>Check current requirements</strong>
              <p>
                This article reflects its publication date. Confirm current
                rules with the relevant authority before making plans.
              </p>
              <a className="link" href={url}>
                {name} ↗
              </a>
            </div>
          </div>
          <aside>
            <div className="contents">
              <strong>In this article</strong>
              {headings.map((h, i) => (
                <a key={i} href={"#section-" + i}>
                  {h}
                </a>
              ))}
              <a className="link" href={url}>
                {name} <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>
        </div>
      </article>
      <Ad />
      <section className="block">
        <div className="line">
          <h2>Keep reading</h2>
        </div>
        <Cards stories={related} />
      </section>
    </>
  );
}
