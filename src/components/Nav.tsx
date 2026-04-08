"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg-primary/96 backdrop-blur-md border-b border-bg-tertiary"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Desktop nav left */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/collections"
              className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-sans text-xs tracking-[0.12em] uppercase"
            >
              Collections
            </Link>
            <Link
              href="/bespoke"
              className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-sans text-xs tracking-[0.12em] uppercase"
            >
              Bespoke
            </Link>
          </nav>

          {/* Logo (center) */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-display text-2xl md:text-3xl tracking-[0.2em] text-text-primary hover:text-accent transition-colors duration-200 uppercase"
          >
            Maison
          </Link>

          {/* Desktop nav right */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/lookbook"
              className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-sans text-xs tracking-[0.12em] uppercase"
            >
              Lookbook
            </Link>
            <Link
              href="/our-story"
              className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-sans text-xs tracking-[0.12em] uppercase"
            >
              Our Story
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              className="hidden md:block text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              <SearchIcon />
            </button>
            <button
              aria-label="Account"
              className="hidden md:block text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              <AccountIcon />
            </button>
            <button
              aria-label="Cart"
              className="text-text-secondary hover:text-text-primary transition-colors duration-200 relative"
            >
              <CartIcon />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-bg-primary font-sans text-[9px] font-medium rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </button>
            {/* Mobile menu toggle */}
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-[60] bg-bg-primary transition-all duration-500 flex flex-col ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6">
          <span className="font-display text-2xl tracking-[0.2em] text-text-primary uppercase">
            Maison
          </span>
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <CloseIcon />
          </button>
        </div>
        <nav className="flex flex-col items-start justify-center flex-1 px-8 gap-8">
          {[
            ["Collections", "/collections"],
            ["Bespoke", "/bespoke"],
            ["Lookbook", "/lookbook"],
            ["Our Story", "/our-story"],
            ["Journal", "/journal"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-4xl text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="px-8 pb-10">
          <Link
            href="/bespoke"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center font-sans text-xs tracking-[0.12em] uppercase text-bg-primary bg-accent px-6 py-4 hover:bg-accent-hover transition-colors duration-200"
          >
            Book a Fitting
          </Link>
        </div>
      </div>
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
