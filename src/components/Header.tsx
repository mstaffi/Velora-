"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop Personal Gifts" },
  { href: "/build-your-own", label: "Build Your Own" },
  { href: "/corporate", label: "Corporate Gifting" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-deep-espresso/8 bg-warm-ivory/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-deep-espresso lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>

        <Link
          href="/"
          className="font-display text-2xl tracking-[0.28em] text-deep-espresso sm:text-[1.65rem]"
        >
          VELORA
        </Link>

        <nav className="hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-6 xl:gap-8">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-[11px] uppercase tracking-[0.18em] transition ${
                      active
                        ? "text-champagne-gold"
                        : "text-deep-espresso/75 hover:text-deep-espresso"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/account"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-deep-espresso transition hover:bg-rose-beige/60"
            aria-label="Account"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M5.5 19.25c1.8-3.2 4-4.75 6.5-4.75s4.7 1.55 6.5 4.75"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm text-deep-espresso transition hover:bg-rose-beige/60"
            aria-label={`Shopping bag${hydrated && itemCount ? `, ${itemCount} items` : ""}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M7 8V7a5 5 0 0110 0v1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M6.5 8h11l.8 12.2a1.5 1.5 0 01-1.5 1.6H7.2a1.5 1.5 0 01-1.5-1.6L6.5 8z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            {hydrated && itemCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne-gold px-1 text-[9px] font-semibold text-deep-espresso">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-deep-espresso/8 bg-warm-ivory lg:hidden ${
          open ? "block animate-fade-in" : "hidden"
        }`}
      >
        <nav aria-label="Mobile primary" className="container-page py-4">
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-sm px-3 py-3 text-sm tracking-[0.12em] uppercase ${
                      active
                        ? "bg-rose-beige/70 text-deep-espresso"
                        : "text-deep-espresso/80"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
