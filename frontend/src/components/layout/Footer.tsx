import Link from "next/link";

import Logo from "@/components/ui/Logo";

const footerLinks = {
  products: [
    { label: "Insurance", href: "/insurance" },
    { label: "Loans", href: "/loans" },
    { label: "Real Estate", href: "/real-estate" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Join Us", href: "/join-us" },
    { label: "Contact", href: "/contact" },
  ],
  insurance: [
    { label: "Motor", href: "/insurance/motor" },
    { label: "Health", href: "/insurance/health" },
    { label: "Life", href: "/insurance/life" },
  ],
  loans: [
    { label: "Home Loan", href: "/loans/home" },
    { label: "Personal Loan", href: "/loans/personal" },
    { label: "Business Loan", href: "/loans/business" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Protect. Prosper. Progress. Your one-stop platform for insurance,
              loans, and real estate — compare products, get expert advice, and
              make confident financial decisions.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Products</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Insurance</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.insurance.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Company</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Covixa. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
