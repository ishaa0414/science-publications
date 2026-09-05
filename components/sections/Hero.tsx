import Link from "next/link";
import Image from "next/image";
import { FlaskConical, Atom, Microscope, BookOpen } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-linen-canvas relative flex h-screen flex-col overflow-hidden md:flex-row md:items-stretch">
      <div className="bg-lime-spark/25 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-2xl md:hidden" />
      <div className="bg-lavender-mist/40 pointer-events-none absolute bottom-0 -left-16 h-48 w-48 rounded-full blur-2xl md:hidden" />
      <div className="pointer-events-none absolute top-24 right-6 grid grid-cols-3 gap-2 md:hidden">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="bg-maroon-plate/20 h-1 w-1 rounded-full" />
        ))}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 md:hidden"
      >
        <FlaskConical
          className="text-maroon-plate/30 absolute top-[3%] right-[8%] h-8 w-8"
          strokeWidth={1.5}
        />
        <Atom
          className="text-lavender-mist/60 absolute top-[3%] right-[22%] h-6 w-6"
          strokeWidth={1.5}
        />
        <Microscope
          className="text-maroon-plate/30 absolute top-[10%] right-[3%] h-7 w-7"
          strokeWidth={1.5}
        />
        <BookOpen
          className="text-lavender-mist/60 absolute top-[13%] right-[15%] h-5 w-5"
          strokeWidth={1.5}
        />
      </div>

      <Image
        src="/images/desktop-hero-background.png"
        alt=""
        fill
        priority
        className="hidden object-cover md:block"
      />

      <div className="relative flex min-h-0 flex-3 w-full flex-col justify-center px-6 py-8 sm:px-8 md:w-[42%] md:flex-none md:justify-center md:px-10 md:py-0 lg:px-16">
        <div className="border-silver-border bg-white-plate text-midnight-ink inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-xs font-medium sm:px-4 sm:text-sm">
          <span aria-hidden>📍</span>
          Est. 1983 &middot; Jaipur, Rajasthan
        </div>

        <h1 className="font-display text-ink-black relative mt-5 text-4xl leading-tight font-bold sm:mt-6 sm:text-5xl md:text-3xl lg:text-5xl">
          Four Decades of{" "}
          <span
            className="text-lavender-mist relative inline-block align-top text-2xl sm:text-3xl md:text-xl lg:text-3xl"
            aria-hidden
          >
            ✦
          </span>
          <br />
          <span className="text-maroon-plate relative inline-block">
            Teaching What Matters.
            <span className="bg-lime-spark absolute -bottom-1 left-0 h-2 w-full lg:h-3" />
          </span>
        </h1>

        <p className="text-sage-mute mt-4 max-w-md text-base sm:mt-6 sm:text-lg md:text-sm lg:text-lg">
          Since 1983, Science Publications has crafted school textbooks that
          balance rigor with clarity, trusted by classrooms across India from
          Nursery through Grade 12.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
          <Link
            href="/catalog"
            className="bg-lime-spark text-ink-black inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90 sm:px-6 sm:py-3"
          >
            Browse the Catalog <span aria-hidden>→</span>
          </Link>
          <Link
            href="/contact"
            className="border-ink-black text-ink-black inline-flex items-center gap-2 rounded-full border bg-transparent px-5 py-2.5 text-sm font-bold transition-colors hover:bg-ink-black hover:text-white-plate sm:px-6 sm:py-3"
          >
            Get in Touch <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
