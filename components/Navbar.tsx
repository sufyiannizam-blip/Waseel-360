"use client";

import { useState } from "react";

const links = [
  { label: "Network", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Merchants", href: "#testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-plum/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 focus-ring">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-plum text-sm font-bold text-gold font-display">
            W
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Waseel <span className="text-coral">360</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm font-medium text-plum-400 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className="focus-ring rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-plum-700"
          >
            Get started
          </a>
        </div>

        <button
          className="focus-ring flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-plum/10 bg-paper px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-plum-400"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              className="rounded-full bg-plum px-5 py-2.5 text-center text-sm font-semibold text-paper"
              onClick={() => setOpen(false)}
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
