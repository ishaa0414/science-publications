import {
  Sparkles,
  BookOpen,
  Users,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";

type Card = {
  icon: LucideIcon;
  badgeBg: string;
  badgeBorder: string;
  iconColor: string;
  heading: string;
  body: string;
};

const cards: Card[] = [
  {
    icon: ShieldCheck,
    badgeBg: "bg-lavender-mist/20",
    badgeBorder: "border-lavender-mist/40",
    iconColor: "text-lavender-mist",
    heading: "40+ Years of Trust",
    body: "We've been a classroom fixture since 1983. Teachers and school directors across the region know the SP name — and that recognition is built on decades of consistent, reliable supply, not advertising.",
  },
  {
    icon: BookOpen,
    badgeBg: "bg-lavender-mist/20",
    badgeBorder: "border-lavender-mist/40",
    iconColor: "text-lavender-mist",
    heading: "Nursery to Grade 12, One Supplier",
    body: "No need to source from multiple vendors. Science Publications covers your full school range — every grade, under one roof, from a single point of contact you already know.",
  },
  {
    icon: Target,
    badgeBg: "bg-lavender-mist/20",
    badgeBorder: "border-lavender-mist/40",
    iconColor: "text-lavender-mist",
    heading: "Built for This Market",
    body: "We know Tier 2 and Tier 3 schools. Our content is designed to be clear, practical, and suited to the classrooms we actually serve — not borrowed from somewhere else and adapted.",
  },
  {
    icon: Users,
    badgeBg: "bg-lavender-mist/20",
    badgeBorder: "border-lavender-mist/40",
    iconColor: "text-lavender-mist",
    heading: "A Network That Knows Us",
    body: "40,000+ teachers and 5,000+ school directors across Rajasthan and Uttarakhand have worked with SP. That network is our strongest endorsement — earned over forty years, one school at a time.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="bg-maroon-plate py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-2">
          <div>
            <span className="border-white/30 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-white">
              <Sparkles className="h-4 w-4 text-white" />
              Why Science Publications
            </span>

            <h2 className="mt-6 text-4xl leading-none font-extrabold sm:text-5xl lg:text-6xl">
              <span className="text-lavender-mist block">What Sets</span>
              <span className="text-lavender-mist block">Us Apart</span>
            </h2>
          </div>

          <div className="relative w-full pb-8">
            <div className="flex h-48 gap-3">
              <div
                className="w-[36%] flex-none rounded-xl bg-cover bg-center"
                style={{
                  backgroundImage: "url(/images/what-sets-us.png)",
                }}
              />
              <div
                className="flex-1 rounded-xl bg-cover bg-center"
                style={{
                  backgroundImage: "url(/images/what-sets-us2.png)",
                }}
              />
            </div>

            <div className="bg-lavender-mist absolute bottom-0 left-[22%] z-10 flex h-10 w-10 items-center justify-center rounded-xl shadow-lg sm:h-14 sm:w-14">
              <BookOpen className="text-maroon-plate h-3 w-3 sm:h-4 sm:w-4" />
            </div>

            <div className="bg-mustard-pop absolute right-2 bottom-2 z-10 flex h-8 w-8 items-center justify-center rounded-xl shadow-lg sm:h-11 sm:w-11">
              <Users className="text-ink-black h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
            </div>
          </div>
        </div>

        {/* mobile: swipeable carousel */}
        <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.heading}
                className="border-white/10 relative w-[82%] flex-none snap-center rounded-xl border bg-white/10 p-6 backdrop-blur-sm"
              >
                <span
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-lg border ${card.badgeBg} ${card.badgeBorder}`}
                >
                  <Icon className={`h-6 w-6 ${card.iconColor}`} />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold text-white">
                  {card.heading}
                </h3>

                <p className="text-white/60 mt-4 text-sm leading-relaxed">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* sm and up: static grid */}
        <div className="mt-8 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.heading}
                className="border-white/10 relative rounded-xl border bg-white/10 p-6 backdrop-blur-sm"
              >
                <span
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-lg border ${card.badgeBg} ${card.badgeBorder}`}
                >
                  <Icon className={`h-6 w-6 ${card.iconColor}`} />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold text-white">
                  {card.heading}
                </h3>

                <p className="text-white/60 mt-4 text-sm leading-relaxed">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
