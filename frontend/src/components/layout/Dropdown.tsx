"use client";

import Link from "next/link";
import { ChevronRight, LucideIcon } from "lucide-react";

export interface DropdownItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

interface DropdownProps {
  items: DropdownItem[];
}

export default function Dropdown({ items }: DropdownProps) {
  return (
    <div className="absolute left-0 top-full z-50 mt-3 hidden w-[360px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl group-hover:block">

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            href={item.href}
            className="flex items-start gap-4 rounded-xl p-3 transition-all duration-200 hover:bg-blue-50"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Icon size={20} />
            </div>

            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">
                {item.title}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          </Link>
        );
      })}

      <div className="mt-2 border-t border-slate-200 pt-2">
        <Link
          href="#"
          className="flex items-center justify-between rounded-xl p-3 font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          View All

          <ChevronRight size={18} />
        </Link>
      </div>

    </div>
  );
}