"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import BookCoverCard from "@/components/ui/BookCoverCard";
import Swoosh from "@/components/ui/Swoosh";
import Container from "@/components/ui/Container";

type Medium = "English" | "Hindi";

type Book = {
  title: string;
  meta: string;
  subject: string;
  image: string;
  medium?: Medium;
};

type GradeRange = {
  id: string;
  label: string;
  tint: string;
  description: string;
  books: Book[];
};

const rawRanges: GradeRange[] = [
  {
    id: "class-12-practical",
    label: "Class 12 practical records",
    tint: "#fff1d6",
    description:
      "Practical record books for Class 12 science, based on the latest NCERT syllabus. Available in Hindi and English medium.",
    books: [
      {
        title: "Practical Biology",
        meta: "Class XII · English Medium",
        subject: "Biology",
        image: "/images/covers/practical-biology-english.webp",
      },
      {
        title: "जीव विज्ञान (Practical Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/covers/practical-biology-hindi.webp",
      },
      {
        title: "प्रायोगिक जीव विज्ञान (Practical Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/covers/practical-biology-hindi-2.webp",
      },
      {
        title: "Practical Chemistry",
        meta: "Class XII · English Medium",
        subject: "Chemistry",
        image: "/images/covers/practical-chemistry-english.webp",
      },
      {
        title: "प्रायोगिक रसायन विज्ञान (Practical Chemistry)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/covers/practical-chemistry-hindi.webp",
      },
      {
        title: "रसायन विज्ञान (Chemistry Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/covers/practical-chemistry-hindi-2.webp",
      },
      {
        title: "रसायन विज्ञान (Chemistry Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/covers/practical-chemistry-hindi-3.webp",
      },
      {
        title: "Practical Physics",
        meta: "Class XII · English Medium",
        subject: "Physics",
        image: "/images/covers/practical-physics-english.webp",
      },
      {
        title: "भौतिक विज्ञान (Practical Physics)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/covers/practical-physics-hindi.webp",
      },
      {
        title: "भौतिक विज्ञान (Physics Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/covers/practical-physics-hindi-2.webp",
      },
      {
        title: "भौतिक विज्ञान (Physics Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/covers/practical-physics-hindi-3.webp",
      },
    ],
  },
  {
    id: "examination-idea",
    label: "Examination idea series",
    tint: "#dce8f8",
    description:
      "Our flagship exam-prep series, published for 40 years. Quick chapter reviews, chapterwise questions and answers, and previous years' board questions with solutions. Available for Class 10 and 12 in Hindi and English medium.",
    books: [
      {
        title: "Examination Idea: Mathematics",
        meta: "Class X · English Medium",
        subject: "Mathematics",
        image: "/images/covers/examination-idea-mathematics-class-10-english.webp",
      },
      {
        title: "Examination Idea: Science",
        meta: "Class X · English Medium",
        subject: "Science",
        image: "/images/covers/examination-idea-science-class-10-english.webp",
      },
      {
        title: "Examination Idea: Social Science",
        meta: "Class X · English Medium",
        subject: "Social Science",
        image: "/images/covers/examination-idea-social-science-class-10-english.webp",
      },
      {
        title: "Examination Idea: English",
        meta: "Class X · Hindi Medium",
        subject: "English",
        image: "/images/covers/examination-idea-english-class-10-hindi.webp",
      },
      {
        title: "Examination Idea: हिन्दी",
        meta: "Class X · Hindi Medium",
        subject: "Hindi",
        image: "/images/covers/examination-idea-hindi-class-10.webp",
      },
      {
        title: "Examination Idea: गणित (Mathematics)",
        meta: "Class X · Hindi Medium",
        subject: "Mathematics",
        image: "/images/covers/examination-idea-mathematics-class-10-hindi.webp",
      },
      {
        title: "Examination Idea: संस्कृत (Sanskrit)",
        meta: "Class X · Hindi Medium",
        subject: "Sanskrit",
        image: "/images/covers/examination-idea-sanskrit-class-10.webp",
      },
      {
        title: "Examination Idea: विज्ञान (Science)",
        meta: "Class X · Hindi Medium",
        subject: "Science",
        image: "/images/covers/examination-idea-science-class-10-hindi.webp",
      },
      {
        title: "Examination Idea: सामाजिक विज्ञान (Social Science)",
        meta: "Class X · Hindi Medium",
        subject: "Social Science",
        image: "/images/covers/examination-idea-social-science-class-10-hindi.webp",
      },
      {
        title: "Examination Idea: Biology",
        meta: "Class XII · English Medium",
        subject: "Biology",
        image: "/images/covers/examination-idea-biology-class-12-english.webp",
      },
      {
        title: "Examination Idea: Chemistry",
        meta: "Class XII · English Medium",
        subject: "Chemistry",
        image: "/images/covers/examination-idea-chemistry-class-12-english.webp",
      },
      {
        title: "Examination Idea: Mathematics",
        meta: "Class XII · English Medium",
        subject: "Mathematics",
        image: "/images/covers/examination-idea-mathematics-class-12-english.webp",
      },
      {
        title: "Examination Idea: Physics",
        meta: "Class XII · English Medium",
        subject: "Physics",
        image: "/images/covers/examination-idea-physics-class-12-english.webp",
      },
      {
        title: "Examination Idea: जीव विज्ञान (Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/covers/examination-idea-biology-class-12-hindi.webp",
      },
      {
        title: "Examination Idea: रसायन विज्ञान (Chemistry)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/covers/examination-idea-chemistry-class-12-hindi.webp",
      },
      {
        title: "Examination Idea: Compulsory English",
        meta: "Class XII · Hindi Medium",
        subject: "English",
        image: "/images/covers/examination-idea-compulsory-english-class-12.webp",
      },
      {
        title: "Examination Idea: अनिवार्य हिन्दी (Hindi)",
        meta: "Class XII · Hindi Medium",
        subject: "Hindi",
        image: "/images/covers/examination-idea-hindi-class-12.webp",
      },
      {
        title: "Examination Idea: भौतिक विज्ञान (Physics)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/covers/examination-idea-physics-class-12-hindi.webp",
      },
      {
        title: "Examination Idea: गणित (Mathematics)",
        meta: "Class XII · Hindi Medium",
        subject: "Mathematics",
        image: "/images/covers/examination-idea-mathematics-class-12-hindi.webp",
      },
    ],
  },
  {
    id: "my-tutor",
    label: "My Tutor skill books",
    tint: "#ece2f6",
    description:
      "A class-wise skill book series for early childhood education across Nursery, LKG and UKG. It covers Hindi, English and Maths in all three classes, with EVS added at the UKG level.",
    books: [
      { title: "MY TUTOR: Hindi Skill Book 1", meta: "Nursery", subject: "Hindi", image: "/images/covers/my-tutor-hindi-1.webp" },
      { title: "MY TUTOR: Hindi Skill Book 2", meta: "Nursery", subject: "Hindi", image: "/images/covers/my-tutor-hindi-2.webp" },
      { title: "MY TUTOR: Hindi Skill Book 3", meta: "Nursery", subject: "Hindi", image: "/images/covers/my-tutor-hindi-3.webp" },
      { title: "MY TUTOR: Hindi Skill Book 4", meta: "LKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-4.webp" },
      { title: "MY TUTOR: Hindi Skill Book 5", meta: "LKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-5.webp" },
      { title: "MY TUTOR: Hindi Skill Book 6", meta: "LKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-6.webp" },
      { title: "MY TUTOR: Hindi Skill Book 7", meta: "UKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-7.webp" },
      { title: "MY TUTOR: Hindi Skill Book 8", meta: "UKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-8.webp" },
      { title: "MY TUTOR: Hindi Skill Book 9", meta: "UKG", subject: "Hindi", image: "/images/covers/my-tutor-hindi-9.webp" },
      { title: "MY TUTOR: English Skill Book 1", meta: "Nursery", subject: "English", image: "/images/covers/my-tutor-english-1.webp" },
      { title: "MY TUTOR: English Skill Book 2", meta: "Nursery", subject: "English", image: "/images/covers/my-tutor-english-2.webp" },
      { title: "MY TUTOR: English Skill Book 3", meta: "LKG", subject: "English", image: "/images/covers/my-tutor-english-3.webp" },
      { title: "MY TUTOR: English Skill Book 4", meta: "LKG", subject: "English", image: "/images/covers/my-tutor-english-4.webp" },
      { title: "MY TUTOR: English Skill Book 5", meta: "LKG", subject: "English", image: "/images/covers/my-tutor-english-5.webp" },
      { title: "MY TUTOR: English Skill Book 5(A)", meta: "UKG", subject: "English", image: "/images/covers/my-tutor-english-5a.webp" },
      { title: "MY TUTOR: English Skill Book VI", meta: "UKG", subject: "English", image: "/images/covers/my-tutor-english-6.webp" },
      { title: "MY TUTOR: Maths Skill Book 1", meta: "Nursery", subject: "Maths", image: "/images/covers/my-tutor-maths-1.webp" },
      { title: "MY TUTOR: Maths Skill Book 2", meta: "Nursery", subject: "Maths", image: "/images/covers/my-tutor-maths-2.webp" },
      { title: "MY TUTOR: Maths Skill Book 3", meta: "Nursery", subject: "Maths", image: "/images/covers/my-tutor-maths-3.webp" },
      { title: "MY TUTOR: Maths Skill Book 4", meta: "LKG", subject: "Maths", image: "/images/covers/my-tutor-maths-4.webp" },
      { title: "MY TUTOR: Maths Skill Book 5", meta: "LKG", subject: "Maths", image: "/images/covers/my-tutor-maths-5.webp" },
      { title: "MY TUTOR: Maths Skill Book 6", meta: "UKG", subject: "Maths", image: "/images/covers/my-tutor-maths-6.webp" },
      { title: "MY TUTOR: Maths Skill Book 7", meta: "UKG", subject: "Maths", image: "/images/covers/my-tutor-maths-7.webp" },
      { title: "MY TUTOR: EVS Skill Book", meta: "UKG", subject: "Environmental Studies", image: "/images/covers/my-tutor-evs-1.webp" },
    ],
  },
];

