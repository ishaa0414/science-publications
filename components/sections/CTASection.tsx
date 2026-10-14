import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

function ChalkSketch() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 620 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full max-w-xl text-white/25"
    >
      {/* atom */}
      <g transform="translate(520 95)">
        <ellipse rx="78" ry="26" />
        <ellipse rx="78" ry="26" transform="rotate(60)" />
        <ellipse rx="78" ry="26" transform="rotate(120)" />
        <circle r="7" />
      </g>

      {/* pencil */}
      <g transform="translate(205 40) rotate(28)">
        <rect x="-15" y="0" width="30" height="150" rx="5" />
        <path d="M-15 22h30" />
        <path d="M-15 150L0 190L15 150" />
        <path d="M-5 172h10" />
      </g>
      <path d="M105 250c25-35 45-40 65-20s30 12 55-10" />

      {/* open book */}
      <path d="M440 275C400 245 340 243 295 265L312 360C350 342 400 344 440 370Z" />
      <path d="M440 275C480 245 540 243 585 265L568 360C530 342 480 344 440 370Z" />
      <path d="M440 275V370" />
      <path d="M325 285C350 275 385 278 412 292" />
      <path d="M328 312C353 302 388 305 414 319" />
      <path d="M467 292C494 278 529 275 554 285" />
      <path d="M466 319C492 305 527 302 552 312" />

      {/* motion sparks */}
      <path d="M350 195l-24 34" />
      <path d="M375 215l-34 28" />
      <path d="M290 305l-24 4" />
      <path d="M270 335l24 14" />
    </svg>
  );
}

export default function CTASection() {
  return (
    <section className="bg-linen-canvas py-6 sm:py-8">
<Container>
      <div className="bg-maroon-plate relative overflow-hidden rounded-2xl">
        <div className="relative grid grid-cols-1 items-center gap-8 px-5 py-8 sm:px-12 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:px-16 lg:py-16">
          <div className="relative z-10">
            <h2 className="font-display text-[1.75rem] leading-[1.1] font-bold min-[400px]:text-4xl sm:text-5xl">
              <span className="text-white-plate block text-balance">
                Ready to place an order?
              </span>
              <span className="text-saffron block">Let&apos;s talk.</span>
            </h2>

            <p className="mt-4 max-w-md text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
              Our team is available to help with enquiries, grade-wise
              recommendations, and bulk orders. We typically respond the same
              day.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link
                href="/contact"
                className="bg-saffron text-ink-black hover:bg-saffron-hover inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-bold transition-colors sm:h-auto sm:py-3.5"
              >
                Send an enquiry <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/catalog"
                className="text-white-plate inline-flex items-center justify-center gap-2 rounded-full border border-white/80 bg-transparent px-7 text-base font-semibold transition-colors hover:bg-white/10 h-12 sm:h-auto sm:py-3.5"
              >
                View the catalog <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="hidden h-full items-center justify-center lg:flex">
            <ChalkSketch />
          </div>
        </div>
      </div>
    </Container>
</section>
  );
}
