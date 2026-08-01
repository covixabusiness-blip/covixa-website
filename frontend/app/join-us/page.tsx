import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, TrendingUp, Users } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Join Us",
  description: "Partner with Covixa — become an insurance advisor, loan agent, or real estate associate.",
};

const roles = [
  {
    title: "Insurance Advisor",
    description:
      "Help customers find the right coverage. Earn competitive commissions on every policy sold.",
    icon: Briefcase,
  },
  {
    title: "Loan Agent",
    description:
      "Connect borrowers with the best loan products. Flexible hours and attractive payouts.",
    icon: TrendingUp,
  },
  {
    title: "Real Estate Associate",
    description:
      "List and sell properties through our platform. Access to premium listings and leads.",
    icon: Users,
  },
];

export default function JoinUsPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Careers & Partnerships"
        title="Grow with Covixa"
        description="Join India's fastest-growing financial services platform. Whether you're an experienced advisor or just starting out, we provide the tools and support to succeed."
        gradient="from-indigo-600 to-blue-600"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            title="Partner opportunities"
            description="Choose the path that fits your expertise and start earning with Covixa."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {roles.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 p-8"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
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
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
