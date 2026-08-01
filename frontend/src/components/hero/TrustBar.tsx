const partners = [
  "HDFC",
  "ICICI",
  "SBI",
  "LIC",
  "Axis Bank",
  "Kotak",
];

export default function TrustBar() {
  return (
    <div className="mt-16 border-t border-slate-200 pt-10">
      <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-slate-400">
        Trusted by leading partners
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {partners.map((name) => (
          <span
            key={name}
            className="text-lg font-bold tracking-wide text-slate-300"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
