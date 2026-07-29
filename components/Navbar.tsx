"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4">
      <nav className="mx-auto mt-5 max-w-7xl rounded-full border border-white/10 bg-black/30 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={closeMenu}
          >
            <Image
              src="/images/logo.png"
              alt="O'Donnell Tiling"
              width={64}
              height={64}
              className="rounded-full"
            />

            <span className="hidden text-lg font-semibold tracking-wide text-white md:block">
              O'Donnell Tiling
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 text-sm uppercase tracking-widest text-white md:flex">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden rounded-full border border-[#B08D57] px-6 py-3 text-sm font-medium text-[#B08D57] transition hover:bg-[#B08D57] hover:text-black md:inline-block"
          >
            Get a Free Quote
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-white md:hidden"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 px-6 pb-6 pt-4 md:hidden">
            <div className="flex flex-col gap-5 text-center text-lg text-white">
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>

              <Link href="/services" onClick={closeMenu}>
                Services
              </Link>

              <Link href="/about" onClick={closeMenu}>
                About
              </Link>

              <Link href="/contact" onClick={closeMenu}>
                Contact
              </Link>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-3 rounded-full border border-[#B08D57] px-6 py-3 text-center font-medium text-[#B08D57]"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}