import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type BookCoverCardProps = {
  title: string;
  englishTitle?: string;
  altTitle: string;
  meta: string;
  image: string;
  tint: string;
  enquiryHref: string;
};

export default function BookCoverCard({
  title,
  englishTitle,
  altTitle,
  meta,
  image,
  tint,
  enquiryHref,
}: BookCoverCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-black/10 bg-white transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-black/20">
      <div
        className="flex aspect-[4/5] items-center justify-center p-4 sm:p-6"
        style={{ backgroundColor: tint }}
      >
        {/* The source images are full-wrap cover spreads (back, spine, front),
            so this frame shows the front cover, which sits on the right. */}
        <div className="relative aspect-[3/4] h-full max-w-full overflow-hidden rounded-sm bg-white shadow-md shadow-black/15">
          <Image
            src={image}
            alt={`${altTitle} cover`}
            fill
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 28vw, 42vw"
            className="object-cover object-right"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-ink-black line-clamp-2 text-sm leading-snug font-semibold sm:text-base">
          {title}
        </h3>
        {englishTitle && (
          <p className="text-sage-mute mt-0.5 line-clamp-1 text-sm">
            {englishTitle}
          </p>
        )}
        <p className="text-sage-mute mt-1.5 text-xs leading-snug sm:mt-2 sm:text-sm">{meta}</p>
        <div className="mt-auto pt-3 sm:pt-4">
          <Link
            href={enquiryHref}
          aria-label={`Enquire about this book: ${altTitle}`}
            className="text-saffron-ink inline-flex w-fit items-center gap-1.5 text-xs font-semibold hover:underline sm:text-sm"
          >
            Enquire<span className="hidden sm:inline"> about this book</span>{" "}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
