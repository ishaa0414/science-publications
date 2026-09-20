import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookMarked,
  FlaskConical,
  Atom,
  BookOpen,
  Heart,
  Library,
  CalendarDays,
  Users,
  Building2,
  MapPin,
  Award,
} from "lucide-react";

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
    title: "The Beginning",
    detail: "Science Publications founded in Jaipur, Rajasthan",
    icon: Building2,
    current: false,
  },
  {
    title: "Full Curriculum Coverage",
    detail: "Catalog expanded to cover the full grade range — Nursery through Grade 12",
    icon: BookOpen,
    current: false,
  },
  {
    title: "Two-State Presence",
    detail: "Reached Uttarakhand, extending our reach beyond Rajasthan",
    icon: MapPin,
    current: false,
  },
  {
    title: "A Growing Network",
    detail: "40,000+ teachers now in our active contact network",
    icon: Users,
    current: false,
  },
  {
    title: "A Deeper Catalog",
    detail: "200+ published titles spanning every grade level",
    icon: Award,
    current: false,
  },
  {
    year: "Today",
    title: "Still Going",
    detail: "Still growing. Still serving the same classrooms.",
    icon: Atom,
    current: true,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden md:flex md:min-h-[600px] md:items-center">
        <div className="bg-lime-spark/30 pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl md:hidden" />

        <div className="pointer-events-none absolute top-8 left-4 grid grid-cols-4 gap-2.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="bg-marigold/70 h-1.5 w-1.5 rounded-full" />
          ))}
        </div>
        <div className="pointer-events-none absolute top-8 right-4 hidden grid-cols-4 gap-2.5 md:grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="bg-coral/50 h-1.5 w-1.5 rounded-full" />
          ))}
        </div>

        <Image
          src="/images/about-hero.png"
          alt=""
          fill
          priority
          className="hidden object-cover md:block"
        />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="md:max-w-[44%]">
            <span className="border-silver-border bg-lavender-mist/25 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <BookMarked className="h-4 w-4" />
              Our Story
            </span>

            <h1 className="font-display text-ink-black mt-6 text-4xl leading-tight font-extrabold sm:text-5xl">
              Forty Years of Getting Books into{" "}
              <span className="text-maroon-plate">the Right Hands.</span>
            </h1>

            <p className="text-sage-mute mt-6 max-w-md text-base leading-relaxed sm:text-lg">
              We started in Jaipur in 1983. This is what four decades of
              quiet, consistent work looks like.
            </p>

            <div className="border-silver-border/70 mt-8 flex items-center gap-5 border-t pt-6">
              <div>
                <p className="text-maroon-plate text-3xl font-extrabold">
                  40+
                </p>
                <p className="text-sage-mute text-xs">Years of Trust</p>
              </div>
              <div className="bg-silver-border h-8 w-px" />
              <div className="flex items-center gap-2">
                <Users className="text-maroon-plate h-5 w-5" />
                <p className="text-ink-black text-sm leading-snug">
                  Educators, Students
                  <br />& Institutions
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#journey"
                className="bg-maroon-plate text-white-plate inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
              >
                Our Journey <span aria-hidden>→</span>
              </Link>
              <Link
                href="/catalog"
                className="border-maroon-plate/40 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors hover:bg-maroon-plate/5"
              >
                <BookOpen className="h-4 w-4" />
                Explore Catalog
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-4 flex items-baseline gap-2 sm:left-6 lg:left-8">
          <span className="font-display text-maroon-plate/25 text-6xl font-extrabold">
            SP
          </span>
          <span className="text-maroon-plate/40 text-xs tracking-widest uppercase">
            — Est. 1983
          </span>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="border-silver-border bg-lavender-mist/25 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Atom className="h-4 w-4" />
              How It Began
            </span>

            <h2 className="font-display mt-5 text-3xl leading-tight font-extrabold sm:text-4xl">
              <span className="text-ink-black block">
                A Publisher Built on Craft,
              </span>
              <span className="text-maroon-plate relative inline-block">
                Not Capital.
                <span className="bg-lime-spark absolute -bottom-1 left-0 h-1.5 w-full" />
              </span>
            </h2>

            <div className="text-sage-mute mt-6 flex flex-col gap-4 text-sm leading-relaxed sm:text-base">
              <p>
                Science Publications was founded in Jaipur, Rajasthan in
                1983. Not with venture capital or a marketing budget — but
                with a clear purpose: to create quality educational
                materials that actually reach the classrooms that need them
                most.
              </p>
              <p>
                We are a sole proprietorship. Not a corporation, not a
                chain. Just a focused team that has spent over forty years
                doing one thing well — publishing books that teachers
                choose, year after year, without being pushed to.
              </p>
              <p>
                Today our reach covers 40,000+ teachers and 5,000+ school
                directors across Rajasthan and Uttarakhand. But the work is
                the same as it always was. Get the right book to the right
                student. From Nursery through Grade 12.
              </p>
            </div>

            <div className="mt-6 flex items-start gap-6">
              <div>
                <p className="text-maroon-plate text-2xl font-extrabold">
                  40+
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  <CalendarDays className="text-maroon-plate h-3.5 w-3.5 flex-none" />
                  <p className="text-sage-mute text-xs">Years of Trust</p>
                </div>
              </div>
              <div className="bg-silver-border h-10 w-px" />
              <div>
                <p className="text-maroon-plate text-2xl font-extrabold">
                  40,000+
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  <Users className="text-maroon-plate h-3.5 w-3.5 flex-none" />
                  <p className="text-sage-mute text-xs">Teachers</p>
                </div>
              </div>
              <div className="bg-silver-border h-10 w-px" />
              <div>
                <p className="text-maroon-plate text-2xl font-extrabold">5,000+</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <Building2 className="text-maroon-plate h-3.5 w-3.5 flex-none" />
                  <p className="text-sage-mute text-xs">School Directors</p>
                </div>
              </div>
            </div>

          </div>

          <div className="relative mx-auto mb-12 w-full max-w-md">
            <div className="pointer-events-none absolute -right-6 -bottom-6 grid grid-cols-4 gap-2">
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="bg-lavender-mist/70 h-1 w-1 rounded-full" />
              ))}
            </div>
            <div
              className="aspect-[4/3] w-full rounded-xl bg-cover bg-center shadow-lg"
              style={{
                backgroundImage: "url(/images/about-section.png)",
              }}
            />
          </div>
        </div>
      </section>

      <section
        id="journey"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="bg-cobalt-band/85 relative overflow-hidden rounded-2xl px-6 py-10 sm:px-10">
          <span className="bg-white-plate text-cobalt-band inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-1.5 text-sm font-medium">
            <Library className="h-4 w-4" />
            Our Journey
          </span>

          <h2 className="font-display mt-5 text-3xl font-extrabold text-white sm:text-4xl">
            Four Decades,
            <br />
            <span className="text-lime-spark">One Focus.</span>
          </h2>

          {/* mobile: single-column list, line on the left */}
          <ol className="relative mt-10 flex flex-col md:hidden">
            <span
              className="bg-white/25 absolute top-6 bottom-6 left-6 w-0.5"
              aria-hidden
            />
            {timeline.map((item) => (
              <li
                key={item.detail}
                className="relative grid grid-cols-[auto_1fr] items-start gap-x-5 py-5"
              >
                <span
                  className={`relative z-10 flex h-12 w-12 flex-none items-center justify-center rounded-full border ${
                    item.current
                      ? "bg-lime-spark border-lime-spark"
                      : "bg-cobalt-band border-white/40"
                  }`}
                >
                  <item.icon
                    className={item.current ? "text-ink-black h-5 w-5" : "text-white h-5 w-5"}
                  />
                </span>
                <div className="pt-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      className={`font-display text-lg font-bold ${
                        item.current ? "text-lime-spark" : "text-white"
                      }`}
                    >
                      {item.title}
                    </span>
                    {item.year && (
                      <span className="text-lime-spark font-mono text-xs font-bold tracking-wide uppercase">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <p className="text-white/70 mt-1 text-sm leading-relaxed sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* md and up: alternating timeline, line down the center */}
          <ol className="relative mt-10 hidden md:flex md:flex-col">
            <span
              className="bg-white/25 absolute top-6 bottom-6 left-1/2 w-0.5 -translate-x-1/2"
              aria-hidden
            />
            {timeline.map((item, index) => {
              const isRight = index % 2 === 1;
              return (
                <li
                  key={item.detail}
                  className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-x-6 py-6"
                >
                  <div className={isRight ? "" : "text-right"}>
                    {!isRight && (
                      <>
                        <div className="flex flex-wrap items-baseline justify-end gap-x-3 gap-y-1">
                          {item.year && (
                            <span className="text-lime-spark font-mono text-xs font-bold tracking-wide uppercase">
                              {item.year}
                            </span>
                          )}
                          <span
                            className={`font-display text-lg font-bold ${
                              item.current ? "text-lime-spark" : "text-white"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <p className="text-white/70 mt-1 text-sm leading-relaxed sm:text-base">
                          {item.detail}
                        </p>
                      </>
                    )}
                  </div>

                  <span
                    className={`relative z-10 flex h-12 w-12 flex-none items-center justify-center rounded-full border ${
                      item.current
                        ? "bg-lime-spark border-lime-spark"
                        : "bg-cobalt-band border-white/40"
                    }`}
                  >
                    <item.icon
                      className={item.current ? "text-ink-black h-5 w-5" : "text-white h-5 w-5"}
                    />
                  </span>

                  <div>
                    {isRight && (
                      <>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span
                            className={`font-display text-lg font-bold ${
                              item.current ? "text-lime-spark" : "text-white"
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.year && (
                            <span className="text-lime-spark font-mono text-xs font-bold tracking-wide uppercase">
                              {item.year}
                            </span>
                          )}
                        </div>
                        <p className="text-white/70 mt-1 text-sm leading-relaxed sm:text-base">
                          {item.detail}
                        </p>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="relative">
            <span className="border-silver-border bg-lavender-mist/25 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Heart className="h-4 w-4" />
              Our Belief
            </span>
            <h2 className="font-display text-maroon-plate mt-5 text-2xl font-extrabold sm:text-3xl">
              Good Teaching Materials Should Reach Every Classroom.
            </h2>
            <div className="text-sage-mute mt-4 flex flex-col gap-3 text-sm leading-relaxed">
              <p>
                We don&apos;t serve the biggest cities or the wealthiest
                schools. We serve the schools that need reliable, well-made
                educational materials and don&apos;t always have the luxury
                of choice. That&apos;s exactly who we&apos;ve focused on for
                over four decades.
              </p>
              <p>
                Science Publications has always been rooted in the Tier 2
                and Tier 3 market. We understand how teachers work, what
                school directors look for, and what students in these
                classrooms actually need. That understanding shapes every
                title we publish.
              </p>
            </div>
            <FlaskConical
              className="text-lavender-mist/50 pointer-events-none absolute right-0 -bottom-6"
              style={{ width: 56, height: 56 }}
              strokeWidth={1}
            />
          </div>

          <div className="relative">
            <span className="border-silver-border bg-lavender-mist/25 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <BookOpen className="h-4 w-4" />
              What We Publish
            </span>
            <h2 className="font-display text-maroon-plate mt-5 text-2xl font-extrabold sm:text-3xl">
              One Publisher. Every Grade. Every Subject.
            </h2>
            <div className="text-sage-mute mt-4 flex flex-col gap-3 text-sm leading-relaxed">
              <p>
                Our catalog covers{" "}
                <span className="text-ink-black font-semibold">
                  Nursery through Grade 12
                </span>{" "}
                — that&apos;s the full school range under a single publisher.
                Teachers and school directors can source across all grades
                without switching suppliers, managing multiple vendors, or
                chasing multiple contacts.
              </p>
              <p>
                Our strongest categories are Nursery–Prep, Grades 1–4, and
                Grades 8–12. We also produce copies, diaries, and custom
                watermarked titles for individual schools on request.
              </p>
            </div>
            <Link
              href="/catalog"
              className="bg-lime-spark text-ink-black mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-opacity hover:opacity-90"
            >
              Browse the Catalog <span aria-hidden>→</span>
            </Link>
            <BookOpen
              className="text-lavender-mist/50 pointer-events-none absolute right-0 -bottom-6"
              style={{ width: 56, height: 56 }}
              strokeWidth={1}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="bg-lavender-mist/20 relative flex flex-col gap-6 overflow-hidden rounded-xl px-6 py-8 sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <Award
              className="text-lavender-mist/60 pointer-events-none absolute -right-4 -bottom-6 sm:static sm:order-2 sm:ml-auto sm:flex-none"
              style={{ width: 84, height: 84 }}
              strokeWidth={1}
            />
            <div className="relative sm:order-1 sm:max-w-xl">
              <span className="border-silver-border bg-white-plate text-maroon-plate inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
                <Award className="h-4 w-4" />
                Recognition
              </span>
              <h3 className="font-display text-maroon-plate mt-4 text-2xl font-extrabold">
                Acknowledged by the Field.
              </h3>
              <p className="text-sage-mute mt-2 text-sm leading-relaxed">
                (Client to provide award names and years — reserve badge block
                here)
              </p>
            </div>
          </div>

          <div className="bg-cobalt-band/10 relative flex flex-col gap-6 overflow-hidden rounded-xl px-6 py-8 sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <Users
              className="text-cobalt-band/30 pointer-events-none absolute -right-4 -bottom-6 sm:static sm:order-2 sm:ml-auto sm:flex-none"
              style={{ width: 84, height: 84 }}
              strokeWidth={1}
            />
            <div className="relative sm:order-1 sm:max-w-xl">
              <span className="border-silver-border bg-white-plate text-cobalt-band inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
                <Users className="h-4 w-4" />
                Our Team
              </span>
              <h3 className="font-display text-cobalt-band mt-4 text-2xl font-extrabold">
                A Small Team. A Large Footprint.
              </h3>
              <p className="text-sage-mute mt-2 text-sm leading-relaxed">
                We&apos;re a close-knit operation — a focused team that
                handles everything from publishing to direct school
                relationships. When you reach out to Science Publications,
                you&apos;re speaking to people who know the catalog inside
                out and have spent years building relationships with the
                schools we serve. That&apos;s the advantage of working with a
                team this size.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
