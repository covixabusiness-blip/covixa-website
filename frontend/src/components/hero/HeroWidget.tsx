"use client";

import { useState } from "react";
import { Shield, CreditCard, Building2, ArrowRight } from "lucide-react";

const tabs = [
  { id: "insurance", label: "Insurance", icon: Shield },
  { id: "loans", label: "Loans", icon: CreditCard },
  { id: "real-estate", label: "Real Estate", icon: Building2 },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function HeroWidget() {
  const [active, setActive] = useState<TabId>("insurance");

  return (
    <div className="shadow-premium rounded-3xl border border-slate-200 bg-white p-8">
      <div className="mb-6 flex gap-2 rounded-2xl bg-slate-100 p-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              active === id
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {active === "insurance" && (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Insurance Type
            </label>
            <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Motor Insurance</option>
              <option>Health Insurance</option>
              <option>Life Insurance</option>
              <option>Travel Insurance</option>
            </select>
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
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Get Free Quote
            <ArrowRight size={18} />
          </button>
        </form>
      )}

      {active === "loans" && (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Loan Type
            </label>
            <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Home Loan</option>
              <option>Personal Loan</option>
              <option>Business Loan</option>
              <option>Vehicle Loan</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Loan Amount
            </label>
            <input
              type="text"
              placeholder="₹ 10,00,000"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Check Eligibility
            <ArrowRight size={18} />
          </button>
        </form>
      )}

      {active === "real-estate" && (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Property Type
            </label>
            <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
              <option>Residential</option>
              <option>Commercial</option>
              <option>Industrial</option>
              <option>Land / Plots</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              City
            </label>
            <input
              type="text"
              placeholder="Enter your city"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Properties
            <ArrowRight size={18} />
          </button>
        </form>
      )}

      <p className="mt-4 text-center text-xs text-slate-500">
        No spam. Expert callback within 30 minutes.
      </p>
    </div>
  );
}
