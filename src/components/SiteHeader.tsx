"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import EmmanuelLogo from "./EmmanuelLogo";

const links = [
  { href: "/products", label: "Products" },
  { href: "/#technology", label: "Technology" },
  { href: "/#reviews", label: "Reviews" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" aria-label="Emmanuel Innovations home" onClick={close}>
          <EmmanuelLogo />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              aria-current={l.href === "/products" && pathname.startsWith("/products") ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <Link href="/#contact" className="btn btn-light nav-cta">
            Contact
          </Link>
          <Link href="/products" className="btn btn-dark nav-cta">
            Get the App <span className="btn-arrow">→</span>
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="nav-sheet" className="nav-sheet" aria-label="Mobile">
          {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>
              {l.label}
            </Link>
          ))}
          <Link href="/products" className="btn btn-dark" onClick={close}>
            Get the App <span className="btn-arrow">→</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
