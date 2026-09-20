"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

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
      <nav className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/images/logo-curve-badge.png"
            alt="Science Publications logo"
            width={52}
            height={57}
            className="h-9 w-auto"
            priority
          />
          <Image
            src="/images/name-wordmark.png"
            alt="Science Publications"
            width={354}
            height={30}
            className="h-5 w-auto sm:h-6"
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
            className="bg-lime-spark text-ink-black inline-flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
          >
            Enquire Now <span aria-hidden>→</span>
          </Link>
        </div>

        <button
          type="button"
          className="text-ink-black flex items-center justify-center p-2 md:hidden"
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
      </nav>

      {isOpen && (
        <div className="bg-linen-canvas border-t border-silver-border md:hidden">
          <ul className="text-midnight-ink flex flex-col gap-1 px-4 py-4 font-sans text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:bg-ink-black/5 block px-2 py-2 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                className="bg-lime-spark text-ink-black flex w-full items-center justify-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold"
                onClick={() => setIsOpen(false)}
              >
                Enquire Now <span aria-hidden>→</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
