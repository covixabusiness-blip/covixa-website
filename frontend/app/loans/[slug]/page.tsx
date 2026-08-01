import { loans } from "@/data/loans";
import ProductDetail from "@/components/ui/ProductDetail";

const defaultBenefits = [
  "Compare rates from 20+ banks and NBFCs",
  "Instant eligibility check",
  "Minimal documentation, fast disbursal",
  "Dedicated relationship manager",
];

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function LoanProductPage({ params }: Props) {
  const { slug } = await params;

  return (
    <ProductDetail
      products={loans}
      category="Loans"
      categoryHref="/loans"
      slug={slug}
      benefits={defaultBenefits}
    />
  );
}
