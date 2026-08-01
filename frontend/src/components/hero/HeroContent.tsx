import Link from "next/link";

export default function HeroContent() {
  return (
    <div className="max-w-xl">
      <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        Protect. Prosper. Progress.
      </span>

      <h1 className="mt-6 text-6xl font-extrabold leading-tight text-slate-900">
        Everything You Need,
        <span className="block text-blue-600">
          One Trusted Platform.
        </span>
      </h1>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Compare insurance, apply for loans and discover premium real estate
        opportunities from one trusted platform.
      </p>

      <div className="mt-10 flex gap-4">
        <Link
          href="/quote"
          className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          Get Free Quote
        </Link>

        <Link
          href="/insurance"
          className="rounded-xl border border-slate-300 px-8 py-4 font-semibold transition hover:bg-slate-100"
        >
          Explore Services
        </Link>
      </div>

      <div className="mt-10 flex gap-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">50+</h2>
          <p className="text-slate-500">Insurance Products</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">20+</h2>
          <p className="text-slate-500">Loan Options</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">100%</h2>
          <p className="text-slate-500">Expert Support</p>
        </div>
      </div>
    </div>
  );
}