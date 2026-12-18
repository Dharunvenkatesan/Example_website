"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { companyInfo, navigationLinks } from "@/data/siteData";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Scroll-spy for homepage sections
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navigationLinks.map((l) => l.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      setMobileOpen(false);
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      setActiveSection(sectionId);
    } else {
      setMobileOpen(false);
    }
  };

  const isLinkActive = (item: (typeof navigationLinks)[number]) => {
    if (pathname === "/") {
      return activeSection === item.sectionId;
    }
    if (item.sectionId === "home") return false;
    return pathname.startsWith(`/${item.sectionId}`);
  };

  return (
    <>
      <ScrollProgress />
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_24px_rgba(7,25,38,0.04)]"
            : "bg-white border-b border-slate-200/60"
        }`}
      >
        {/* Top utility bar */}
        <div className="hidden lg:block bg-navy-950 text-slate-300 text-xs">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between">
            <span className="tracking-wide">
              UEN: {companyInfo.registrationNumber} &nbsp;|&nbsp;{" "}
              {companyInfo.address}
            </span>
            <div className="flex items-center gap-6">
              <a
                href={companyInfo.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-teal-600" />
                {companyInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${companyInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-teal-600" />
                {companyInfo.email}
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <BrandLogo variant="dark" showLockup />

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {navigationLinks.map((item) => {
              const active = isLinkActive(item);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`relative py-2 text-[14px] font-medium tracking-[0.01em] transition-colors ${
                    active
                      ? "text-navy-800 font-semibold"
                      : "text-slate-600 hover:text-navy-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-navy-800 transition-all duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-900 text-white text-[13.5px] font-medium tracking-[0.03em] px-5 py-2.5 transition-all duration-300 hover:translate-y-[-1px]"
            >
              Request Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="lg:hidden p-2 text-navy-900 hover:bg-ice-50 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-4">
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1"
            >
              {navigationLinks.map((item) => {
                const active = isLinkActive(item);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className={`py-3 px-3 text-base font-medium border-l-2 transition-colors ${
                      active
                        ? "border-navy-800 bg-ice-50 text-navy-900 font-semibold"
                        : "border-transparent text-slate-600 hover:bg-slate-100/60 hover:text-navy-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-600">
              <a
                href={companyInfo.phoneHref}
                className="flex items-center gap-2.5 hover:text-navy-900"
              >
                <Phone className="w-4 h-4 text-navy-800" />
                {companyInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2.5 hover:text-navy-900"
              >
                <Mail className="w-4 h-4 text-navy-800" />
                {companyInfo.email}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
