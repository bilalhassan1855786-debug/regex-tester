"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#0b1a2b] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-wide">Regex Tester</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 text-sm">
          <Link href="/">Tester</Link>
          <Link href="/library">Pattern Library</Link>
          <Link href="/cheatsheet">Cheatsheet</Link>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3 text-sm">
          <Link href="/">Tester</Link>
          <Link href="/library">Pattern Library</Link>
          <Link href="/cheatsheet">Cheatsheet</Link>
        </div>
      )}
    </nav>
  );
}