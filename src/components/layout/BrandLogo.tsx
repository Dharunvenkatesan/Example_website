"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { companyInfo } from "@/data/siteData";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showLockup?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showLockup = true,
  className = "",
}: BrandLogoProps) {
  const pathname = usePathname();
  const src =
    variant === "light" ? companyInfo.logoWhitePath : companyInfo.logoPath;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label={`${companyInfo.name} — Home`}
      className={`inline-flex items-center gap-3.5 group focus:outline-none ${className}`}
    >
      <div className="relative h-12 w-10 shrink-0">
        <Image
          src={src}
          alt="Trinity Engineering and Construction Pte Ltd Logo"
          fill
          sizes="48px"
          className="object-contain"
          priority
        />
      </div>
      {showLockup && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-heading text-[15px] font-semibold tracking-[0.06em] uppercase ${
              variant === "light" ? "text-white" : "text-navy-900"
            }`}
          >
            Trinity
          </span>
          <span
            className={`text-[10.5px] font-medium tracking-[0.12em] uppercase ${
              variant === "light" ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Engineering &amp; Construction
          </span>
        </div>
      )}
    </Link>
  );
}
