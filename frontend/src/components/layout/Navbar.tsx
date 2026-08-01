"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import DesktopNav from "./DesktopNav";
import Logo from "@/components/ui/Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 shadow-xl backdrop-blur-xl"
          : "bg-white/80 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Logo variant="navbar" />

        <DesktopNav />

        <div className="hidden items-center gap-3 lg:flex">

          <Link
            href="/login"
            className="rounded-xl px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Login
          </Link>

          <Link
            href="/quote"
            className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Get Quote
          </Link>

        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {open && (
        <div className="border-t bg-white lg:hidden">

          <Link
            href="/insurance"
            className="block px-6 py-4 hover:bg-slate-50"
          >
            Insurance
          </Link>

          <Link
            href="/loans"
            className="block px-6 py-4 hover:bg-slate-50"
          >
            Loans
          </Link>

          <Link
            href="/real-estate"
            className="block px-6 py-4 hover:bg-slate-50"
          >
            Real Estate
          </Link>

          <Link
            href="/about"
            className="block px-6 py-4 hover:bg-slate-50"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="block px-6 py-4 hover:bg-slate-50"
          >
            Contact
          </Link>

          <div className="p-6">

            <Link
              href="/quote"
              className="block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white"
            >
              Get Quote
            </Link>

          </div>

        </div>
      )}

    </header>
  );
}