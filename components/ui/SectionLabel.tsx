export default function SectionLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="text-coral mb-3 inline-block font-mono text-xs font-medium tracking-[0.2em] uppercase">
      {children}
    </span>
  );
}
