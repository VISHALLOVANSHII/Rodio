import { useState } from "react";
import { HiMenu, HiX, HiChevronDown, HiArrowRight } from "react-icons/hi";
import { FaTruck } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Track Order", href: "#track" },
  { label: "Pages", href: "#blog", hasDropdown: true },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <FaTruck className="text-lg text-brand" />
          </span>
          <span className="text-xl font-bold text-white">
            Rodio <span className="text-accent">Express</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 text-sm font-medium text-white/90 transition hover:text-accent"
            >
              {link.label}
              {link.hasDropdown && <HiChevronDown className="text-xs" />}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-1 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-brand transition hover:bg-accent hover:text-brand lg:inline-flex"
        >
          Get Free Quote <HiArrowRight className="text-sm" />
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-brand-dark px-4 py-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-white/90 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-accent px-6 py-2.5 text-center text-sm font-semibold text-brand"
          >
            Get Free Quote
          </a>
        </nav>
      )}
    </header>
  );
}
