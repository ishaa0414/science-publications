type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-display text-ink text-3xl font-bold sm:text-4xl">
        {value}
      </span>
      <span className="text-ink/60 font-mono text-xs tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
}
