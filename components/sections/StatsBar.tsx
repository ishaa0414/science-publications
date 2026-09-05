import StatCard from "@/components/ui/StatCard";

const stats = [
  { value: "40+", label: "Years of Publishing" },
  { value: "200+", label: "Titles in Print" },
  { value: "1983", label: "Founded" },
  { value: "Jaipur", label: "Home Base" },
];

export default function StatsBar() {
  return (
    <section className="border-ink/10 border-y bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
}
