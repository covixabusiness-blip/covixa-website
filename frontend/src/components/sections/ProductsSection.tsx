import Link from "next/link";
import { Shield, CreditCard, Building2 } from "lucide-react";

import SectionHeader from "@/components/ui/SectionHeader";

const categories = [
  {
    title: "Insurance",
    description:
      "Protect what matters most with comprehensive coverage — motor, health, life, travel, and business insurance from India's top insurers.",
    href: "/insurance",
    icon: Shield,
    stats: "50+ products",
    gradient: "from-blue-600 to-blue-400",
  },
  {
    title: "Loans",
    description:
      "Fast, transparent financing for every need — home loans, personal loans, business loans, and more with competitive interest rates.",
    href: "/loans",
    icon: CreditCard,
    stats: "20+ options",
    gradient: "from-emerald-600 to-emerald-400",
  },
  {
    title: "Real Estate",
    description:
      "Discover residential, commercial, and industrial properties. Buy, sell, or rent with expert guidance every step of the way.",
    href: "/real-estate",
    icon: Building2,
    stats: "1000+ listings",
    gradient: "from-violet-600 to-violet-400",
  },
];

export default function ProductsSection() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Our Products"
          title="Everything you need in one place"
          description="Compare, apply, and manage insurance, loans, and real estate — all from a single trusted platform."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {categories.map(
            ({ title, description, href, icon: Icon, stats, gradient }) => (
              <Link
                key={title}
                href={href}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:shadow-xl"
              >
                <div
                  className={`bg-gradient-to-br ${gradient} p-8 text-white`}
                >
                  <Icon size={32} className="mb-4 opacity-90" />
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-white/80">{stats}</p>
                </div>
                <div className="p-8">
                  <p className="leading-relaxed text-slate-600">{description}</p>
                  <span className="mt-6 inline-block font-semibold text-blue-600 group-hover:underline">
                    Explore {title} →
                  </span>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
