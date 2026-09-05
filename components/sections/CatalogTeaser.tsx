import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import BookCard from "@/components/ui/BookCard";

const featuredBooks = [
  {
    title: "Title Placeholder", // {/* BOOK TITLE */}
    subject: "Subject", // {/* BOOK SUBJECT */}
    gradeRange: "Grades 1–4", // {/* BOOK GRADE RANGE */}
  },
  {
    title: "Title Placeholder",
    subject: "Subject",
    gradeRange: "Grades 5–7",
  },
  {
    title: "Title Placeholder",
    subject: "Subject",
    gradeRange: "Grades 8–12",
  },
];

export default function CatalogTeaser() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Our Catalog</SectionLabel>
            <h2 className="font-display text-ink text-3xl font-bold sm:text-4xl">
              Titles for every grade range {/* SECTION HEADLINE */}
            </h2>
          </div>
          <Button href="/catalog" variant="outline">
            View Full Catalog
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredBooks.map((book, index) => (
            <BookCard
              key={index}
              title={book.title}
              subject={book.subject}
              gradeRange={book.gradeRange}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
