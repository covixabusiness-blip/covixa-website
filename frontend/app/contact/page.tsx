import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Covixa — we're here to help with insurance, loans, and real estate.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 1800-123-4567",
    href: "tel:+9118001234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@covixa.com",
    href: "mailto:hello@covixa.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Mumbai, Maharashtra, India",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat, 9 AM – 7 PM",
  },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Contact Us"
        title="We're here to help"
        description="Have a question about insurance, loans, or real estate? Reach out and our experts will get back to you within 30 minutes."
        gradient="from-blue-600 to-indigo-600"
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Send us a message
            </h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Contact information
            </h2>
            <div className="mt-8 space-y-6">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 font-semibold text-slate-900 hover:text-blue-600"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-semibold text-slate-900">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
