import Hero from "@/components/hero/Hero";
import PageLayout from "@/components/layout/PageLayout";
import ProductsSection from "@/components/sections/ProductsSection";
import WhyCovixaSection from "@/components/sections/WhyCovixaSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <ProductsSection />
      <WhyCovixaSection />
      <CTASection />
    </PageLayout>
  );
}
