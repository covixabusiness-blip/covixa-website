import { realEstate } from "@/data/realEstate";
import ProductDetail from "@/components/ui/ProductDetail";

const defaultBenefits = [
  "Verified listings with complete documentation",
  "End-to-end support from search to registration",
  "Legal and financial advisory included",
  "Wide network across major cities",
];

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function RealEstateProductPage({ params }: Props) {
  const { slug } = await params;

  return (
    <ProductDetail
      products={realEstate}
      category="Real Estate"
      categoryHref="/real-estate"
      slug={slug}
      benefits={defaultBenefits}
    />
  );
}
