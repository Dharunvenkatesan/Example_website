interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-navy-950 text-white py-20 lg:py-24 border-b border-navy-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ice-100/80 mb-4">
          {eyebrow}
        </p>
        <h1 className="font-heading text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.12] max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
