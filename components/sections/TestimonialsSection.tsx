import { MessageCircle, User } from "lucide-react";

type Testimonial = {
  cardBg: string;
  accent: string;
  quote: string;
  name: string;
  role: string;
  school: string;
};

const testimonials: Testimonial[] = [
  {
    cardBg: "#F3E8F0",
    accent: "#C47EB5",
    quote:
      "SP books are easy for our students to understand and aligned perfectly with the syllabus. We've been using them for years and the consistency is what we value most.",
    name: "Meena Sharma",
    role: "Senior Teacher",
    school: "Bright Future School, Jaipur",
  },
  {
    cardBg: "#FDF0E6",
    accent: "#E8823A",
    quote:
      "The content is clear, well-structured and perfect for our classroom needs. SP is the one publisher our entire school trusts across all grades.",
    name: "Rakesh Singh",
    role: "Academic Coordinator",
    school: "Sunrise Public School, Jodhpur",
  },
  {
    cardBg: "#EBF5EE",
    accent: "#5AB876",
    quote:
      "From primary to senior secondary, SP has everything we need under one roof. Their team is responsive and always ready to help.",
    name: "Anjali Rawat",
    role: "School Principal",
    school: "Himalaya Academy, Dehradun",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-linen-canvas py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="border-maroon-plate/30 bg-lavender-mist/40 text-maroon-plate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
            <MessageCircle className="text-maroon-plate h-4 w-4" />
            What Teachers Say
          </span>

          <h2 className="mt-6 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
            <span className="text-maroon-plate block">
              Heard in Staffrooms
            </span>
            <span className="text-midnight-ink block">
              Across the Region
            </span>
          </h2>

          <div className="mt-8 grid w-fit grid-cols-10 gap-3">
            {Array.from({ length: 30 }).map((_, i) => {
              const row = Math.floor(i / 10);
              const opacity = row === 0 ? 1 : row === 1 ? 0.7 : 0.4;
              return (
                <span
                  key={i}
                  className="bg-lavender-mist h-1.5 w-1.5 rounded-full"
                  style={{ opacity }}
                />
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-xl border p-8"
              style={{ backgroundColor: t.cardBg, borderColor: `${t.accent}40` }}
            >
              <p
                className="mb-4 font-serif text-8xl leading-none"
                style={{ color: t.accent }}
              >
                &#8220;
              </p>
              <p className="text-midnight-ink text-base leading-relaxed">
                {t.quote}
              </p>

              <div className="bg-black/10 my-6 h-px w-full" />

              <div className="flex items-center gap-4">
                <span
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-full"
                  style={{ backgroundColor: t.accent }}
                >
                  <User className="text-white-plate h-6 w-6" />
                </span>
                <div>
                  <p
                    className="text-base font-bold"
                    style={{ color: t.accent }}
                  >
                    {t.name}
                  </p>
                  <p className="text-sage-mute text-sm">{t.role}</p>
                  <p className="text-sage-mute text-sm">{t.school}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
