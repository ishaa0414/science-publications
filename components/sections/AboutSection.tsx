import Link from "next/link";
import { FlaskConical, Library, BookOpen } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-cobalt-band relative overflow-hidden py-20">
      <div className="pointer-events-none absolute top-10 right-10 grid grid-cols-7 gap-2.5">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="bg-white/25 h-1 w-1 rounded-full" />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-8 lg:gap-16 lg:px-8">
        <div>
          <span className="border-white/40 bg-white text-ink-black inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
            <span className="bg-lime-spark flex h-4 w-4 items-center justify-center rounded-full">
              <FlaskConical className="text-ink-black h-2.5 w-2.5" />
            </span>
            Who We Are
          </span>

          <h2 className="font-display mt-6 text-3xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
            <span className="text-lime-spark block">Built in Jaipur.</span>
            <span className="text-lime-spark block">Trusted Across a</span>
            <span className="text-white-plate block">Generation of</span>
            <span className="text-white-plate block">Teachers.</span>
          </h2>

          <div className="mt-6 space-y-4">
            <p className="text-white/90 max-w-md text-base leading-relaxed">
              Science Publications started in 1983 with a simple belief —
              that good teaching materials should reach every classroom, not
              just the well-resourced ones. Forty years on, that belief
              hasn&apos;t changed.
            </p>
            <p className="text-white/90 max-w-md text-base leading-relaxed">
              We publish books that teachers rely on, across every grade from
              Nursery through Grade 12. Our catalog has grown to 200+
              titles, but our focus has stayed the same: clear,
              curriculum-aligned content built for real classrooms.
            </p>
          </div>

          <Link
            href="/about"
            className="border-lime-spark text-lime-spark mt-8 inline-flex w-fit items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-lime-spark hover:text-ink-black"
          >
            Read Our Full Story <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="relative mx-auto hidden h-[480px] w-full max-w-md sm:block">
          {/* ghost card peeking behind the main photo */}
          <div className="bg-white/15 absolute top-2 left-10 h-96 w-64 rotate-2 rounded-2xl" />

          {/* main photo card */}
          <div
            className="shadow-cobalt-deep/40 absolute top-6 left-2 h-96 w-64 -rotate-3 overflow-hidden rounded-2xl shadow-xl"
            style={{
              backgroundImage: "url(/images/about-section.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* stat card */}
          <div className="bg-cobalt-deep absolute top-16 right-16 z-10 w-36 rotate-2 rounded-xl p-4">
            <Library className="text-lime-spark h-7 w-7" strokeWidth={1.75} />
            <p className="text-lime-spark mt-2 text-3xl font-extrabold">
              40+
            </p>
            <p className="text-lime-spark text-xl leading-none font-bold">
              Years
            </p>
            <p className="text-white/85 mt-2 text-xs leading-snug">
              of empowering classrooms with quality content
            </p>
          </div>

          {/* classroom photo card */}
          <div
            className="shadow-cobalt-deep/40 absolute top-48 -right-12 h-80 w-64 rotate-6 overflow-hidden rounded-xl shadow-xl"
            style={{
              backgroundImage: "url(/images/about-section2.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* stamp badge with curved text */}
          <div className="bg-lime-spark absolute bottom-0 left-44 flex h-28 w-28 items-center justify-center rounded-full shadow-lg">
            <svg viewBox="0 0 100 100" className="absolute h-full w-full">
              <defs>
                <path
                  id="stamp-top-arc"
                  d="M 12,50 A 38,38 0 0 1 88,50"
                  fill="none"
                />
                <path
                  id="stamp-bottom-arc"
                  d="M 88,52 A 38,38 0 0 1 12,52"
                  fill="none"
                />
              </defs>
              <text
                fill="#000000"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="0.5"
              >
                <textPath href="#stamp-top-arc" startOffset="50%" textAnchor="middle">
                  CURRICULUM ALIGNED
                </textPath>
              </text>
              <text
                fill="#000000"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="0.5"
              >
                <textPath
                  href="#stamp-bottom-arc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  CLASSROOM TESTED
                </textPath>
              </text>
            </svg>
            <BookOpen className="text-ink-black relative h-4 w-4 sm:h-6 sm:w-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
