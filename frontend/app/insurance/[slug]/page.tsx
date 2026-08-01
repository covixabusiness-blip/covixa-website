import { insurance } from "@/data/insurance";
import ProductDetail from "@/components/ui/ProductDetail";

const defaultBenefits = [
  "Compare plans from 15+ top insurers",
  "Expert advice at no extra cost",
  "Quick policy issuance and claims support",
  "Transparent pricing with no hidden charges",
];

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function InsuranceProductPage({ params }: Props) {
  const { slug } = await params;

  return (
    <ProductDetail
      products={insurance}
      category="Insurance"
      categoryHref="/insurance"
      slug={slug}
      benefits={defaultBenefits}
    />
  );
}
