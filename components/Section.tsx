export default function Section({
  id,
  cmd,
  children,
}: {
  id: string;
  cmd: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 py-10">
      <h2 className="mb-5 text-sm text-muted">
        <span className="text-accent">moorthy@portfolio</span>:<span className="text-accent2">~</span>$ {cmd}
      </h2>
      {children}
    </section>
  );
}
