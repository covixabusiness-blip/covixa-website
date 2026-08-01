"use client";

import Link from "next/link";

type Item = {
  title: string;
  href: string;
};

type MegaMenuProps = {
  title: string;
  items: Item[];
};

export default function MegaMenu({
  title,
  items,
}: MegaMenuProps) {
  return (
    <div className="absolute left-1/2 top-full z-50 hidden w-[620px] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl group-hover:block">

      <h3 className="mb-6 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-4">

        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="rounded-xl p-4 transition duration-300 hover:bg-blue-50"
          >
            <p className="font-semibold text-slate-800">
              {item.title}
            </p>
          </Link>
        ))}

      </div>

    </div>
  );
}