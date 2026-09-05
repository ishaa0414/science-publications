import type { LucideIcon } from "lucide-react";

type BookCoverCardProps = {
  title: string;
  meta: string;
  subject: string;
  colorClass: string;
  icon: LucideIcon;
};

export default function BookCoverCard({
  title,
  meta,
  subject,
  colorClass,
  icon: Icon,
}: BookCoverCardProps) {
  return (
    <article className="border-silver-border/70 flex flex-col overflow-hidden rounded-lg border bg-white">
      <div
        className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden p-4 ${colorClass}`}
      >
        <Icon
          className="text-white/20 pointer-events-none absolute -right-4 -bottom-4 h-28 w-28"
          strokeWidth={1}
        />
        <span className="bg-white-plate text-ink-black relative flex h-6 w-6 flex-none items-center justify-center rounded text-[10px] font-bold">
          SP
        </span>
        <div className="relative">
          <p className="font-display text-white-plate text-lg leading-tight font-extrabold uppercase">
            {title}
          </p>
          <p className="text-white-plate/70 mt-1 text-xs tracking-wide uppercase">
            {meta}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-cobalt-deep text-base leading-snug font-bold">
          {title}
        </h3>
        <p className="text-sage-mute text-sm">{subject}</p>
        <span className="bg-lavender-mist/30 text-maroon-plate mt-auto inline-block w-fit rounded-full px-3 py-1 text-xs font-medium">
          Price on Request
        </span>
      </div>
    </article>
  );
}
