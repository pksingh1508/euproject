import { PageLink } from "@/components/journal/PageLink";
import { PageImage } from "@/components/journal/PageImage";
import { Contents, NextStep } from "../journal/PageElements";
import { ReadingProgress } from "../journal/PageMotion";
import { GeistSans } from "geist/font/sans";
import { guideSources } from "@/constants/guideSources";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { library, origin, publisher } from "@/lib/publishing";
import type { Article } from "@/lib/content";
import { Ad } from "../journal/Advertising";
import { Save } from "../journal/Navigation";
import { Cards, Stamp } from "../journal/Stories";

function ArticleLink({
  href,
  children,
  title,
}: React.ComponentPropsWithoutRef<"a">) {
  return (
    <PageLink href={href} title={title}>
      {children}
    </PageLink>
  );
}

function official(article: Article) {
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
  const sources = guideSources(article.slug);
  const [name, url] = official(article);
  const schema = {
    "@context": "https://schema.org",
    "@type": base === "/blog" ? "BlogPosting" : "NewsArticle",
    headline: item.title,
    citation: sources.length ? sources.map((source) => source.url) : undefined,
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
    <div className="inside reader">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <ReadingProgress />
        <div className="storyHeading arrive">
          <div className="crumbs">
            <PageLink
              className="link inline-flex items-center gap-2"
              href={base}
            >
              <ArrowLeft size={16} />
              {base === "/blog" ? "Blog & guides" : "Immigration news"}
            </PageLink>

            <small>
              {base === "/blog" ? (
                <PageLink
                  href={
                    "/blog/browse/" +
                    item.category.toLowerCase().replaceAll(" ", "-") +
                    "/1"
                  }
                >
                  {item.category}
                </PageLink>
              ) : (
                item.category
              )}
            </small>
          </div>
          <h1
            className={GeistSans.className + " w-full max-w-5xl"}
            style={{ "--length": item.title.length } as React.CSSProperties}
          >
            {item.title}
          </h1>
          <p>{item.excerpt}</p>
          <div className="articleTools">
            <PageLink href="/about">By {publisher}</PageLink>
            <Stamp item={item} />
            <Save url={item.href} />
          </div>
        </div>
        <div className="photo cover">
          <PageImage src={item.image} fetchPriority="high" alt="" />
        </div>
        <div className="reading">
          <div>
            <div className="prose copybody">
              <Markdown remarkPlugins={[gfm]} components={{ a: ArticleLink }}>
                {start}
              </Markdown>
              {parts.map((part, i) => (
                <section id={"section-" + i} key={i}>
                  <Markdown
                    remarkPlugins={[gfm]}
                    components={{
                      a: ArticleLink,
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
            {sources.length > 0 ? (
              <section id="references" className="note scroll-mt-28">
                <h2 className="text-xl font-semibold">Official references</h2>
                <ul className="mt-4 space-y-5">
                  {sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        className="font-semibold underline underline-offset-4"
                      >
                        {source.name}
                      </a>
                      <p>{source.description}</p>
                    </li>
                  ))}
                </ul>
                <small>
                  Examples are illustrative. Check the current rules with the
                  authority handling your case.
                </small>
              </section>
            ) : (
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
            )}
          </div>
          <Contents title="In this article">
            {headings.map((h, i) => (
              <a key={i} href={"#section-" + i}>
                {h}
              </a>
            ))}
            {sources.length ? (
              <a className="link" href="#references">
                Official references ↓
              </a>
            ) : (
              <a className="link" href={url}>
                {name} <ArrowUpRight size={16} />
              </a>
            )}
          </Contents>
        </div>
      </article>
      <Ad />
      <section className="block">
        <div className="line">
          <h2>Keep reading</h2>
        </div>
        <Cards stories={related} />
      </section>
      <NextStep
        href={base}
        label={base === "/blog" ? "Browse all guides" : "More news"}
      />{" "}
    </div>
  );
}
