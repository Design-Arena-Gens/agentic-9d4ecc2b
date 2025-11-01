'use client';

import { useState } from 'react';
import Link from 'next/link';

const navItems = [
  { href: '#vizija', label: 'Vizija' },
  { href: '#iniciatyvos', label: 'Iniciatyvos' },
  { href: '#renginiai', label: 'Renginiai' },
  { href: '#prisijunk', label: 'Prisijunk' }
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-slate-50/95 backdrop-blur border-b border-slate-200/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link
          href="#hero"
          className="text-lg font-display font-semibold tracking-wide text-brand-dark"
        >
          Mes už Ateitį
        </Link>
        <button
          type="button"
          aria-label="Perjungti meniu"
          className="inline-flex items-center justify-center rounded-md p-2 text-brand md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Atidaryti meniu</span>
          <svg
            className="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
        <div
          className={`${
            open ? 'opacity-100' : 'pointer-events-none opacity-0'
          } absolute left-0 right-0 top-full border-b border-slate-200 bg-slate-50 px-4 pb-4 pt-2 transition-opacity duration-200 md:static md:flex md:translate-y-0 md:items-center md:gap-6 md:border-none md:bg-transparent md:p-0 md:opacity-100`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 text-base font-medium text-slate-600 transition hover:text-brand-dark md:py-0"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#prisijunk"
            className="mt-3 inline-flex rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark md:mt-0"
            onClick={() => setOpen(false)}
          >
            Tapti savanoriu
          </Link>
        </div>
      </nav>
    </header>
  );
}
