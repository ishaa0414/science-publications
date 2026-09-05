import Link from "next/link";
import {
  BookOpen,
  Baby,
  Pencil,
  BookMarked,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

type GradeCard = {
  cardBg: string;
  iconBg: string;
  icon: typeof Baby;
  heading: string;
  body: string;
};

const gradeCards: GradeCard[] = [
  {
    cardBg: "#F3E8F0",
    iconBg: "#C47EB5",
    icon: Baby,
    heading: "Nursery & Prep",
    body: "Foundational language, numbers, and activity books for Nursery, LKG, and UKG.",
  },
  {
    cardBg: "#FDF0E6",
    iconBg: "#E8823A",
    icon: Pencil,
    heading: "Grades 1–4",
    body: "Primary titles across all core subjects — one of our strongest and most active categories.",
  },
  {
    cardBg: "#EBF5EE",
    iconBg: "#5AB876",
    icon: BookMarked,
    heading: "Grades 5–7",
    body: "Middle grade titles to support the bridge between primary and secondary education.",
  },
  {
    cardBg: "#E8EEF8",
    iconBg: "#5B82C4",
    icon: GraduationCap,
    heading: "Grades 8–12",
    body: "Senior secondary and board exam titles — built for students who need to perform.",
  },
];

export default function CatalogSection() {
  return (
    <section className="bg-linen-canvas relative overflow-hidden py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-10 grid grid-cols-6 gap-2.5"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="bg-maroon-plate/20 h-1 w-1 rounded-full" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="border-maroon-plate/30 bg-lavender-mist/40 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
            <BookOpen className="text-maroon-plate h-4 w-4" />
            Our Catalog
          </span>

          <h2 className="mt-6 text-4xl leading-none font-extrabold sm:text-5xl lg:text-6xl">
            <span className="text-midnight-ink block">200+ Titles,</span>
            <span className="text-maroon-plate block">Ready to Order.</span>
          </h2>

          <p className="text-sage-mute mt-6 max-w-sm text-base">
            Browse by grade range. All titles are available on request — our
            team typically responds the same day.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gradeCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.heading}
                className="relative rounded-xl border p-6"
                style={{ backgroundColor: card.cardBg, borderColor: `${card.iconBg}40` }}
              >
                <span
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-full sm:h-20 sm:w-20"
                  style={{ backgroundColor: card.iconBg }}
                >
                  <Icon className="text-white-plate h-7 w-7 sm:h-10 sm:w-10" />
                </span>
                <h3
                  className="mt-2 text-xl font-bold"
                  style={{ color: card.iconBg }}
                >
                  {card.heading}
                </h3>
                <p className="text-sage-mute mt-3 max-w-[200px] text-sm leading-relaxed">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center lg:justify-start">
          <Link
            href="/catalog"
            className="bg-maroon-plate text-white-plate inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-semibold transition-colors hover:bg-maroon-plate/90"
          >
            Browse the Full Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
