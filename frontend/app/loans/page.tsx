import type { Metadata } from "next";
import { CreditCard } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import ProductGrid from "@/components/ui/ProductGrid";
import CTASection from "@/components/sections/CTASection";
import { loans } from "@/data/loans";

export const metadata: Metadata = {
  title: "Loans",
  description:
    "Home loans, personal loans, business loans, and more — fast approval with competitive interest rates.",
};

export default function LoansPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Loans"
        title="Finance your dreams"
        description="From home loans to business financing — compare 20+ loan options, check eligibility instantly, and get approved faster."
        icon={CreditCard}
        gradient="from-emerald-600 to-teal-500"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ProductGrid products={loans} />
        </div>
      </section>
      <CTASection />
    </PageLayout>
  );
}
