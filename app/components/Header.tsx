"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#110720]/80 backdrop-blur-sm border-b border-white/10">
      <nav className="px-6 py-4">
        <div className="container mx-auto max-w-6xl flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo/logo.png"
              alt="Logo"
              width={40}
              height={40}
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {["home", "about", "training", "projects", "contact"].map(
              (item) => (
                <li key={item}>
                  <Link
                    href={`#${item}`}
                    className="text-white hover:text-purple-400 transition-colors text-base"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 w-6 bg-white transition ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${isOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 rounded-xl border border-white/10 bg-[#110720]/90 backdrop-blur-md">
            <ul className="flex flex-col divide-y divide-white/10">
              {["home", "about", "training", "projects", "contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`#${item}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-6 py-4 text-white hover:text-purple-400 transition"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
