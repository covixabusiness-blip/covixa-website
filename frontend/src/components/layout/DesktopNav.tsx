"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { navigation } from "@/config/navigation";

export default function DesktopNav() {
  return (
    <nav className="hidden lg:flex items-center gap-8">
      {navigation.map((item) => (
        <div key={item.title} className="relative group">
          <Link
            href={item.href}
            className="flex items-center gap-1 font-medium text-slate-700 transition hover:text-blue-600"
          >
            {item.title}

            {item.mega && <ChevronDown size={16} />}
          </Link>

          {item.mega && item.items && (
            <div className="invisible absolute left-0 top-full z-50 mt-4 w-80 rounded-2xl border border-slate-200 bg-white p-5 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
              <div className="grid gap-4">
                {item.items.map((subItem) => (
                  <Link
                    key={subItem.title}
                    href={subItem.href}
                    className="rounded-xl p-3 transition hover:bg-slate-100"
                  >
                    <p className="font-semibold text-slate-800">
                      {subItem.title}
                    </p>

                    {subItem.description && (
                      <p className="mt-1 text-sm text-slate-500">
                        {subItem.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}