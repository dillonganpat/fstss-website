"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/assets/logo-small.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span className="leading-tight">
            <strong className="block font-display text-lg font-extrabold tracking-tight">{site.name}</strong>
            <span className="block text-xs text-dim">Faculty of Science and Technology</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded-lg border border-line-strong p-2 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-paper p-4 md:static md:flex md:flex-row md:gap-1 md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3.5 py-2 text-[0.95rem] font-semibold decoration-gold decoration-[3px] underline-offset-[10px] hover:bg-line/60 ${
                isActive(item.href) ? "underline" : "text-dim"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
