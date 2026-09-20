import { ArrowRight } from "lucide-react";

function CtaLink({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${className ?? ""}`}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5" />
    </span>
  );
}

export default function WhyUsSection() {
  return (
    <section className="bg-maroon-plate relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-8">
          {/* left column */}
          <div className="flex flex-col lg:justify-between">
            <div>
              <span className="text-white/50 text-xs font-semibold tracking-widest uppercase">
                Why Science Publications
              </span>

              <h2 className="font-display mt-4 text-4xl leading-none font-extrabold sm:text-5xl">
                <span className="text-white-plate block">What Sets</span>
                <span className="text-lavender-mist block">Us Apart</span>
              </h2>

              <p className="text-white/70 mt-6 max-w-sm text-sm leading-relaxed sm:text-base">
                For over four decades, we&apos;ve partnered with schools to
                make quality education accessible, consistent and
                future-ready.
              </p>

              <a
                href="/about"
                className="text-white-plate mt-8 inline-flex w-fit items-center gap-3 text-sm font-semibold"
              >
                <span className="border-white/30 flex h-10 w-10 items-center justify-center rounded-full border">
                  <ArrowRight className="h-4 w-4" />
                </span>
                Our Story
              </a>
            </div>
          </div>

          {/* right column: bento grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* trust card with book-stack illustration */}
            <div className="bg-cream relative col-span-1 flex flex-col overflow-hidden rounded-2xl p-6">
              <h3 className="text-ink-black text-lg leading-snug font-bold">
                40+ Years of Trust
              </h3>
              <p className="text-ink-black/70 mt-2 text-sm leading-relaxed">
                A classroom fixture since 1983. Built on decades of
                consistent, reliable supply.
              </p>
            </div>

            {/* supply card with open-book illustration */}
            <div className="relative col-span-1 flex flex-col overflow-hidden rounded-2xl bg-[#e4e1fb] p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute right-0 bottom-0 h-24 w-28 sm:h-28 sm:w-32"
                style={{
                  backgroundImage: "url(/images/whatsets1.png)",
                  backgroundSize: "cover",
                  backgroundPosition: "bottom right",
                  maskImage:
                    "linear-gradient(135deg, transparent 15%, black 55%)",
                  WebkitMaskImage:
                    "linear-gradient(135deg, transparent 15%, black 55%)",
                }}
              />
              <div className="relative z-10 flex flex-1 flex-col">
                <h3 className="text-midnight-ink text-lg leading-snug font-bold">
                  Nursery to Grade 12, One Supplier
                </h3>
                <p className="text-midnight-ink/65 mt-2 max-w-xs text-sm leading-relaxed sm:max-w-52">
                  Our complete range covers every grade, under one roof. No
                  need to source from multiple vendors.
                </p>
                <CtaLink className="text-midnight-ink">Explore Catalog</CtaLink>
              </div>
            </div>

            {/* market card with building photo */}
            <div className="relative col-span-1 flex flex-col overflow-hidden rounded-2xl bg-[#fadfe8] p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-cover bg-bottom"
                style={{ backgroundImage: "url(/images/whatsets4.png)" }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fadfe8] via-[#fadfe8]/80 to-transparent"
              />
              <div className="relative flex flex-1 flex-col">
                <h3 className="text-ink-black text-lg leading-snug font-bold">
                  Built for This Market
                </h3>
                <p className="text-ink-black/70 mt-2 text-sm leading-relaxed">
                  We understand Tier 2 and Tier 3 schools. Our content is
                  clear, practical and classroom-ready.
                </p>
              </div>
            </div>

            {/* network card with classroom-desk photo */}
            <div
              className="relative col-span-1 flex min-h-[220px] flex-col overflow-hidden rounded-2xl bg-cover bg-center p-6 sm:col-span-2"
              style={{ backgroundImage: "url(/images/whatsets2.png)" }}
            >
              <div className="from-ink-black/90 pointer-events-none absolute inset-0 bg-gradient-to-b via-black/50 to-transparent" />
              <div className="from-ink-black/70 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent" />
              <div className="relative flex flex-1 flex-col">
                <h3 className="text-white max-w-xs text-lg leading-snug font-bold">
                  A Network That Knows Us
                </h3>
                <p className="text-white/75 mt-2 max-w-sm text-sm leading-relaxed">
                  40,000+ teachers and 5,000+ school directors across
                  Rajasthan and Uttarakhand have worked with SP for over
                  forty years.
                </p>
              </div>
            </div>

            {/* educators card with circle-pattern photo */}
            <div
              className="relative col-span-1 flex flex-col overflow-hidden rounded-2xl bg-cover bg-top p-6"
              style={{ backgroundImage: "url(/images/whatsets3.png)" }}
            >
              <div className="relative flex flex-1 flex-col">
                <h3 className="text-ink-black text-lg leading-snug font-bold">
                  Trusted by Educators
                </h3>
                <p className="text-ink-black/70 mt-2 text-sm leading-relaxed">
                  Generations of teachers rely on SP for curriculum-aligned,
                  high-quality content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
