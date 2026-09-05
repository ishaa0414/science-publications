import SectionLabel from "@/components/ui/SectionLabel";

const reasons = [
  {
    title: "Curriculum-Aligned Content", // {/* WHY US POINT TITLE */}
    description:
      "Titles developed with attention to classroom needs across grade levels.", // {/* WHY US POINT DESCRIPTION */}
    accent: "bg-marigold",
  },
  {
    title: "Decades of Experience",
    description:
      "Four decades of academic publishing experience since our founding in 1983.",
    accent: "bg-coral",
  },
  {
    title: "Trusted by Schools",
    description: "Working with schools and institutions across India.", // {/* CLIENT TO PROVIDE: reach/region details */}
    accent: "bg-leaf",
  },
  {
    title: "Wide Subject Range",
    description:
      "A broad catalog spanning core subjects for Nursery through Grade 12.",
    accent: "bg-sky",
  },
];

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionLabel>Why Choose Us</SectionLabel>
      <h2 className="font-display text-ink text-3xl font-bold sm:text-4xl">
        Publishing schools can rely on {/* SECTION HEADLINE */}
      </h2>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {reasons.map((reason) => (
          <article key={reason.title} className="flex gap-4">
            <span
              className={`mt-1 h-2 w-2 flex-shrink-0 rounded-full ${reason.accent}`}
            />
            <div>
              <h3 className="font-display text-ink text-lg font-semibold">
                {reason.title}
              </h3>
              <p className="text-ink/70 mt-2 text-sm">{reason.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
