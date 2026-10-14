import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import EnquiryForm from "@/components/sections/EnquiryForm";
import Swoosh from "@/components/ui/Swoosh";
import { CONTACT, CONTACT_LINKS } from "@/lib/contact";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Science Publications. Send us an enquiry and our team will help you find the right titles for your school.",
  alternates: {
    canonical: "/contact",
  },
};

const heroContacts = [
  {
    icon: Phone,
    label: "Call",
    value: CONTACT.phoneDisplay,
    href: CONTACT_LINKS.phone,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp us",
    value: CONTACT.phoneDisplay,
    href: CONTACT_LINKS.whatsapp,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: CONTACT_LINKS.email,
    external: false,
  },
];

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    lines: [CONTACT.email],
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    lines: [CONTACT.phoneDisplay],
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

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ book?: string | string[] }>;
}) {
  const { book } = await searchParams;
  const bookTitle = (Array.isArray(book) ? book[0] : book)?.slice(0, 200);
  const initialMessage = bookTitle
    ? `I'd like to know more about: ${bookTitle}`
    : "";

  return (
    <div className="bg-cream">
      <section className="bg-linen-canvas">
        <Container className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-20">
          <div>
            <span className="bg-saffron-tint text-saffron-ink inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium">
              Contact us
            </span>

            <h1 className="font-display text-ink-black mt-5 text-4xl leading-[1.1] font-bold sm:text-5xl">
              <span className="block">Talk to us about</span>
              <span className="text-maroon-plate block">
                your{" "}
                <span className="relative inline-block whitespace-nowrap">
                  school&apos;s books.
                  <Swoosh />
                </span>
              </span>
            </h1>

            <p className="text-sage-mute mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
              Placing a first order, a repeat order or asking about custom
              titles? Call, WhatsApp or write to us. We usually reply the same
              day.
            </p>

            <ul className="divide-silver-border mt-8 flex flex-col gap-5 sm:flex-row sm:gap-0 sm:divide-x">
              {heroContacts.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group block"
                  >
                    <span className="text-saffron-ink flex items-center gap-2 text-sm">
                      <Icon size={18} aria-hidden />
                      {label}
                    </span>
                    <span className="text-ink-black group-hover:text-maroon-plate mt-1 block text-sm font-semibold transition-colors">
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#enquiry"
                className="bg-saffron text-ink-black hover:bg-saffron-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors"
              >
                Send an enquiry <span aria-hidden>→</span>
              </a>
              <Link
                href="/catalog"
                className="border-ink-black text-ink-black hover:bg-ink-black hover:text-white-plate inline-flex items-center gap-2 rounded-full border bg-transparent px-6 py-3 text-sm font-bold transition-colors"
              >
                Browse the catalog <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <Image
              src="/images/contact-hero.webp"
              alt="Red telephone resting on a stack of textbooks next to an envelope"
              width={1374}
              height={1145}
              priority
              sizes="(min-width: 1024px) 448px, 384px"
              className="h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <Container className="py-10 md:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-8">
          <div className="bg-cobalt-band text-white-plate rounded-xl p-5 md:col-span-2 md:p-8">
            <h2 className="font-display text-2xl font-bold">
              Contact details
              <span className="bg-saffron mt-2 block h-1 w-10" />
            </h2>

            <ul className="divide-white/15 mt-6 flex flex-col divide-y md:mt-8">
              {contactDetails.map(({ icon: Icon, label, lines }) => (
                <li key={label} className="flex items-start gap-3 py-4 first:pt-0 md:gap-4 md:py-5">
                  <span className="bg-saffron flex h-9 w-9 flex-none items-center justify-center rounded-full md:h-11 md:w-11">
                    <Icon className="text-ink-black h-4 w-4 md:h-5 md:w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{label}</p>
                    <div className="text-white/75 mt-1 text-sm leading-relaxed [overflow-wrap:anywhere]">
                      {lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="enquiry"
            className="border-silver-border scroll-mt-24 rounded-xl border bg-white p-5 md:col-span-3 md:p-8"
          >
            <h2 className="font-display text-maroon-plate text-2xl font-bold">
              Send us an enquiry
            </h2>
            <div className="mt-6">
              <EnquiryForm initialMessage={initialMessage} />
            </div>
          </div>
        </div>
      </Container>

    </div>
  );
}
