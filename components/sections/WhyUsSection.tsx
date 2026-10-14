import Swoosh from "@/components/ui/Swoosh";
import CountUp from "@/components/ui/CountUp";
import { SCHOOL_STATS } from "@/lib/stats";
import Container from "@/components/ui/Container";

const reasons = [
  {
    title: "One supplier, Nursery to Class 12",
    description: "Every class and subject from a single publisher.",
  },
  {
    title: "Made for Tier 2 and Tier 3 schools",
    description: "Shaped by how these classrooms really work.",
  },
  {
    title: "Custom titles for your school",
    description: "Copies, diaries and editions with your school's name.",
  },
  {
    title: "Curriculum-aligned, classroom-tested",
    description: "Clear, practical lessons teachers can rely on.",
  },
];

// Divider classes per item so the grid reads as 1 column (horizontal rules),
// 2x2 (cross) and 4 columns (vertical rules) without extra wrappers.
const reasonBorders = [
  "sm:pl-0",
  "border-t sm:border-t-0 sm:border-l",
  "border-t sm:pl-0 lg:border-t-0 lg:border-l lg:pl-6",
  "border-t sm:border-l lg:border-t-0",
];

export default function WhyUsSection() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <h2 className="font-display text-4xl leading-[1.1] font-bold sm:text-5xl">
            <span className="text-ink-black block">Why schools</span>
            <span className="text-maroon-plate block">
              <span className="relative inline-block whitespace-nowrap">
                choose us.
                <Swoosh />
              </span>
            </span>
          </h2>
          <p className="text-sage-mute max-w-md text-base leading-relaxed lg:justify-self-end">
            From nursery rhymes to Class 12 practical records, schools across
            Rajasthan and Uttarakhand rely on us for books that work in their
            classrooms.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 divide-x divide-black/10 border-y border-black/10 sm:mt-14">
          {SCHOOL_STATS.map((stat) => (
            <div key={stat.label} className="px-2 py-6 text-center sm:px-4 sm:py-8">
              <dt className="font-display text-ink-black text-[clamp(1.75rem,8.5vw,3rem)] leading-none font-bold lining-nums tabular-nums sm:text-5xl">
                <CountUp value={stat.value} />
              </dt>
              <dd className="text-sage-mute mt-2 text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <ol className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              className={`grid grid-cols-[2rem_1fr] gap-x-2 border-black/10 py-4 sm:block sm:px-6 sm:py-6 ${reasonBorders[index]}`}
            >
              <span className="text-saffron-ink pt-1 text-xs font-semibold tabular-nums sm:pt-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-ink-black text-lg leading-snug text-balance sm:mt-3 sm:text-xl">
                {reason.title}
              </h3>
              <p className="text-sage-mute col-start-2 mt-1.5 text-sm leading-relaxed text-pretty sm:mt-2">
                {reason.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
