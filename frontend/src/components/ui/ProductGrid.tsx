import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type Product = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map(({ title, description, href, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <Icon size={22} />
          </div>
          <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {description}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 transition group-hover:opacity-100">
            Learn more
            <ArrowRight size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
