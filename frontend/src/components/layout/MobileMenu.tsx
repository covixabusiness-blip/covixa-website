"use client";

import { Menu } from "lucide-react";

export default function MobileMenu() {
  return (
    <button
      className="rounded-lg border border-slate-300 p-2 lg:hidden"
      aria-label="Open Menu"
    >
      <Menu size={22} />
    </button>
  );
}