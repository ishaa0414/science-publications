import { FlaskConical, BookOpen, Microscope, School } from "lucide-react";
import type { ComponentType } from "react";

type Stat = {
  icon: ComponentType<{ className?: string }>;
  badgeClass: string;
  iconClass: string;
  value: string;
  label: string;
  description?: string;
};

const stats: Stat[] = [
  {
    icon: FlaskConical,
    badgeClass: "bg-lime-spark",
    iconClass: "text-ink-black",
    value: "40+",
    label: "Years",
    description: "Continuously in operation",
  },
  {
    icon: BookOpen,
    badgeClass: "bg-lavender-mist",
    iconClass: "text-maroon-plate",
    value: "200+",
    label: "Titles",
    description: "Nursery through Grade 12",
  },
  {
    icon: Microscope,
    badgeClass: "bg-lime-spark",
    iconClass: "text-ink-black",
    value: "40,000+",
    label: "Teachers in our network",
  },
  {
    icon: School,
    badgeClass: "bg-lavender-mist",
    iconClass: "text-maroon-plate",
    value: "5,000+",
    label: "School directors we work with",
  },
];

function StatItem({
  stat,
  compact = false,
}: {
  stat: Stat;
  compact?: boolean;
}) {
  const Icon = stat.icon;
  return (
    <div className="flex items-start gap-4">
      <span
        className={`flex flex-none items-center justify-center rounded-full ${compact ? "h-9 w-9" : "h-12 w-12"} ${stat.badgeClass}`}
      >
        <Icon className={compact ? "h-4 w-4" : `h-6 w-6 ${stat.iconClass}`} />
      </span>
      <div>
        <p
          className={`font-bold text-white ${compact ? "text-lg" : "text-3xl"}`}
        >
          {stat.value}
        </p>
        <p
          className={`font-semibold text-white ${compact ? "text-xs" : "text-base"}`}
        >
          {stat.label}
        </p>
        {stat.description && (
          <p
            className={`mt-1 text-white/70 ${compact ? "text-[11px]" : "text-sm"}`}
          >
            {stat.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="pt-8 sm:pt-10 lg:pt-12">
      <div className="bg-maroon-plate w-full overflow-hidden py-8">
        {/* mobile: auto-swiping strip */}
        <div className="animate-marquee flex w-max gap-8 px-4 sm:hidden">
          {[...stats, ...stats].map((stat, index) => (
            <div key={index} className="w-44 flex-none">
              <StatItem stat={stat} compact />
            </div>
          ))}
        </div>

        {/* sm and up: static row */}
        <div className="hidden px-4 sm:flex sm:flex-wrap sm:items-stretch sm:gap-8 sm:px-6 lg:flex-nowrap lg:px-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="contents">
              <div className="flex flex-1 items-start gap-4 sm:basis-[calc(50%-1rem)] lg:basis-0">
                <StatItem stat={stat} />
              </div>
              {index < stats.length - 1 && (
                <div className="hidden w-px self-stretch bg-white/20 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
