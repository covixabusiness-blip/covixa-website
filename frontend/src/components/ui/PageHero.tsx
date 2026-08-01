import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  gradient?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon,
  gradient = "from-blue-600 to-indigo-600",
}: PageHeroProps) {
  return (
    <section className={`bg-gradient-to-br ${gradient} py-20 text-white`}>
      <div className="mx-auto max-w-7xl px-6">
        {eyebrow && (
          <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            {eyebrow}
          </span>
        )}
        <div className="mt-4 flex items-start gap-4">
          {Icon && (
            <div className="hidden rounded-2xl bg-white/15 p-4 backdrop-blur sm:block">
              <Icon size={36} />
            </div>
          )}
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
              {description}
            </p>
          </div>
        </div>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Talk to an Expert
          </Link>
        </div>
      </div>
    </section>
  );
}
