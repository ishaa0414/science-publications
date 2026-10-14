import { FlaskConical, BookOpen, Microscope, School } from "lucide-react";
import type { ComponentType } from "react";
import Container from "@/components/ui/Container";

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
    badgeClass: "bg-saffron",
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
    badgeClass: "bg-saffron",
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
    <div className={`flex items-start ${compact ? "gap-3" : "gap-4"}`}>
      <span
        className={`flex flex-none items-center justify-center rounded-full ${compact ? "h-9 w-9" : "h-12 w-12"} ${stat.badgeClass}`}
      >
        <Icon
          className={`${compact ? "h-4 w-4" : "h-6 w-6"} ${stat.iconClass}`}
        />
      </span>
      <div className="min-w-0">
        <p
          className={`font-bold text-white ${compact ? "text-xl leading-tight" : "text-3xl"}`}
        >
          {stat.value}
        </p>
        <p
          className={`font-semibold text-white ${compact ? "text-xs leading-snug" : "text-base"}`}
        >
          {stat.label}
        </p>
        {stat.description && !compact && (
          <p className="mt-1 text-sm text-white/70">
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
      <div className="bg-maroon-plate w-full overflow-hidden py-7 sm:py-8">
        {/* mobile: moving strip. The track holds two identical groups and slides
            by exactly one group, so the loop is seamless. */}
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:hidden sm:hidden">
          <div className="animate-marquee flex w-max [animation-duration:22s] hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[false, true].map((isCopy) => (
              <ul
                key={String(isCopy)}
                aria-hidden={isCopy || undefined}
                className="flex flex-none gap-10 pr-10"
              >
                {stats.map((stat) => (
                  <li key={stat.label} className="flex-none whitespace-nowrap">
                    <StatItem stat={stat} compact />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* mobile with reduced motion: static 2x2 grid instead */}
        <Container className="hidden grid-cols-2 gap-x-4 gap-y-6 motion-reduce:max-sm:grid">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} compact />
          ))}
        </Container>

        {/* sm and up: static row */}
        <Container className="hidden sm:flex sm:flex-wrap sm:items-stretch sm:gap-8 lg:flex-nowrap">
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
        </Container>
      </div>
    </section>
  );
}
