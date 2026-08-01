import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import CTASection from "@/components/sections/CTASection";

type Product = {
  title: string;
  description: string;
  href: string;
};

type ProductDetailProps = {
  products: Product[];
  category: string;
  categoryHref: string;
  slug: string;
  benefits: string[];
};

export default function ProductDetail({
  products,
  category,
  categoryHref,
  slug,
  benefits,
}: ProductDetailProps) {
  const product = products.find((p) => p.href.endsWith(`/${slug}`));

  if (!product) {
    notFound();
  }

  return (
    <PageLayout>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href={categoryHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
          >
            <ArrowLeft size={16} />
            Back to {category}
          </Link>
          <h1 className="mt-6 text-4xl font-bold text-slate-900">
            {product.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            {product.description}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Why choose Covixa for {product.title.toLowerCase()}?
              </h2>
              <ul className="mt-6 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />
                    <span className="text-slate-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Get started today
              </h3>
              <p className="mt-2 text-slate-500">
                Fill in your details and our expert will contact you within 30
                minutes.
              </p>
              <form className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <Link
                  href="/quote"
                  className="block rounded-xl bg-blue-600 py-3.5 text-center font-semibold text-white transition hover:bg-blue-700"
                >
                  Request Callback
                </Link>
              </form>
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </PageLayout>
  );
}
