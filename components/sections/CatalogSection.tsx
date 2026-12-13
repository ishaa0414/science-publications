import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

type SeriesCard = {
  tint: string;
  heading: string;
  body: string;
  tags: string[];
  covers: { src: string; alt: string }[];
};

const seriesCards: SeriesCard[] = [
  {
    tint: "#fdebd0",
    heading: "Class 12 Practical Records",
    body: "NCERT-based practical record books in Hindi and English medium.",
    tags: ["Physics", "Chemistry", "Biology"],
    covers: [
      { src: "/images/covers/practical-chemistry-english.webp", alt: "Practical Chemistry, Class XII" },
      { src: "/images/covers/practical-biology-english.webp", alt: "Practical Biology, Class XII" },
    ],
  },
  {
    tint: "#dce8f8",
    heading: "Examination Idea Series",
    body: "Our flagship exam-prep series for Class 10 and 12, every core subject.",
    tags: ["Class 10", "Class 12"],
    covers: [
      { src: "/images/covers/examination-idea-mathematics-class-10-english.webp", alt: "Examination Idea: Mathematics, Class X" },
      { src: "/images/covers/examination-idea-biology-class-12-english.webp", alt: "Examination Idea: Biology, Class XII" },
    ],
  },
  {
    tint: "#ece2f6",
    heading: "My Tutor Skill Books",
    body: "Skill books for Hindi, English, Maths and EVS in the early years.",
    tags: ["24 books", "Nursery–UKG"],
    covers: [
      { src: "/images/covers/my-tutor-hindi-1.webp", alt: "MY TUTOR: Hindi Skill Book 1" },
      { src: "/images/covers/my-tutor-maths-1.webp", alt: "MY TUTOR: Maths Skill Book 1" },
    ],
  },
];

export default function CatalogSection() {
  return (
    <section className="bg-linen-canvas flex flex-col justify-center py-10 sm:py-12 lg:min-h-[calc(100svh-70px)] lg:py-8">
      <Container>
        <h2 className="font-display text-3xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
          <span className="text-ink-black">Explore our </span>
          <span className="text-maroon-plate">books</span>
        </h2>
        <p className="text-sage-mute mt-3 max-w-xl text-base sm:text-lg">
          Every title is available on request. We usually reply the same day.
        </p>

        {/* phone: swipeable row that bleeds to the screen edges; sm and up: grid */}
        <div className="-mx-(--gutter) mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-(--gutter) px-(--gutter) pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden">
          {seriesCards.map((card) => (
            <article
              key={card.heading}
              className="border-silver-border bg-white-plate group flex w-[82%] max-w-[300px] flex-none snap-start flex-col overflow-hidden rounded-2xl border sm:w-auto sm:max-w-none"
            >
              <div
                className="flex h-36 items-center justify-center px-4 py-4 sm:h-56 sm:py-5 lg:h-[clamp(11rem,30svh,17rem)]"
                style={{ backgroundColor: card.tint }}
              >
                {card.covers.map((cover, i) => (
                  <div
                    key={cover.src}
                    className={`relative aspect-3/4 h-full overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-200 ${
                      i === 0
                        ? "-rotate-3 group-hover:-rotate-6"
                        : "-ml-6 rotate-3 group-hover:rotate-6"
                    }`}
                  >
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, 40vw"
                      className="object-cover object-right"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-ink-black text-xl leading-tight font-bold sm:text-2xl">
                  {card.heading}
                </h3>
                <p className="text-sage-mute mt-2 text-base leading-relaxed">
                  {card.body}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-linen-canvas text-midnight-ink rounded-full px-4 py-1.5 text-sm"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/catalog"
                  className="text-ink-black hover:text-maroon-plate mt-auto inline-flex w-fit pt-5 items-center gap-2 text-base font-semibold transition-colors"
                >
                  View series <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/catalog"
          className="bg-saffron text-ink-black hover:bg-saffron-hover mt-5 flex w-full items-center justify-center gap-3 rounded-full px-7 py-3.5 text-base font-bold transition-colors sm:mt-6 sm:inline-flex sm:w-auto"
        >
          Browse the full catalog <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
