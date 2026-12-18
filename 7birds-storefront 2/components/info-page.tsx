export function InfoPage({ eyebrow, title, lead, children }: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="info-page section-pad">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead && <p className="info-lead">{lead}</p>}
      <div className="info-body">{children}</div>
    </section>
  );
}