const DEVANAGARI = /[ऀ-ॿ]/;

// TODO: verify medium for each title with the client. Inferred from the existing
// meta text, then Devanagari in the title. My Tutor Maths and EVS books are unset.
function inferMedium(book: Book, rangeId: string): Medium | undefined {
  if (/hindi medium/i.test(book.meta)) return "Hindi";
  if (/english medium/i.test(book.meta)) return "English";
  if (DEVANAGARI.test(book.title)) return "Hindi";
  if (rangeId === "my-tutor") {
    if (book.subject === "Hindi") return "Hindi";
    if (book.subject === "English") return "English";
    return undefined;
  }
  return "English";
}

const gradeRanges: GradeRange[] = rawRanges.map((range) => ({
  ...range,
  books: range.books.map((book) => ({
    ...book,
    medium: book.medium ?? inferMedium(book, range.id),
  })),
}));

const ROMAN_CLASSES: Record<string, string> = { X: "10", XII: "12" };

function metaLine(book: Book): string {
  const classPart = book.meta
    .split(" · ")[0]
    .replace(
      /^Class (\w+)$/,
      (_, roman: string) => `Class ${ROMAN_CLASSES[roman] ?? roman}`,
    );
  return [classPart, book.subject, book.medium ? `${book.medium} medium` : null]
    .filter(Boolean)
    .join(" · ");
}

