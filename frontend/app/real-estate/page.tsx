import type { Metadata } from "next";
import { Building2 } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import ProductGrid from "@/components/ui/ProductGrid";
import CTASection from "@/components/sections/CTASection";
import { realEstate } from "@/data/realEstate";

export const metadata: Metadata = {
  title: "Real Estate",
  description:
    "Buy, sell, or rent residential, commercial, and industrial properties with expert guidance.",
};

export default function RealEstatePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Real Estate"
        title="Find your perfect property"
        description="Explore residential, commercial, industrial, and land listings. Buy, sell, or rent with end-to-end support from our real estate experts."
        icon={Building2}
        gradient="from-violet-600 to-purple-500"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ProductGrid products={realEstate} />
        </div>
      </section>
      <CTASection />
    </PageLayout>
  );
}
