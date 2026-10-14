"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/catalog", label: "Catalog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-linen-canvas sticky top-0 z-50 border-b border-silver-border">
      <Container as="nav" className="flex items-center justify-between py-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/images/logo-curve-badge.png"
            alt="Science Publications logo"
            width={52}
            height={57}
            className="h-9 w-auto flex-none"
            priority
          />
          <Image
            src="/images/name-wordmark.png"
            alt="Science Publications"
            width={354}
            height={30}
            className="h-5 w-auto min-w-0 shrink object-contain object-left sm:h-6"
            priority
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="text-midnight-ink flex items-center gap-6 font-sans text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="bg-saffron text-ink-black inline-flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold transition-colors hover:bg-saffron-hover"
          >
            Enquire now <span aria-hidden>→</span>
          </Link>
        </div>

        <button
          type="button"
          className="text-ink-black -mr-2 ml-3 flex flex-none items-center justify-center p-2 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="h-7 w-7"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
              />
            )}
          </svg>
        </button>
      </Container>

      {isOpen && (
        <div className="bg-linen-canvas border-t border-silver-border md:hidden">
          <Container as="ul" className="text-midnight-ink flex flex-col gap-1 py-4 font-sans text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:bg-ink-black/5 -mx-2 block px-2 py-3 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                className="bg-saffron text-ink-black flex w-full items-center justify-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold transition-colors hover:bg-saffron-hover"
                onClick={() => setIsOpen(false)}
              >
                Enquire now <span aria-hidden>→</span>
              </Link>
            </li>
          </Container>
        </div>
      )}
    </header>
  );
}
