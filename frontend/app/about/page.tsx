import type { Metadata } from "next";
import { Users, Target, Heart } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Covixa — your trusted platform for insurance, loans, and real estate.",
};

const values = [
  {
    title: "Customer First",
    description:
      "Every decision we make starts with what's best for you — transparent advice, no hidden fees, and honest recommendations.",
    icon: Heart,
  },
  {
    title: "Expert Team",
    description:
      "Our advisors bring years of experience across insurance, banking, and real estate to guide you confidently.",
    icon: Users,
  },
  {
    title: "One Platform",
    description:
      "Insurance, loans, and real estate under one roof — simplifying your financial journey from start to finish.",
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="About Covixa"
        title="Simplifying financial decisions"
        description="Covixa was built to bring insurance, loans, and real estate together on one trusted platform — so you spend less time comparing and more time living."
        gradient="from-slate-800 to-slate-600"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-slate-600">
              We partner with India&apos;s leading banks, NBFCs, and insurers to
              bring you the widest selection of products at the best rates. Our
              mission is to make complex financial products simple, accessible,
              and trustworthy for everyone.
            </p>
          </div>

          <div className="mt-20">
            <SectionHeader title="Our Values" />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {values.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 p-8 text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </PageLayout>
  );
}
