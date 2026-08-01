"use client";

import { useState } from "react";
import { Shield, CreditCard, Building2 } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";

const productTypes = [
  { id: "insurance", label: "Insurance", icon: Shield },
  { id: "loans", label: "Loans", icon: CreditCard },
  { id: "real-estate", label: "Real Estate", icon: Building2 },
] as const;

export default function QuotePage() {
  const [product, setProduct] = useState<string>("insurance");

  return (
    <PageLayout>
      <PageHero
        eyebrow="Get a Quote"
        title="Free, no-obligation quote"
        description="Tell us what you need and our experts will find the best options for you — usually within 30 minutes."
        gradient="from-blue-600 to-indigo-600"
      />
      <section className="py-20">
        <div className="mx-auto max-w-xl px-6">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-3 block text-sm font-medium text-slate-700">
                What are you looking for?
              </label>
              <div className="grid grid-cols-3 gap-3">
                {productTypes.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setProduct(id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition ${
                      product === id
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <Icon size={22} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Get My Free Quote
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
