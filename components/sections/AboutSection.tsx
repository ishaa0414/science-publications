import Link from "next/link";
import Image from "next/image";
import Swoosh from "@/components/ui/Swoosh";
import Container from "@/components/ui/Container";

export default function AboutSection() {
  return (
    <section className="bg-cobalt-band relative overflow-hidden">
      <Container className="grid grid-cols-1 items-center gap-8 py-14 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-6 lg:py-20">
        <div className="max-w-xl lg:max-w-none">
          <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            Our story
          </span>

          <h2 className="font-display mt-6 text-3xl leading-[1.15] font-semibold text-white sm:text-4xl lg:text-5xl">
            <span className="block">Built in Jaipur.</span>
            <span className="block">
              Trusted by teachers{" "}
              <span className="relative inline-block whitespace-nowrap">
                since 1983.
                <Swoosh />
              </span>
            </span>
          </h2>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
            We started with a simple belief: good textbooks should reach every
            classroom, not just the well-funded ones. Today we publish 200+
            titles from Nursery to Class 12, and that belief hasn&apos;t
            changed.
          </p>

          <Link
            href="/about"
            className="bg-saffron text-ink-black hover:bg-saffron-hover mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold transition-colors"
          >
            Read our story <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-120 lg:max-w-none">
          <Image
            src="/images/about-illustration.webp"
            alt="A father and daughter riding an auto-rickshaw loaded with textbooks past the Hawa Mahal and a school"
            width={1254}
            height={1254}
            sizes="(min-width: 1024px) 55vw, 480px"
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
