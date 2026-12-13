type Props = {
  id: string;
  className?: string;
  inlinePoint?: boolean;
  children: React.ReactNode;
};

export function TracePoint({ id, className = "" }: { id: string; className?: string }) {
  return <span className={"trace-point " + className} data-trace-point={id} aria-hidden="true" />;
}

export function RevealSection({ id, className = "", inlinePoint = false, children }: Props) {
  return (
    <section id={id} className={"section reveal-section " + className} aria-labelledby={id + "-title"} data-stage={id}>
      {!inlinePoint && <TracePoint id={id} className="trace-point-top" />}
      <div className="stage-light" aria-hidden="true" />
      <div className="stage-content">{children}</div>
    </section>
  );
}
