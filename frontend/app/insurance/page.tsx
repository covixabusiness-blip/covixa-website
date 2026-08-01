import type { Metadata } from "next";
import { Shield } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import ProductGrid from "@/components/ui/ProductGrid";
import CTASection from "@/components/sections/CTASection";
import { insurance } from "@/data/insurance";

export const metadata: Metadata = {
  title: "Insurance",
  description:
    "Compare motor, health, life, travel, and business insurance from India's top insurers.",
};

export default function InsurancePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Insurance"
        title="Protect what matters most"
        description="Compare 50+ insurance products from leading insurers. Get expert advice and the best coverage at competitive premiums."
        icon={Shield}
        gradient="from-blue-600 to-blue-500"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ProductGrid products={insurance} />
        </div>
      </section>
      <CTASection />
    </PageLayout>
  );
}
