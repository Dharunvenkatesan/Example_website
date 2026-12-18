import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { companyInfo, footerLinks, servicesData } from "@/data/siteData";

export function Footer() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}`;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo variant="light" showLockup />
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {companyInfo.description}
            </p>
            <div className="text-xs uppercase tracking-[0.12em] text-slate-400">
              UEN: {companyInfo.registrationNumber}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-5">
              Expertise
            </h3>
            <ul className="space-y-3 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/expertise#${service.id}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-5">
              Head Office
            </h3>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
              <span>{companyInfo.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-teal-600 shrink-0" />
              <a
                href={companyInfo.phoneHref}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {companyInfo.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-teal-600 shrink-0" />
              <a
                href={`mailto:${companyInfo.email}`}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {companyInfo.email}
              </a>
            </div>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy-700 hover:border-white text-white text-xs font-medium uppercase tracking-[0.1em] px-4 py-2.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-navy-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p>{companyInfo.officeHours}</p>
        </div>
      </div>
    </footer>
  );
}
