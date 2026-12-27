import { Children, isValidElement } from "react";
import { Contents, NextStep, Panorama } from "../journal/PageElements";
import { ReadingProgress } from "../journal/PageMotion";

type Props = { children: React.ReactNode; title: string };
type SectionProps = Props & { number: number; id?: string };

export function LegalPage({ crumb, children }: Props & { crumb: string }) {
  const privacy = crumb === "Privacy Policy";
  return (
    <article className="inside policy">
      <ReadingProgress />
      <Panorama
        title={crumb}
        image="company-registration"
        primary={["#policy", "Read policy"]}
        secondary={
          privacy
            ? ["#advertising", "Cookie choices"]
            : ["/contact", "Contact us"]
        }
      />
      <div className="policyBody" id="policy">
        <Contents title="On this page">
          {Children.map(children, (child) =>
            isValidElement<SectionProps>(child) ? (
              <a
                href={"#" + (child.props.id ?? "policy-" + child.props.number)}
              >
                {child.props.title}
              </a>
            ) : null,
          )}
        </Contents>
        <div>{children}</div>
      </div>
      <NextStep />
    </article>
  );
}
export function LegalSection({ id, number, title, children }: SectionProps) {
  return (
    <section className="entry" id={id ?? "policy-" + number}>
      <h2>{title}</h2>
      <div className="bodytext">{children}</div>
    </section>
  );
}
export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}
