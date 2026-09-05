import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/catalog", label: "Catalog" },
  { href: "/contact", label: "Contact" },
];

const contactRows = [
  { icon: Mail, text: "info@sciencepublications.in" },
  { icon: Phone, text: "+91 98765 43210" },
  {
    icon: MapPin,
    text: "12-A, Subhash Marg, C-Scheme, Jaipur – 302001, Rajasthan",
  },
  { icon: Clock, text: "Mon – Sat, 9:30 AM – 6:30 PM" },
];

export default function Footer() {
  return (
    <footer className="bg-cobalt-band relative overflow-hidden">
      {/* Ambient glow accents */}
      <div className="bg-cobalt-deep/40 pointer-events-none absolute -top-40 -left-32 h-96 w-96 rounded-full blur-[120px]" />
      <div className="bg-lime-spark/20 pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full blur-[110px]" />
      <div className="pointer-events-none absolute top-10 right-10 grid grid-cols-6 gap-2.5">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="bg-white/10 h-1 w-1 rounded-full" />
        ))}
      </div>

      <div className="border-white/10 relative flex w-full flex-col gap-6 border-b px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Still deciding on titles for next term?
          </h2>
          <p className="text-white/70 mt-1 text-sm">
            Send us your grade range — we typically respond the same day.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-lime-spark text-ink-black inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:opacity-90"
        >
          Send an Enquiry <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative grid w-full gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.4fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo-curve-badge.png"
              alt="Science Publications logo"
              width={52}
              height={57}
              className="h-9 w-auto"
            />
            <span className="font-display text-lg font-bold text-white">
              Science Publications
            </span>
          </Link>
          <p className="text-white/70 mt-4 max-w-xs text-sm leading-relaxed">
            Academic book publisher based in Jaipur, India. Publishing school
            textbooks from Nursery through Grade 12 since 1983.
          </p>
          <div className="bg-lime-spark mt-6 h-0.5 w-10 rounded-full" />
        </div>

        <div>
          <h3 className="text-lime-spark text-xs font-bold tracking-[0.2em] uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group text-white/80 hover:text-lime-spark inline-flex items-center gap-2 transition-colors"
                >
                  <span className="bg-lime-spark h-1 w-1 scale-0 rounded-full transition-transform group-hover:scale-100" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lime-spark text-xs font-bold tracking-[0.2em] uppercase">
            Contact
          </h3>
          <ul className="mt-5 flex flex-col gap-4 text-sm">
            {contactRows.map(({ icon: Icon, text }) => (
              <li key={text} className="text-white/80 flex items-start gap-3">
                <span className="bg-cobalt-deep/40 flex h-8 w-8 flex-none items-center justify-center rounded-full">
                  <Icon className="text-lime-spark h-4 w-4" />
                </span>
                <span className="pt-1.5 leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-white/10 relative border-t px-4 py-5 sm:px-6 lg:px-8">
        <p className="text-white/60 text-center text-xs">
          © {new Date().getFullYear()} Science Publications. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
