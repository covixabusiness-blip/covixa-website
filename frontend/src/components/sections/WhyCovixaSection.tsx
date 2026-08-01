import { Clock, Headphones, Scale, BadgeCheck } from "lucide-react";

import SectionHeader from "@/components/ui/SectionHeader";

const features = [
  {
    title: "Compare & Save",
    description:
      "Side-by-side comparisons across 50+ insurance products and 20+ loan options to find the best deal.",
    icon: Scale,
  },
  {
    title: "Expert Guidance",
    description:
      "Dedicated advisors help you choose the right product and guide you through every step.",
    icon: Headphones,
  },
  {
    title: "Quick Processing",
    description:
      "Fast quotes, instant eligibility checks, and streamlined applications — done in minutes.",
    icon: Clock,
  },
  {
    title: "Trusted Platform",
    description:
      "Partnered with India's leading banks and insurers. Your data is secure and confidential.",
    icon: BadgeCheck,
  },
];

export default function WhyCovixaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Why Covixa"
          title="Built for your peace of mind"
          description="We simplify complex financial decisions so you can focus on what truly matters."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <div key={title} className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
