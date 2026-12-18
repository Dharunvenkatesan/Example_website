import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white py-28 lg:py-36">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy-700">
          Error 404
        </p>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-semibold text-navy-950 tracking-[-0.02em]">
          Page not found.
        </h1>
        <p className="mt-5 text-base text-slate-600 leading-relaxed">
          The page you are looking for may have been moved or is no longer
          available. Return to the Trinity Engineering and Construction Pte Ltd
          homepage to continue.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-7 py-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
