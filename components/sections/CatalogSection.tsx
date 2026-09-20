import Link from "next/link";
import Image from "next/image";
import { BookOpen, ArrowRight } from "lucide-react";

type GradeCard = {
  cardBg: string;
  accent: string;
  heading: string;
  body: string;
  count: string;
  covers: { src: string; alt: string }[];
};

const gradeCards: GradeCard[] = [
  {
    cardBg: "#F3E8F0",
    accent: "#780016",
    heading: "Class 12 Practical Records",
    body: "Practical record books for Biology, Chemistry, and Physics — based on the latest NCERT syllabus, in Hindi and English medium.",
    count: "Physics · Chemistry · Biology",
    covers: [
      { src: "/images/practical-chemistry-english.jpeg", alt: "Practical Chemistry, Class XII" },
      { src: "/images/practical-biology-english.jpeg", alt: "Practical Biology, Class XII" },
    ],
  },
  {
    cardBg: "#E8EEF8",
    accent: "#5B82C4",
    heading: "Examination Idea Series",
    body: "Our flagship exam-prep series for Class X and XII, published for 40 years — every core subject, in Hindi and English medium.",
    count: "Class X · Class XII",
    covers: [
      { src: "/images/examination-idea-mathematics-class-10-english.jpeg", alt: "Examination Idea: Mathematics, Class X" },
      { src: "/images/examination-idea-biology-class-12-english.jpeg", alt: "Examination Idea: Biology, Class XII" },
    ],
  },
  {
    cardBg: "#EAF3EA",
    accent: "#254f1a",
    heading: "MY TUTOR – Skill Book Series",
    body: "A class-wise skill book series for early childhood education — Hindi, English, Maths, and EVS across Nursery, LKG, and UKG.",
    count: "24 books · Nursery–UKG",
    covers: [
      { src: "/images/my-tutor-hindi-1.jpg", alt: "MY TUTOR: Hindi Skill Book 1" },
      { src: "/images/my-tutor-maths-1.jpg", alt: "MY TUTOR: Maths Skill Book 1" },
    ],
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
            Browse by category. All titles are available on request — our
            team typically responds the same day.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gradeCards.map((card) => (
              <div
                key={card.heading}
                className="group relative flex flex-col rounded-2xl border p-8 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                style={{ backgroundColor: card.cardBg, borderColor: `${card.accent}40` }}
              >
                <h3
                  className="text-xl font-bold"
                  style={{ color: card.accent }}
                >
                  {card.heading}
                </h3>
                <p className="text-sage-mute mt-3 text-sm leading-relaxed">
                  {card.body}
                </p>

                <p
                  className="mt-4 text-xs font-semibold tracking-wide uppercase opacity-70"
                  style={{ color: card.accent }}
                >
                  {card.count}
                </p>

                <div className="mt-8 flex flex-none items-end gap-3">
                  {card.covers.map((cover) => (
                    <div
                      key={cover.src}
                      className="border-silver-border/70 relative aspect-3/4 w-20 overflow-hidden rounded-lg border bg-white shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 sm:w-24"
                    >
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="96px"
                        quality={90}
                        className="object-cover object-right"
                      />
                    </div>
                  ))}
                </div>
              </div>
          ))}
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
