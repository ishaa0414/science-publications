import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type GradeCard = {
  cardBg: string;
  dark?: boolean;
  heading: string;
  body: string;
  count: string;
  covers: { src: string; alt: string }[];
};

const gradeCards: GradeCard[] = [
  {
    cardBg: "#ffddaa",
    heading: "Class 12 Practical Records",
    body: "Practical record books for Biology, Chemistry, and Physics — based on the latest NCERT syllabus, in Hindi and English medium.",
    count: "Physics · Chemistry · Biology",
    covers: [
      { src: "/images/practical-chemistry-english.jpeg", alt: "Practical Chemistry, Class XII" },
      { src: "/images/practical-biology-english.jpeg", alt: "Practical Biology, Class XII" },
    ],
  },
  {
    cardBg: "#2665d6",
    dark: true,
    heading: "Examination Idea Series",
    body: "Our flagship exam-prep series for Class X and XII, published for 40 years — every core subject, in Hindi and English medium.",
    count: "Class X · Class XII",
    covers: [
      { src: "/images/examination-idea-mathematics-class-10-english.jpeg", alt: "Examination Idea: Mathematics, Class X" },
      { src: "/images/examination-idea-biology-class-12-english.jpeg", alt: "Examination Idea: Biology, Class XII" },
    ],
  },
  {
    cardBg: "#feacfe",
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
    <section className="bg-linen-canvas py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-sage-mute text-xs font-semibold tracking-[0.2em] uppercase">
            Our Catalog
          </span>

          <h2 className="text-ink-black mt-3 text-4xl leading-none font-extrabold sm:text-5xl lg:text-6xl">
            Browse by category
          </h2>

          <p className="text-sage-mute mt-4 max-w-lg text-base sm:text-lg">
            All titles are available on request — our team typically responds
            the same day.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gradeCards.map((card) => (
            <div
              key={card.heading}
              className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl p-8 transition-transform duration-200 hover:-translate-y-1"
              style={{ backgroundColor: card.cardBg }}
            >
              <h3
                className={`text-2xl leading-tight font-extrabold sm:text-3xl ${card.dark ? "text-white" : "text-ink-black"}`}
              >
                {card.heading}
              </h3>
              <p
                className={`mt-4 text-sm leading-relaxed sm:text-base ${card.dark ? "text-white/80" : "text-ink-black/70"}`}
              >
                {card.body}
              </p>

              <p
                className={`mt-4 text-xs font-semibold tracking-wide uppercase ${card.dark ? "text-white/70" : "text-ink-black/60"}`}
              >
                {card.count}
              </p>

              <div className="relative mt-auto flex flex-none items-end justify-center gap-3 pt-8">
                <div
                  aria-hidden
                  className="bg-white-plate/30 pointer-events-none absolute -right-6 -bottom-10 h-40 w-40 rounded-full blur-sm"
                />
                {card.covers.map((cover, i) => (
                  <div
                    key={cover.src}
                    className={`relative aspect-3/4 w-28 overflow-hidden rounded-lg bg-white shadow-xl transition-transform duration-200 sm:w-32 ${
                      i === 0
                        ? "-rotate-6 group-hover:-translate-x-1 group-hover:-rotate-12"
                        : "-ml-10 rotate-6 group-hover:translate-x-1 group-hover:rotate-12 sm:-ml-12"
                    }`}
                  >
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 640px) 256px, 224px"
                      quality={100}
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
