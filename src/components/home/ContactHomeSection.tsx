import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { companyInfo } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactHomeSection() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}`;

  return (
    <section
      id="contact"
      className="bg-ice-50 py-24 lg:py-32 border-t border-slate-200/70 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-8" yOffset={18}>
            <SectionHeader
              eyebrow="Contact Us"
              title="Discuss your upcoming engineering or construction programme."
              description="Connect directly with our Singapore project engineering office for tender invitations, structural works, or consultations."
            />

            <div className="space-y-5 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-navy-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-navy-950">Head Office</p>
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

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-6 py-3.5 transition-all duration-300 hover:translate-y-[-1px]"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Our Team
              </a>
            </div>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal
            delay={0.12}
            yOffset={20}
            className="lg:col-span-7 bg-white border border-slate-200 p-8 sm:p-10 lg:p-12 shadow-[0_12px_36px_rgba(7,25,38,0.04)]"
          >
            <h3 className="font-heading text-2xl font-semibold text-navy-950 mb-2">
              Project &amp; General Enquiry
            </h3>
            <p className="text-sm text-slate-600 mb-8">
              Complete the form below and a representative will follow up with
              you promptly.
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
