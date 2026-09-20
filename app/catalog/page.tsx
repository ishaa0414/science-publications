"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Info,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  ArrowRight,
  Mail,
  FileText,
  Download,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import BookCoverCard from "@/components/ui/BookCoverCard";

type Book = {
  title: string;
  meta: string;
  subject: string;
  image?: string;
  colorClass?: string;
};

type ClassTable = {
  headers: string[];
  rows: string[][];
};

type GradeRange = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  totalNote?: string;
  table?: ClassTable;
  books: Book[];
};

const gradeRanges: GradeRange[] = [
  {
    id: "class-12-practical",
    label: "Class 12 Practical Records",
    icon: FlaskConical,
    description:
      "Practical record books for Class XII Science, based on the latest NCERT syllabus — available in both Hindi and English medium.",
    books: [
      {
        title: "Practical Biology",
        meta: "Class XII · English Medium",
        subject: "Biology",
        image: "/images/practical-biology-english.jpeg",
      },
      {
        title: "जीव विज्ञान (Practical Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/practical-biology-hindi.jpeg",
      },
      {
        title: "प्रायोगिक जीव विज्ञान (Practical Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/practical-biology-hindi-2.jpeg",
      },
      {
        title: "Practical Chemistry",
        meta: "Class XII · English Medium",
        subject: "Chemistry",
        image: "/images/practical-chemistry-english.jpeg",
      },
      {
        title: "प्रायोगिक रसायन विज्ञान (Practical Chemistry)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/practical-chemistry-hindi.jpeg",
      },
      {
        title: "रसायन विज्ञान (Chemistry Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/practical-chemistry-hindi-2.jpeg",
      },
      {
        title: "रसायन विज्ञान (Chemistry Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/practical-chemistry-hindi-3.jpeg",
      },
      {
        title: "Practical Physics",
        meta: "Class XII · English Medium",
        subject: "Physics",
        image: "/images/practical-physics-english.jpeg",
      },
      {
        title: "भौतिक विज्ञान (Practical Physics)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/practical-physics-hindi.jpeg",
      },
      {
        title: "भौतिक विज्ञान (Physics Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/practical-physics-hindi-2.jpeg",
      },
      {
        title: "भौतिक विज्ञान (Physics Practical Note Book)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/practical-physics-hindi-3.jpeg",
      },
    ],
  },
  {
    id: "examination-idea",
    label: "Examination Idea Series",
    icon: ClipboardList,
    description:
      "Our flagship exam-prep series, published for 40 years — quick chapter reviews, chapterwise Q&A, and previous years' board questions with solutions. Available for Class X and XII in Hindi and English medium.",
    books: [
      {
        title: "Examination Idea: Mathematics",
        meta: "Class X · English Medium",
        subject: "Mathematics",
        image: "/images/examination-idea-mathematics-class-10-english.jpeg",
      },
      {
        title: "Examination Idea: Science",
        meta: "Class X · English Medium",
        subject: "Science",
        image: "/images/examination-idea-science-class-10-english.jpeg",
      },
      {
        title: "Examination Idea: Social Science",
        meta: "Class X · English Medium",
        subject: "Social Science",
        image: "/images/examination-idea-social-science-class-10-english.jpeg",
      },
      {
        title: "Examination Idea: English",
        meta: "Class X · Hindi Medium",
        subject: "English",
        image: "/images/examination-idea-english-class-10-hindi.jpeg",
      },
      {
        title: "Examination Idea: हिन्दी",
        meta: "Class X · Hindi Medium",
        subject: "Hindi",
        image: "/images/examination-idea-hindi-class-10.jpeg",
      },
      {
        title: "Examination Idea: गणित (Mathematics)",
        meta: "Class X · Hindi Medium",
        subject: "Mathematics",
        image: "/images/examination-idea-mathematics-class-10-hindi.jpeg",
      },
      {
        title: "Examination Idea: संस्कृत (Sanskrit)",
        meta: "Class X · Hindi Medium",
        subject: "Sanskrit",
        image: "/images/examination-idea-sanskrit-class-10.jpeg",
      },
      {
        title: "Examination Idea: विज्ञान (Science)",
        meta: "Class X · Hindi Medium",
        subject: "Science",
        image: "/images/examination-idea-science-class-10-hindi.jpeg",
      },
      {
        title: "Examination Idea: सामाजिक विज्ञान (Social Science)",
        meta: "Class X · Hindi Medium",
        subject: "Social Science",
        image: "/images/examination-idea-social-science-class-10-hindi.jpeg",
      },
      {
        title: "Examination Idea: Biology",
        meta: "Class XII · English Medium",
        subject: "Biology",
        image: "/images/examination-idea-biology-class-12-english.jpeg",
      },
      {
        title: "Examination Idea: Chemistry",
        meta: "Class XII · English Medium",
        subject: "Chemistry",
        image: "/images/examination-idea-chemistry-class-12-english.jpeg",
      },
      {
        title: "Examination Idea: Mathematics",
        meta: "Class XII · English Medium",
        subject: "Mathematics",
        image: "/images/examination-idea-mathematics-class-12-english.jpeg",
      },
      {
        title: "Examination Idea: Physics",
        meta: "Class XII · English Medium",
        subject: "Physics",
        image: "/images/examination-idea-physics-class-12-english.jpeg",
      },
      {
        title: "Examination Idea: जीव विज्ञान (Biology)",
        meta: "Class XII · Hindi Medium",
        subject: "Biology",
        image: "/images/examination-idea-biology-class-12-hindi.jpeg",
      },
      {
        title: "Examination Idea: रसायन विज्ञान (Chemistry)",
        meta: "Class XII · Hindi Medium",
        subject: "Chemistry",
        image: "/images/examination-idea-chemistry-class-12-hindi.jpeg",
      },
      {
        title: "Examination Idea: Compulsory English",
        meta: "Class XII · Hindi Medium",
        subject: "English",
        image: "/images/examination-idea-compulsory-english-class-12.jpeg",
      },
      {
        title: "Examination Idea: अनिवार्य हिन्दी (Hindi)",
        meta: "Class XII · Hindi Medium",
        subject: "Hindi",
        image: "/images/examination-idea-hindi-class-12.jpeg",
      },
      {
        title: "Examination Idea: भौतिक विज्ञान (Physics)",
        meta: "Class XII · Hindi Medium",
        subject: "Physics",
        image: "/images/examination-idea-physics-class-12-hindi.jpeg",
      },
      {
        title: "Examination Idea: गणित (Mathematics)",
        meta: "Class XII · Hindi Medium",
        subject: "Mathematics",
        image: "/images/examination-idea-mathematics-class-12-hindi.jpeg",
      },
    ],
  },
  {
    id: "my-tutor",
    label: "MY TUTOR – Skill Book Series",
    icon: GraduationCap,
    description:
      "A structured, class-wise skill book series for early childhood education across Nursery, LKG, and UKG — covering Hindi, English, and Maths in all three classes, with EVS added at the UKG level.",
    books: [
      { title: "MY TUTOR: Hindi Skill Book 1", meta: "Nursery", subject: "Hindi", image: "/images/my-tutor-hindi-1.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 2", meta: "Nursery", subject: "Hindi", image: "/images/my-tutor-hindi-2.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 3", meta: "Nursery", subject: "Hindi", image: "/images/my-tutor-hindi-3.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 4", meta: "LKG", subject: "Hindi", image: "/images/my-tutor-hindi-4.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 5", meta: "LKG", subject: "Hindi", image: "/images/my-tutor-hindi-5.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 6", meta: "LKG", subject: "Hindi", image: "/images/my-tutor-hindi-6.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 7", meta: "UKG", subject: "Hindi", image: "/images/my-tutor-hindi-7.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 8", meta: "UKG", subject: "Hindi", image: "/images/my-tutor-hindi-8.jpg" },
      { title: "MY TUTOR: Hindi Skill Book 9", meta: "UKG", subject: "Hindi", image: "/images/my-tutor-hindi-9.jpg" },
      { title: "MY TUTOR: English Skill Book 1", meta: "Nursery", subject: "English", image: "/images/my-tutor-english-1.jpg" },
      { title: "MY TUTOR: English Skill Book 2", meta: "Nursery", subject: "English", image: "/images/my-tutor-english-2.jpg" },
      { title: "MY TUTOR: English Skill Book 3", meta: "LKG", subject: "English", image: "/images/my-tutor-english-3.jpg" },
      { title: "MY TUTOR: English Skill Book 4", meta: "LKG", subject: "English", image: "/images/my-tutor-english-4.jpg" },
      { title: "MY TUTOR: English Skill Book 5", meta: "LKG", subject: "English", image: "/images/my-tutor-english-5.jpg" },
      { title: "MY TUTOR: English Skill Book 5(A)", meta: "UKG", subject: "English", image: "/images/my-tutor-english-5a.jpg" },
      { title: "MY TUTOR: English Skill Book VI", meta: "UKG", subject: "English", image: "/images/my-tutor-english-6.jpg" },
      { title: "MY TUTOR: Maths Skill Book 1", meta: "Nursery", subject: "Maths", image: "/images/my-tutor-maths-1.jpg" },
      { title: "MY TUTOR: Maths Skill Book 2", meta: "Nursery", subject: "Maths", image: "/images/my-tutor-maths-2.jpg" },
      { title: "MY TUTOR: Maths Skill Book 3", meta: "Nursery", subject: "Maths", image: "/images/my-tutor-maths-3.jpg" },
      { title: "MY TUTOR: Maths Skill Book 4", meta: "LKG", subject: "Maths", image: "/images/my-tutor-maths-4.jpg" },
      { title: "MY TUTOR: Maths Skill Book 5", meta: "LKG", subject: "Maths", image: "/images/my-tutor-maths-5.jpg" },
      { title: "MY TUTOR: Maths Skill Book 6", meta: "UKG", subject: "Maths", image: "/images/my-tutor-maths-6.jpg" },
      { title: "MY TUTOR: Maths Skill Book 7", meta: "UKG", subject: "Maths", image: "/images/my-tutor-maths-7.jpg" },
      { title: "MY TUTOR: EVS Skill Book", meta: "UKG", subject: "Environmental Studies", image: "/images/my-tutor-evs-1.jpg" },
    ],
  },
];

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleRanges =
    activeFilter === "all"
      ? gradeRanges
      : gradeRanges.filter((range) => range.id === activeFilter);

  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden">
        <div className="bg-lime-spark/25 pointer-events-none absolute -top-16 -left-24 h-80 w-80 rounded-full blur-3xl" />
        <div className="bg-lavender-mist/30 pointer-events-none absolute right-0 bottom-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-10 grid grid-cols-3 gap-2.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="bg-maroon-plate/20 h-1 w-1 rounded-full" />
          ))}
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="border-silver-border bg-white-plate text-maroon-plate inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <BookOpen className="h-4 w-4" />
              Our Catalog
            </span>

            <h1 className="font-display text-ink-black mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl">
              200+ Titles.
              <br />
              Every Category.
              <br />
              <span className="text-maroon-plate block">One Publisher.</span>
            </h1>

            <p className="text-sage-mute mt-6 max-w-md text-base leading-relaxed sm:text-lg">
              Browse by category. For pricing or bulk orders — send us an
              enquiry and we&apos;ll get back to you the same day.
            </p>

            <div className="border-lavender-mist/50 bg-lavender-mist/10 text-maroon-plate mt-8 flex max-w-md items-start gap-3 rounded-lg border px-4 py-3 text-sm">
              <Info className="mt-0.5 h-4 w-4 flex-none" />
              <p>This is a browsing catalog only — contact us to place an order.</p>
            </div>
          </div>

          <div className="relative mx-auto hidden h-72 w-full max-w-md md:block">
            <div className="border-silver-border absolute top-6 left-0 h-56 w-40 -rotate-6 overflow-hidden rounded-lg border shadow-lg">
              <Image
                src="/images/practical-physics-english.jpeg"
                alt="Practical Physics, Class XII"
                fill
                sizes="160px"
                className="object-cover object-right"
              />
            </div>

            <div className="border-silver-border absolute top-2 left-28 h-60 w-40 -rotate-1 overflow-hidden rounded-lg border shadow-lg">
              <Image
                src="/images/practical-chemistry-english.jpeg"
                alt="Practical Chemistry, Class XII"
                fill
                sizes="160px"
                className="object-cover object-right"
              />
            </div>

            <div className="border-silver-border absolute top-0 left-56 h-64 w-40 rotate-4 overflow-hidden rounded-lg border shadow-lg">
              <Image
                src="/images/practical-biology-english.jpeg"
                alt="Practical Biology, Class XII"
                fill
                sizes="160px"
                className="object-cover object-right"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Category filter"
          className="border-silver-border mt-8 flex w-fit flex-wrap gap-1 rounded-full border bg-white p-1"
        >
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              activeFilter === "all"
                ? "bg-maroon-plate text-white-plate"
                : "text-ink-black hover:bg-lavender-mist/15"
            }`}
          >
            All
          </button>
          {gradeRanges.map((range) => (
            <a
              key={range.id}
              href={`#${range.id}`}
              onClick={() => setActiveFilter(range.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeFilter === range.id
                  ? "bg-maroon-plate text-white-plate"
                  : "text-ink-black hover:bg-lavender-mist/15"
              }`}
            >
              {range.label}
            </a>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-14 pb-16">
          {visibleRanges.map((range) => {
            const Icon = range.icon;
            return (
              <section key={range.id} id={range.id} className="scroll-mt-24">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="bg-lavender-mist/25 text-maroon-plate flex h-10 w-10 flex-none items-center justify-center rounded-full">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-maroon-plate font-display text-xl font-bold">
                        {range.label}
                      </h2>
                      <p className="text-sage-mute mt-1 max-w-xl text-sm">
                        {range.description}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveFilter(range.id)}
                    className="bg-lavender-mist/15 text-maroon-plate inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap"
                  >
                    View all {range.label} <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {range.table && (
                  <div className="border-silver-border mt-6 overflow-hidden rounded-lg border bg-white">
                    {range.totalNote && (
                      <p className="text-ink-black border-silver-border border-b px-4 py-2.5 text-sm font-semibold">
                        {range.totalNote}
                      </p>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[420px] text-left text-sm">
                        <thead>
                          <tr className="bg-lavender-mist/15">
                            {range.table.headers.map((header) => (
                              <th
                                key={header}
                                className="text-maroon-plate px-4 py-2.5 font-semibold"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {range.table.rows.map((row) => (
                            <tr key={row[0]} className="border-silver-border/70 border-t">
                              {row.map((cell, i) => (
                                <td
                                  key={i}
                                  className={`px-4 py-2.5 ${i === 0 ? "text-ink-black font-semibold" : "text-sage-mute"}`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {range.books.map((book) => (
                    <BookCoverCard
                      key={book.image ?? book.title}
                      title={book.title}
                      meta={book.meta}
                      subject={book.subject}
                      image={book.image}
                      colorClass={book.colorClass}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 pb-16 sm:grid-cols-2">
          <div className="bg-lavender-mist/20 relative overflow-hidden rounded-xl p-6 sm:p-8">
            <PenLine className="text-maroon-plate h-8 w-8" strokeWidth={1.5} />
            <h3 className="text-maroon-plate font-display mt-4 text-xl font-bold">
              Need Something Specific?
            </h3>
            <p className="text-sage-mute mt-2 max-w-sm text-sm leading-relaxed">
              We also produce copies, diaries, and custom watermarked titles
              for individual schools. Get in touch and we&apos;ll work
              something out.
            </p>
            <Link
              href="/contact"
              className="bg-maroon-plate text-white-plate mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Send an Enquiry
            </Link>
          </div>

          <div className="bg-moss-tint relative overflow-hidden rounded-xl p-6 sm:p-8">
            <div className="pointer-events-none absolute top-4 right-4 grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="bg-leaf/30 h-1 w-1 rounded-full" />
              ))}
            </div>
            <FileText className="text-leaf h-8 w-8" strokeWidth={1.5} />
            <h3 className="text-forest-ink font-display mt-4 text-xl font-bold">
              Prefer a PDF?
            </h3>
            <p className="text-sage-mute mt-2 max-w-sm text-sm leading-relaxed">
              Download our full catalog to browse offline or share with your
              school&apos;s purchase committee.
            </p>
            <button
              type="button"
              className="bg-maroon-plate text-white-plate mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
            >
              Download Catalog
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
