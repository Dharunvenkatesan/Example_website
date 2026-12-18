import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { companyInfo } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${companyInfo.name} in Singapore for tender enquiries, civil engineering, and commercial construction consultations.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}`;

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Connect with our engineering team."
        description="For tender invitations, project consultations, or corporate enquiries, reach out to our Singapore office directly."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-700 mb-3">
                Head Office
              </p>
              <h2 className="font-heading text-2xl font-semibold text-navy-950">
                {companyInfo.name}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                UEN: {companyInfo.registrationNumber}
              </p>
            </div>

            <div className="space-y-5 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy-950">Address</p>
                  <p className="mt-0.5">{companyInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy-950">Telephone</p>
                  <a
                    href={companyInfo.phoneHref}
                    className="mt-0.5 inline-block hover:text-navy-900 underline underline-offset-4"
                  >
                    {companyInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy-950">Email</p>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="mt-0.5 inline-block hover:text-navy-900 underline underline-offset-4"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy-950">Office Hours</p>
                  <p className="mt-0.5">{companyInfo.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-ice-50 hover:bg-ice-100 border border-navy-800/30 text-navy-900 text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-navy-800" />
                Message via WhatsApp
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-ice-50/50 border border-slate-200 p-8 sm:p-10 lg:p-12">
            <h2 className="font-heading text-2xl font-semibold text-navy-950 mb-2">
              Project &amp; General Enquiry
            </h2>
            <p className="text-sm text-slate-600 mb-8">
              Complete the form below and a representative will follow up with
              you.
            </p>
            <ContactForm defaultSubject={subject ?? ""} />
          </div>
        </div>
      </section>
    </>
  );
}
