"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Info,
  ClipboardList,
  MessageSquareText,
  Smile,
  Sparkles,
  GraduationCap,
  Atom,
  Baby,
  Hash,
  PenLine,
  Music,
  Calculator,
  FlaskConical,
  BookMarked,
  Languages,
  Microscope,
  Globe,
  Triangle,
  Leaf,
  ArrowRight,
  Mail,
  FileText,
  Download,
  type LucideIcon,
} from "lucide-react";
import BookCoverCard from "@/components/ui/BookCoverCard";

type Book = {
  title: string;
  meta: string;
  subject: string;
  colorClass: string;
  icon: LucideIcon;
};

type GradeRange = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  books: Book[];
};

const gradeRanges: GradeRange[] = [
  {
    id: "nursery-prep",
    label: "Nursery & Prep",
    icon: Smile,
    description:
      "Early language, numbers, and activity books for Nursery, LKG, and UKG.",
    books: [
      {
        title: "My First Words",
        meta: "Nursery",
        subject: "English",
        colorClass: "bg-[#d6497a]",
        icon: Baby,
      },
      {
        title: "Numbers All Around",
        meta: "Prep",
        subject: "Mathematics",
        colorClass: "bg-cobalt-band",
        icon: Hash,
      },
      {
        title: "Little Strokes",
        meta: "Handwriting",
        subject: "Handwriting",
        colorClass: "bg-forest-ink",
        icon: PenLine,
      },
      {
        title: "Rhymes & Rhythms",
        meta: "Nursery",
        subject: "English Rhymes",
        colorClass: "bg-marigold",
        icon: Music,
      },
    ],
  },
  {
    id: "grades-1-4",
    label: "Grades 1–4",
    icon: Sparkles,
    description:
      "Primary titles across core subjects — one of our strongest categories.",
    books: [
      {
        title: "SP English Reader",
        meta: "Grade 1",
        subject: "English",
        colorClass: "bg-[#8ea63c]",
        icon: BookOpen,
      },
      {
        title: "SP Mathematics",
        meta: "Grade 2",
        subject: "Mathematics",
        colorClass: "bg-cobalt-band",
        icon: Calculator,
      },
      {
        title: "SP General Science",
        meta: "Grade 3",
        subject: "Science",
        colorClass: "bg-cobalt-deep",
        icon: FlaskConical,
      },
      {
        title: "SP Hindi Pathmala",
        meta: "Grade 4",
        subject: "Hindi",
        colorClass: "bg-marigold",
        icon: BookMarked,
      },
    ],
  },
  {
    id: "grades-5-7",
    label: "Grades 5–7",
    icon: GraduationCap,
    description:
      "Middle grade titles bridging primary and secondary education.",
    books: [
      {
        title: "SP English Language",
        meta: "Grade 5",
        subject: "English",
        colorClass: "bg-[#3d9a94]",
        icon: Languages,
      },
      {
        title: "SP Mathematics",
        meta: "Grade 6",
        subject: "Mathematics",
        colorClass: "bg-cobalt-deep",
        icon: Calculator,
      },
      {
        title: "SP Science",
        meta: "Grade 7",
        subject: "Science",
        colorClass: "bg-forest-ink",
        icon: Microscope,
      },
      {
        title: "SP Social Science",
        meta: "Grade 6",
        subject: "Social Science",
        colorClass: "bg-mustard-pop",
        icon: Globe,
      },
    ],
  },
  {
    id: "grades-8-12",
    label: "Grades 8–12",
    icon: Atom,
    description:
      "Senior secondary titles built for subject mastery and board exam preparation.",
    books: [
      {
        title: "SP Physics",
        meta: "Grade 11",
        subject: "Physics",
        colorClass: "bg-[#4c2a72]",
        icon: Triangle,
      },
      {
        title: "SP Chemistry",
        meta: "Grade 12",
        subject: "Chemistry",
        colorClass: "bg-[#1f6f6a]",
        icon: FlaskConical,
      },
      {
        title: "SP Mathematics",
        meta: "Grade 10",
        subject: "Mathematics",
        colorClass: "bg-cobalt-deep",
        icon: Calculator,
      },
      {
        title: "SP Biology",
        meta: "Grade 9",
        subject: "Biology",
        colorClass: "bg-forest-ink",
        icon: Leaf,
      },
    ],
  },
];

