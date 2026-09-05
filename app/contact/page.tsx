import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  FlaskConical,
  Atom,
  ThumbsUp,
  PackageCheck,
  BookOpen,
} from "lucide-react";
import EnquiryForm from "@/components/sections/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Science Publications. Send us an enquiry and our team will help you find the right titles for your school.",
  alternates: {
    canonical: "/contact",
  },
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    lines: ["info@sciencepublications.in"],
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    lines: ["+91 98765 43210"],
  },
  {
    icon: MapPin,
    label: "Address",
    lines: [
      "Science Publications,",
      "12-A, Subhash Marg,",
      "C-Scheme, Jaipur – 302001,",
      "Rajasthan, India",
    ],
  },
  {
    icon: Clock,
    label: "Hours",
    lines: ["Monday – Saturday", "9:30 AM – 6:30 PM", "(Sunday Closed)"],
  },
];

const trustPoints = [
  {
    icon: Clock,
    badgeClass: "bg-lavender-mist text-maroon-plate",
    cardClass: "bg-lavender-mist/15 border-lavender-mist/40",
    heading: "Same-day response,",
    body: "most of the time.",
  },
  {
    icon: ThumbsUp,
    badgeClass: "bg-marigold text-ink-black",
    cardClass: "bg-marigold/15 border-marigold/40",
    heading: "No hard sell —",
    body: "just helpful answers.",
  },
  {
    icon: PackageCheck,
    badgeClass: "bg-cobalt-band text-white-plate",
    cardClass: "bg-cobalt-band/10 border-cobalt-band/40",
    heading: "One call is usually",
    body: "all it takes to sort an order.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden">
        <div className="bg-lime-spark/25 pointer-events-none absolute top-1/2 -left-24 h-72 w-72 -translate-y-1/2 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute top-8 right-4 grid grid-cols-6 gap-2.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="bg-marigold/60 h-1.5 w-1.5 rounded-full" />
          ))}
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="border-silver-border bg-lavender-mist/25 text-maroon-plate inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Mail className="h-4 w-4" />
              Get in Touch
            </span>

            <h1 className="font-display text-ink-black mt-6 text-5xl leading-[1.05] font-extrabold sm:text-6xl">
              We&apos;re Here.
              <br />
              <span className="text-maroon-plate">Let&apos;s Talk.</span>
            </h1>

            <p className="text-sage-mute mt-6 max-w-md text-base leading-relaxed sm:text-lg">
              Whether you&apos;re placing a first order or a repeat one —
              reach out. We typically respond the same day, most of the time
              within a few hours.
            </p>
          </div>

          <div className="relative mx-auto hidden h-64 w-full max-w-sm md:block">
            <span className="text-marigold absolute top-2 left-4 text-2xl" aria-hidden>
              ✦
            </span>
            <span className="text-cobalt-band absolute top-10 right-10 text-lg" aria-hidden>
              ✦
            </span>
            <span className="text-maroon-plate/50 absolute bottom-6 left-16 text-lg" aria-hidden>
              ✦
            </span>

            <div className="bg-white-plate border-silver-border absolute top-4 left-6 flex h-24 w-24 -rotate-6 items-center justify-center rounded-2xl border shadow-md">
              <FlaskConical className="text-maroon-plate h-11 w-11" strokeWidth={1.5} />
            </div>
            <div className="bg-lavender-mist/40 absolute top-16 right-8 flex h-28 w-28 rotate-6 items-center justify-center rounded-full shadow-md">
              <Atom className="text-maroon-plate h-12 w-12" strokeWidth={1.5} />
            </div>
            <div className="bg-white-plate border-silver-border absolute bottom-2 left-24 flex h-20 w-20 rotate-3 items-center justify-center rounded-xl border shadow-md">
              <BookOpen className="text-maroon-plate h-9 w-9" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="bg-cobalt-band text-white-plate rounded-xl p-8 md:col-span-2">
            <h2 className="font-display text-2xl font-bold">
              Contact Details
              <span className="bg-lime-spark mt-2 block h-1 w-10" />
            </h2>

            <ul className="divide-white/15 mt-8 flex flex-col divide-y">
              {contactDetails.map(({ icon: Icon, label, lines }) => (
                <li key={label} className="flex items-start gap-4 py-5 first:pt-0">
                  <span className="bg-lime-spark flex h-11 w-11 flex-none items-center justify-center rounded-full">
                    <Icon className="text-ink-black h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{label}</p>
                    <div className="text-white/75 mt-1 text-sm leading-relaxed">
                      {lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-silver-border rounded-xl border bg-white p-8 md:col-span-3">
            <h2 className="font-display text-maroon-plate text-2xl font-bold">
              Send Us an Enquiry
            </h2>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {trustPoints.map(({ icon: Icon, badgeClass, cardClass, heading, body }) => (
            <div
              key={heading}
              className={`flex flex-col items-center gap-3 rounded-xl border px-6 py-8 text-center ${cardClass}`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full ${badgeClass}`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <p className="text-ink-black text-base">
                <span className="font-bold">{heading}</span> {body}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
