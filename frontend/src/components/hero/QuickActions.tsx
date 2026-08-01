import Link from "next/link";
import { Shield, CreditCard, Building2, Phone } from "lucide-react";

const actions = [
  {
    title: "Compare Insurance",
    description: "50+ plans from top insurers",
    href: "/insurance",
    icon: Shield,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Apply for Loan",
    description: "Quick approval, best rates",
    href: "/loans",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Find Property",
    description: "Buy, sell, or rent with ease",
    href: "/real-estate",
    icon: Building2,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Talk to Expert",
    description: "Free consultation available",
    href: "/contact",
    icon: Phone,
    color: "bg-amber-50 text-amber-600",
  },
];

export default function QuickActions() {
  return (
    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {actions.map(({ title, description, href, icon: Icon, color }) => (
        <Link
          key={title}
          href={href}
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
        >
          <div
            className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
          >
            <Icon size={22} />
          </div>
          <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </Link>
      ))}
    </div>
  );
}
