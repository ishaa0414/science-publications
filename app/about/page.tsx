import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Swoosh from "@/components/ui/Swoosh";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Science Publications, an academic book publisher based in Jaipur, India, established in 1983.",
  alternates: {
    canonical: "/about",
  },
};

const timeline = [
  {
    year: "1983",
    title: "The beginning",
    detail: "Founded in Jaipur, Rajasthan.",
  },
  {
    year: "1995",
    title: "Every class",
    detail: "Catalog grows to cover Nursery to Class 12.",
  },
  {
    year: "2008",
    title: "Beyond Rajasthan",
    detail: "Our books reach schools in Uttarakhand.",
  },
  {
    year: "2015",
    title: "200+ titles",
    detail: "A deeper catalog for every subject.",
  },
  {
    year: "Today",
    title: "Still going",
    detail: "Still serving the same classrooms.",
  },
];

const publishing = [
  {
    title: "Nursery to Prep",
    detail: "Early-years readers and skill books.",
  },
  {
    title: "Classes 1 to 4",
    detail: "Core subjects for the primary years.",
  },
  {
    title: "Classes 8 to 12",
    detail: "Textbooks, practicals and exam prep.",
  },
  {
    title: "Copies and custom titles",
    detail: "Notebooks, diaries and watermarked editions for your school.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <section className="bg-cobalt-band overflow-hidden">
        <Container className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-16">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
              Our story
            </span>

            <h1 className="font-display mt-5 text-3xl leading-[1.1] font-bold text-balance text-white sm:text-4xl">
              <span className="block lg:whitespace-nowrap">
                Forty years of getting books
              </span>
              <span className="text-saffron block lg:whitespace-nowrap">
                into the{" "}
                <span className="relative inline-block whitespace-nowrap">
                  right hands.
                  <Swoosh tone="white" />
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              We started in Jaipur in 1983. This is what four decades of quiet,
              consistent work looks like.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="#journey"
                className="bg-saffron text-ink-black hover:bg-saffron-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Our journey <span aria-hidden>→</span>
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full border border-white bg-transparent px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-cobalt-band focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the catalog <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:-mx-[9%] lg:w-[118%] lg:max-w-none">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 aspect-square w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10"
            />
            <Image
              src="/images/about-hero.webp"
              alt="An open book showing a 1983 classroom on one page and a modern classroom on the other"
              width={1672}
              height={941}
              priority
              sizes="(min-width: 1024px) 560px, 384px"
              className="relative h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <section className="relative py-8">
<Container>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="bg-saffron-tint text-saffron-ink inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium">
              How it began
            </span>

            <h2 className="font-display mt-5 text-3xl leading-tight font-bold sm:text-4xl">
              <span className="text-ink-black block">
                A publisher built on craft,
              </span>
              <span className="text-maroon-plate block">
                <span className="relative inline-block whitespace-nowrap">
                  not capital.
                  <Swoosh />
                </span>
              </span>
            </h2>

            <div className="text-sage-mute mt-8 flex flex-col gap-4 text-sm leading-relaxed sm:text-base">
              <p>
                Science Publications was founded in Jaipur in 1983. Not with
                venture capital or a marketing budget, but with a clear
                purpose: good books for the classrooms that need them most.
              </p>
              <p>
                We&apos;re not a corporation or a chain. Just a small, focused
                team that has spent forty years doing one thing well:
                publishing books teachers choose, year after year.
              </p>
            </div>

            <dl className="mt-8 flex items-start gap-8">
              <div>
                <dt className="font-display text-maroon-plate text-3xl leading-none font-bold lining-nums">
                  40,000+
                </dt>
                <dd className="text-sage-mute mt-2 text-sm">teachers</dd>
              </div>
              <div className="bg-silver-border h-12 w-px self-center" />
              <div>
                <dt className="font-display text-maroon-plate text-3xl leading-none font-bold lining-nums">
                  5,000+
                </dt>
                <dd className="text-sage-mute mt-2 text-sm">school directors</dd>
              </div>
            </dl>
          </div>

          <div className="mx-auto w-full max-w-md py-8">
            <Image
              src="/images/about-press.webp"
              alt="A small vintage maroon printing press with a fresh page curling out, beside a neat stack of colourful textbooks"
              width={1254}
              height={1254}
              sizes="(min-width: 1024px) 448px, 100vw"
              className="h-auto w-full"
            />
            <div
              aria-hidden
              className="bg-ink-black/15 mx-auto -mt-6 h-5 w-2/3 rounded-full blur-xl"
            />
          </div>
        </div>
      </Container>
</section>

      <section
        id="journey"
        className="scroll-mt-24 py-12"
      >
<Container>
        <div className="bg-cobalt-band rounded-xl px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            Our journey
          </span>

          <h2 className="font-display mt-5 text-3xl leading-[1.1] font-bold text-white sm:mt-6 sm:text-5xl">
            <span className="block">Four decades,</span>
            <span className="text-saffron block">one focus.</span>
          </h2>

          <ol className="relative mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:mt-16 lg:grid-cols-5 lg:gap-6">
            {/* connecting line: left on mobile, across the dots on desktop */}
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-[5px] w-px bg-white/30 lg:top-[5px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
            />
            {timeline.map((item, index) => {
              const isLast = index === timeline.length - 1;
              return (
                <li
                  key={item.year}
                  className="relative pl-7 lg:pt-8 lg:pl-0"
                >
                  <span
                    aria-hidden
                    className={`absolute rounded-full ${
                      isLast
                        ? "bg-saffron top-1 left-[-2px] h-4 w-4 lg:top-[-3px]"
                        : "top-1.5 left-0 h-[11px] w-[11px] bg-white lg:top-0"
                    }`}
                  />
                  <p className="font-display text-saffron text-2xl leading-none font-bold sm:text-3xl">
                    {item.year}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-white sm:mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">
                    {item.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
</section>

      <section className="bg-lavender-mist/30">
        <Container className="py-10 sm:py-14 lg:py-16">
          <span className="bg-saffron-tint text-saffron-ink inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium">
            What we publish
          </span>

          <h2 className="font-display mt-4 text-[1.75rem] leading-[1.15] font-bold sm:mt-5 sm:text-4xl lg:text-5xl">
            <span className="text-ink-black block text-balance">Everything a school needs,</span>
            <span className="text-maroon-plate block">from one publisher.</span>
          </h2>

          <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 sm:mt-10 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4">
            {publishing.map((item) => (
              <li key={item.title} className="border-silver-border border-t pt-4 sm:pt-5">
                <h3 className="font-display text-ink-black text-base leading-snug font-bold text-balance sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-sage-mute mt-1.5 text-sm leading-relaxed text-pretty sm:mt-2 sm:text-base">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="/catalog"
            className="bg-saffron text-ink-black hover:bg-saffron-hover mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-full px-7 text-base font-bold transition-colors sm:mt-10 sm:inline-flex sm:h-auto sm:w-auto sm:py-3.5"
          >
            Browse the catalog <span aria-hidden>→</span>
          </Link>
        </Container>
      </section>

    </div>
  );
}
