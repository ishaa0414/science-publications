import Link from "next/link";
import Image from "next/image";
import { MessageCircle, BookOpen } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-linen-canvas px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-maroon-plate relative mx-auto max-w-screen-2xl overflow-hidden rounded-2xl">
        <div className="relative grid min-h-[280px] grid-cols-1 items-center gap-8 px-6 py-14 sm:px-12 lg:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center">
            <h2 className="text-4xl leading-tight font-extrabold">
              <span className="text-lavender-mist block">
                Ready to Place an Order?
              </span>
              <span className="text-white-plate block">Let&apos;s Talk.</span>
            </h2>

            <p className="text-white/70 mt-4 max-w-sm text-sm leading-relaxed">
              Our team is available to help with enquiries, grade-wise
              recommendations, and bulk orders. We typically respond the same
              day.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="bg-lavender-mist text-maroon-plate inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Send an Enquiry
              </Link>
              <Link
                href="/catalog"
                className="border-white/40 text-white-plate inline-flex items-center gap-2 rounded-full border-2 bg-transparent px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                <BookOpen className="h-4 w-4" />
                View the Catalog
              </Link>
            </div>
          </div>

          <div className="relative hidden h-full min-h-80 scale-125 sm:block">
            <Image
              src="/images/footer right image.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