const steps = [
  {
    icon: BookOpen,
    number: 1,
    text: "Browse by grade range",
  },
  {
    icon: ClipboardList,
    number: 2,
    text: "Note the titles you need",
  },
  {
    icon: MessageSquareText,
    number: 3,
    text: "Send us an enquiry — we respond same day",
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
        <div className="bg-lime-spark/50 pointer-events-none absolute -top-10 -left-24 h-72 w-72 rounded-full blur-2xl" />
        <div className="bg-lavender-mist/50 pointer-events-none absolute right-0 bottom-0 h-56 w-56 translate-x-1/3 translate-y-1/3 rounded-full blur-2xl" />
        <div className="pointer-events-none absolute top-8 left-4 grid grid-cols-3 gap-2.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="bg-ink-black/15 h-1 w-1 rounded-full" />
          ))}
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="border-silver-border bg-white-plate text-maroon-plate inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <BookOpen className="h-4 w-4" />
              Our Catalog
            </span>

            <h1 className="font-display mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl">
              <span className="text-ink-black block">200+ Titles.</span>
              <span className="text-lime-spark block">Every Grade.</span>
              <span className="text-maroon-plate block">One Publisher.</span>
            </h1>

            <p className="text-sage-mute mt-6 max-w-md text-base leading-relaxed sm:text-lg">
              Browse by grade range. For pricing or bulk orders — send us an
              enquiry and we&apos;ll get back to you the same day.
            </p>

            <div className="border-lavender-mist/50 bg-lavender-mist/10 text-maroon-plate mt-8 flex max-w-md items-start gap-3 rounded-lg border px-4 py-3 text-sm">
              <Info className="mt-0.5 h-4 w-4 flex-none" />
              <p>This is a browsing catalog only — contact us to place an order.</p>
            </div>
          </div>

          <div className="relative mx-auto hidden h-72 w-full max-w-md md:block">
            <Atom
              className="text-ink-black absolute top-0 right-0"
              style={{ width: 44, height: 44 }}
              strokeWidth={1.5}
            />
            <span className="text-lime-spark absolute right-16 bottom-0 text-2xl" aria-hidden>
              ✦
            </span>

            <div className="absolute top-6 left-0 flex -rotate-6">
              <div className="bg-[#d6497a] flex h-52 w-36 flex-col justify-between rounded-lg p-3 shadow-lg">
                <Baby className="text-white/30 h-10 w-10" strokeWidth={1.5} />
                <div>
                  <p className="text-white-plate text-sm font-extrabold uppercase">
                    My First Words
                  </p>
                  <p className="text-white-plate/70 text-[10px] uppercase">
                    Nursery
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-2 left-24 flex -rotate-1">
              <div className="bg-marigold flex h-56 w-36 flex-col justify-between rounded-lg p-3 shadow-lg">
                <Hash className="text-white/30 h-10 w-10" strokeWidth={1.5} />
                <div>
                  <p className="text-white-plate text-sm font-extrabold uppercase">
                    Mathematics
                  </p>
                  <p className="text-white-plate/70 text-[10px] uppercase">
                    Class 2
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-0 left-48 flex rotate-2">
              <div className="bg-forest-ink flex h-60 w-36 flex-col justify-between rounded-lg p-3 shadow-lg">
                <Microscope className="text-white/30 h-10 w-10" strokeWidth={1.5} />
                <div>
                  <p className="text-white-plate text-sm font-extrabold uppercase">
                    Science
                  </p>
                  <p className="text-white-plate/70 text-[10px] uppercase">
                    Class 7
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-4 left-[17rem] flex rotate-6">
              <div className="bg-[#4c2a72] flex h-56 w-36 flex-col justify-between rounded-lg p-3 shadow-lg">
                <Triangle className="text-white/30 h-10 w-10" strokeWidth={1.5} />
                <div>
                  <p className="text-white-plate text-sm font-extrabold uppercase">
                    Physics
                  </p>
                  <p className="text-white-plate/70 text-[10px] uppercase">
                    Class 11
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-maroon-plate text-lg font-bold">How to Order</h2>
        <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="flex flex-1 items-center gap-3">
                <div className="border-silver-border flex flex-1 items-center gap-3 rounded-lg border bg-white px-4 py-3">
                  <span className="bg-lavender-mist/25 text-maroon-plate flex h-9 w-9 flex-none items-center justify-center rounded-lg">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="bg-maroon-plate text-white-plate flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] font-bold">
                    {step.number}
                  </span>
                  <p className="text-ink-black text-sm font-medium">
                    {step.text}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <span className="text-lavender-mist hidden text-lg sm:block" aria-hidden>
                    ⇢
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <nav
          aria-label="Grade range filter"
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

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {range.books.map((book) => (
                    <BookCoverCard
                      key={book.title + book.meta}
                      title={book.title}
                      meta={book.meta}
                      subject={book.subject}
                      colorClass={book.colorClass}
                      icon={book.icon}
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