function splitTitle(title: string): { main: string; english?: string } {
  const match = title.match(/^(.*?)\s*\((.+)\)\s*$/);
  if (match && DEVANAGARI.test(match[1])) {
    return { main: match[1], english: match[2] };
  }
  return { main: title };
}

// Extra words people type that are not in the book data.
const SUBJECT_ALIASES: Record<string, string> = {
  Mathematics: "maths math",
  "Environmental Studies": "evs",
  "Social Science": "sst",
};

// Everything a visitor might search for on one book, lower-cased.
function searchText(book: Book, rangeLabel: string): string {
  const { main, english } = splitTitle(book.title);
  return [
    main,
    english,
    book.title,
    book.meta,
    metaLine(book),
    book.subject,
    SUBJECT_ALIASES[book.subject],
    rangeLabel,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

const MEDIUM_OPTIONS = [
  { value: "all", label: "All mediums" },
  { value: "English", label: "English" },
  { value: "Hindi", label: "Hindi" },
] as const;

type MediumFilter = (typeof MEDIUM_OPTIONS)[number]["value"];

// Height of the sticky navbar in px. The filter bar sticks directly below it.
const NAV_HEIGHT = 70;

function pillClasses(active: boolean, small = false) {
  return `rounded-full font-semibold whitespace-nowrap transition-colors ${
    small ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-sm"
  } ${active ? "bg-black text-white" : "text-black hover:bg-black/5"}`;
}

export default function CatalogBrowser() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [mediumFilter, setMediumFilter] = useState<MediumFilter>("all");
  const [query, setQuery] = useState("");
  const [stuck, setStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const el = sentinelRef.current;
      if (el) setStuck(el.getBoundingClientRect().top <= NAV_HEIGHT);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every word typed must appear somewhere in the book's details.
  const queryTokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const visibleRanges = gradeRanges
    .filter((range) => activeFilter === "all" || range.id === activeFilter)
    .map((range) => ({
      ...range,
      books: range.books.filter(
        (book) =>
          (mediumFilter === "all" || book.medium === mediumFilter) &&
          (queryTokens.length === 0 ||
            queryTokens.every((token) =>
              searchText(book, range.label).includes(token),
            )),
      ),
    }))
    .filter((range) => range.books.length > 0);

  const totalVisible = visibleRanges.reduce(
    (sum, range) => sum + range.books.length,
    0,
  );

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
    listRef.current?.scrollIntoView();
  }

  function selectSeries(id: string) {
    setActiveFilter(id);
    requestAnimationFrame(() => {
      const target =
        id === "all" ? listRef.current : document.getElementById(id);
      target?.scrollIntoView();
    });
  }

  function clearFilters() {
    setActiveFilter("all");
    setMediumFilter("all");
    setQuery("");
  }

  return (
    <div className="bg-linen-canvas">
      <section className="bg-lavender-mist/30">
        <Container className="grid grid-cols-1 items-center gap-0 pt-8 pb-10 md:py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-16">
          <div>
            <span className="bg-saffron-tint text-saffron-ink mb-5 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium md:mb-0">
              Catalog
            </span>

            <h1 className="font-display mt-0 text-4xl leading-[1.1] font-bold md:mt-6 sm:text-5xl lg:text-6xl">
              <span className="text-ink-black block text-balance">Find the right books</span>
              <span className="text-maroon-plate block">
                for{" "}
                <span className="relative inline-block whitespace-nowrap">
                  every class.
                  <Swoosh />
                </span>
              </span>
            </h1>

            <p className="text-sage-mute mt-5 max-w-xl text-base leading-relaxed md:hidden">
              Browse titles by series and class, then send us an enquiry to
              order.
            </p>
            <p className="text-sage-mute mt-8 hidden max-w-xl text-lg leading-relaxed md:block">
              Browse our titles by series and class. To order or ask for
              prices, send us an enquiry and we&apos;ll get back to you the
              same day.
            </p>

            <form role="search" className="mt-6 max-w-xl md:mt-8" onSubmit={handleSearchSubmit}>
              <label htmlFor="catalog-search" className="sr-only">
                Search by title, subject or class
              </label>
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, subject or class"
                className="border-silver-border text-ink-black placeholder:text-sage-mute/80 focus:border-maroon-plate focus:ring-maroon-plate/20 w-full rounded-xl border bg-white px-5 py-3.5 text-base focus:ring-2 focus:outline-none md:py-4"
              />
              {queryTokens.length > 0 && (
                <p aria-live="polite" className="text-sage-mute mt-3 text-sm">
                  {totalVisible > 0 ? (
                    <>
                      {totalVisible} {totalVisible === 1 ? "title" : "titles"}{" "}
                      found.{" "}
                      <button
                        type="button"
                        onClick={() => listRef.current?.scrollIntoView()}
                        className="text-saffron-ink underline underline-offset-2"
                      >
                        Show results
                      </button>
                    </>
                  ) : (
                    <>
                      No books match your search.{" "}
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="text-saffron-ink underline underline-offset-2"
                      >
                        Clear filters
                      </button>
                    </>
                  )}
                </p>
              )}
            </form>

            <p className="text-sage-mute mt-3 text-sm md:mt-4">
              This catalog is for browsing.{" "}
              <Link
                href="/contact#enquiry"
                className="text-saffron-ink underline underline-offset-2"
              >
                Send an enquiry
              </Link>{" "}
              to place an order.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-[320px] md:max-w-md lg:mt-0 lg:max-w-none">
            <Image
              src="/images/catalog-hero.webp"
              alt="A boy reading on the floor and a girl on a ladder placing a book on a tall bookshelf"
              width={1374}
              height={1145}
              priority
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 448px, 320px"
              className="h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <div ref={sentinelRef} aria-hidden />
      <div
        className={`bg-linen-canvas sticky z-40 border-b transition-colors ${
          stuck ? "border-black/10" : "border-transparent"
        }`}
        style={{ top: NAV_HEIGHT }}
      >
        <Container className="flex items-center gap-3 overflow-x-auto py-2.5 [scrollbar-width:none] lg:justify-between lg:overflow-visible lg:py-3 [&::-webkit-scrollbar]:hidden">
          <div className="flex-none">
            <div
              role="group"
              aria-label="Series filter"
              className="inline-flex w-max gap-1 rounded-full border border-black/10 p-1"
            >
              <button
                type="button"
                aria-pressed={activeFilter === "all"}
                onClick={() => selectSeries("all")}
                className={pillClasses(activeFilter === "all")}
              >
                All
              </button>
              {gradeRanges.map((range) => (
                <button
                  key={range.id}
                  type="button"
                  aria-pressed={activeFilter === range.id}
                  onClick={() => selectSeries(range.id)}
                  className={pillClasses(activeFilter === range.id)}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div
            role="group"
            aria-label="Medium filter"
            className="inline-flex w-fit flex-none gap-1 rounded-full border border-black/10 p-1"
          >
            {MEDIUM_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={mediumFilter === option.value}
                onClick={() => setMediumFilter(option.value)}
                className={pillClasses(mediumFilter === option.value, true)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Container>
      </div>

      <Container ref={listRef} className="scroll-mt-32 lg:scroll-mt-44">
        <div className="pt-10 pb-20">
          {visibleRanges.length === 0 && (
            <p className="text-sage-mute text-base">
              No books match your search.{" "}
              <button
                type="button"
                onClick={clearFilters}
                className="text-saffron-ink underline underline-offset-2"
              >
                Clear filters
              </button>
            </p>
          )}

          {visibleRanges.map((range) => {
            const count = range.books.length;
            return (
              <section
                key={range.id}
                id={range.id}
                className="mt-16 scroll-mt-32 border-t border-black/10 pt-16 first:mt-0 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h2 className="font-display text-ink-black text-3xl font-bold sm:text-4xl">
                        {range.label}
                      </h2>
                      <span className="text-sage-mute text-sm lining-nums">
                        {count} {count === 1 ? "title" : "titles"}
                      </span>
                    </div>
                    <p className="text-sage-mute mt-3 max-w-2xl text-base leading-relaxed">
                      {range.description}
                    </p>
                  </div>
                  {activeFilter !== range.id && (
                    <button
                      type="button"
                      onClick={() => selectSeries(range.id)}
                      className="text-saffron-ink inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                    >
                      View all <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                  {range.books.map((book) => {
                    const { main, english } = splitTitle(book.title);
                    return (
                      <BookCoverCard
                        key={book.image}
                        title={main}
                        englishTitle={english}
                        altTitle={book.title}
                        meta={metaLine(book)}
                        image={book.image}
                        tint={range.tint}
                        enquiryHref={`/contact?book=${encodeURIComponent(book.title)}#enquiry`}
                      />
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
