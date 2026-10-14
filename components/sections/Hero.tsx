import Link from "next/link";
import Image from "next/image";
import Swoosh from "@/components/ui/Swoosh";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="bg-linen-canvas">
      <Container className="grid grid-cols-1 items-center gap-0 pt-8 pb-12 md:py-14 lg:min-h-[calc(100svh-70px)] lg:grid-cols-2 lg:gap-12 lg:py-12">
        <div className="animate-hero-in max-w-xl md:max-w-none">
          <span className="bg-saffron-tint text-saffron-ink mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium md:mb-0">
            Since 1983
          </span>

          <h1 className="font-display text-ink-black mt-0 text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.05] font-bold md:mt-6 lg:text-[clamp(2rem,3.7vw,3.5rem)]">
            <span className="block">Every class.</span>
            <span className="block">Every subject.</span>

            {/* Below 420px the third line wraps as "One trusted" / "publisher."
                and the swoosh sits under "publisher." only. From 420px it stays
                on one line with the swoosh under "trusted publisher.". */}
            <span className="text-maroon-plate block text-balance min-[420px]:hidden">
              <span className="whitespace-nowrap">One trusted</span>{" "}
              <span className="relative inline-block whitespace-nowrap">
                publisher.
                <Swoosh />
              </span>
            </span>
            <span className="text-maroon-plate hidden whitespace-nowrap min-[420px]:block">
              One{" "}
              <span className="relative inline-block">
                trusted publisher.
                <Swoosh />
              </span>
            </span>
          </h1>

          <p className="text-sage-mute mt-5 max-w-lg text-base leading-relaxed md:hidden">
            School textbooks from Nursery to Class 12, made for real
            classrooms.
          </p>
          <p className="text-sage-mute mt-8 hidden max-w-lg text-lg leading-relaxed md:block">
            Science Publications crafts school textbooks that inspire learning
            and grow with children from Nursery to Class 12.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:mt-8 md:flex md:flex-wrap">
            <Link
              href="/catalog"
              className="bg-saffron text-ink-black hover:bg-saffron-hover inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors md:h-auto md:justify-start md:px-6 md:py-3"
            >
              Browse the catalog <span aria-hidden>→</span>
            </Link>
            <Link
              href="/about"
              className="border-ink-black text-ink-black hover:bg-ink-black hover:text-white-plate inline-flex h-12 items-center justify-center gap-2 rounded-full border bg-transparent px-4 text-sm font-bold transition-colors md:h-auto md:justify-start md:px-6 md:py-3"
            >
              Our story <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="animate-hero-in mx-auto mt-10 w-full max-w-[320px] md:max-w-120 lg:mt-0 lg:max-w-[min(100%,calc(100svh-70px-2rem))] lg:scale-110 [animation-delay:120ms]">
          <Image
            src="/images/hero-illustration.webp"
            alt="Two children reading on a stack of school textbooks"
            width={1254}
            height={1254}
            priority
            sizes="(min-width: 1024px) 55vw, (min-width: 768px) 480px, 320px"
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
