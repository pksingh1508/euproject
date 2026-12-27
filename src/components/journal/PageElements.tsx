import { PageLink } from "@/components/journal/PageLink";
import { PageImage } from "@/components/journal/PageImage";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GeistSans } from "geist/font/sans";

type Action = [href: string, label: string];

export function Panorama({
  title,
  image,
  description,
  primary,
  secondary,
}: {
  title: string;
  image: string;
  description?: string;
  primary: Action;
  secondary: Action;
}) {
  return (
    <section className="panorama">
      <PageImage
        src={"/assets/hero/" + image + ".webp"}
        fetchPriority="high"
        alt=""
      />
      <div className="arrive">
        <h1 className={GeistSans.className + " w-full max-w-5xl"}>{title}</h1>
        {description && <p>{description}</p>}
        <div className="choices">
          {[primary, secondary].map(([href, label]) => (
            <PageLink key={href} href={href}>
              {label}
              {href.startsWith("#") ? <ArrowDown /> : <ArrowUpRight />}
            </PageLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NextStep({
  href = "/contact",
  label = "Talk to our team",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <PageLink className="invitation" href={href}>
      {label}
      <ArrowUpRight />
    </PageLink>
  );
}

export function Contents({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="toc">
      <div className="contents">
        <strong>{title}</strong>
        {children}
      </div>
      <details className="compactContents">
        <summary>
          {title}
          <ArrowDown size={18} />
        </summary>
        <section>{children}</section>
      </details>
    </aside>
  );
}
