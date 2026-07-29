"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-8 py-3 backdrop-blur-md">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="O'Donnell Tiling"
            width={64}
            height={64}
            className="rounded-full"
          />
          <span className="hidden md:block text-white text-lg font-semibold tracking-wide">
            O'Donnell Tiling
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest text-white">
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-block rounded-full border border-[#B08D57] px-6 py-3 text-sm font-medium text-[#B08D57] transition hover:bg-[#B08D57] hover:text-black"
        >
          Get a Free Quote
        </Link>
      </nav>
    </header>
  );
}