import Image from "next/image";

type BookCardProps = {
  title: string;
  subject: string;
  gradeRange: string;
  coverImageSrc?: string;
};

export default function BookCard({
  title,
  subject,
  gradeRange,
  coverImageSrc = "/images/placeholder.png", // {/* CLIENT TO PROVIDE: book cover image */}
}: BookCardProps) {
  return (
    <article className="border-ink/10 flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="bg-ink/5 relative aspect-[3/4] w-full">
        <Image src={coverImageSrc} alt={title} fill className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-sky font-mono text-[11px] tracking-widest uppercase">
          {subject}
        </span>
        <h3 className="font-display text-ink text-lg leading-snug font-semibold">
          {title} {/* BOOK TITLE */}
        </h3>
        <p className="text-ink/60 text-sm">{gradeRange}</p>
        <span className="bg-leaf/10 text-leaf mt-auto inline-block w-fit rounded-full px-3 py-1 font-mono text-xs font-medium">
          Price on Request
        </span>
      </div>
    </article>
  );
}
