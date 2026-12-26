type Props = { children: React.ReactNode; title: string };
export function LegalPage({ crumb, children }: Props & { crumb: string }) {
  return (
    <div className="legal">
      <div className="intro">
        <small>EU Prime Serwis · Policies</small>
        <h1>{crumb}</h1>
        {crumb === "Privacy Policy" && (
          <a className="link" href="#advertising">
            Advertising and cookie choices ↓
          </a>
        )}
      </div>
      {children}
    </div>
  );
}
export function LegalSection({
  id,
  number,
  title,
  children,
}: Props & { number: number; id?: string }) {
  return (
    <section className="entry scroll-mt-28" id={id}>
      <small>{String(number).padStart(2, "0")}</small>
      <div>
        <h2>{title}</h2>
        <div className="bodytext">{children}</div>
      </div>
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
