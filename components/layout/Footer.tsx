import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { CONTACT, CONTACT_LINKS } from "@/lib/contact";
import Container from "@/components/ui/Container";


const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/catalog", label: "Catalog" },
  { href: "/contact", label: "Contact" },
];

const contactRows = [
  {
    icon: Mail,
    text: CONTACT.email,
    href: CONTACT_LINKS.email,
  },
  { icon: Phone, text: CONTACT.phoneDisplay, href: CONTACT_LINKS.phone },
  {
    icon: MessageCircle,
    text: "Chat on WhatsApp",
    href: CONTACT_LINKS.whatsapp,
    external: true,
  },
  {
    icon: MapPin,
    text: CONTACT.address,
    href: CONTACT_LINKS.map,
    external: true,
  },
  { icon: Clock, text: CONTACT.hours },
];

export default function Footer() {
  return (
    <footer className="bg-cobalt-band relative overflow-hidden">
      {/* Ambient glow accents */}
      <div className="bg-cobalt-deep/40 pointer-events-none absolute -top-40 -left-32 h-96 w-96 rounded-full blur-[120px]" />
      <div className="bg-saffron/20 pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full blur-[110px]" />

      <div className="border-white/10 relative border-b">
<Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Still deciding on titles for next term?
          </h2>
          <p className="text-white/70 mt-1 text-sm">
            Send us your grade range. We usually reply the same day.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-saffron text-ink-black inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-saffron-hover"
        >
          Send an enquiry <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
</div>

      <div className="relative">
<Container className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1.4fr]">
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
            textbooks from Nursery to Class 12 since 1983.
          </p>
        </div>

        <div>
          <h3 className="text-saffron text-sm font-semibold">
            Quick links
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/80 hover:text-saffron inline-flex transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-saffron text-sm font-semibold">
            Contact
          </h3>
          <ul className="mt-5 flex flex-col gap-4 text-sm">
            {contactRows.map(({ icon: Icon, text, href, external }) => {
              const content = (
                <>
                  <Icon
                    size={18}
                    className="text-saffron mt-0.5 flex-none"
                    aria-hidden
                  />
                  <span className="leading-relaxed">{text}</span>
                </>
              );
              return (
                <li key={text}>
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-white/80 hover:text-white flex items-start gap-3 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="text-white/80 flex items-start gap-3">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
</div>

      <div className="border-white/10 relative border-t">
<Container className="py-5">
        <p className="text-white/60 text-center text-xs">
          © {new Date().getFullYear()} Science Publications. All rights
          reserved.
        </p>
      </Container>
</div>
    </footer>
  );
}
